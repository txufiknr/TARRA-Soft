#!/usr/bin/env node
// Compares a Markdown legal document with its page on this site, word by word.
//
//   node .claude/skills/legal-pages/scripts/compare-legal.mjs <document.md> <privacy|terms>/<app-slug>
//
// Run it from the repository root, before editing (what has to change?) and
// after (is anything left?). It only reads files.
import { readFile } from "node:fs/promises";

const [documentPath, page] = process.argv.slice(2);
if (!documentPath || !/^(privacy|terms)\/[a-z0-9-]+$/.test(page ?? "")) {
  console.error("Usage: compare-legal.mjs <document.md> <privacy|terms>/<app-slug>");
  process.exit(2);
}

const ENTITIES = { amp: "&", lt: "<", gt: ">", quot: "\"", apos: "'", nbsp: " " };
const decode = (text) => text
  .replace(/&#(\d+);/g, (_, code) => String.fromCodePoint(Number(code)))
  .replace(/&(amp|lt|gt|quot|apos|nbsp);/g, (_, name) => ENTITIES[name]);
const words = (text) => text.split(/\s+/).filter(Boolean);

function parsePage(source) {
  const shell = source.match(/<LegalDocumentShell([\s\S]*?)\n\s*>([\s\S]*)<\/LegalDocumentShell>/);
  if (!shell) throw new Error("No <LegalDocumentShell> found in the page");
  // Some pages keep their body in a documentHtml string instead of the template.
  const literal = source.match(/^const documentHtml = (".*");$/m);
  const html = (literal ? `${JSON.parse(literal[1])}\n` : "") + shell[2];
  const text = decode(html
    .replace(/<!--[\s\S]*?-->/g, " ")
    .replace(/<\/?(?:strong|em|code|a|NuxtLink)\b[^>]*>/g, "")
    .replace(/<[^>]+>/g, " "));
  return {
    words: words(text),
    links: [...html.matchAll(/href="(https?:[^"]+)"/g)].map((match) => decode(match[1])),
    shownDate: shell[1].match(/last-updated="([^"]+)"/)?.[1],
    isoDate: shell[1].match(/last-updated-date="([^"]+)"/)?.[1]
  };
}

function parseDocument(source) {
  const lines = source.replace(/\r\n/g, "\n").split("\n");
  const dateLine = lines.findIndex((line) => /^\W*last updated:/i.test(line));
  if (dateLine < 0) throw new Error("No \"Last updated:\" line found in the document");
  // The page shows the title, app name and date in its header, not in the body.
  const body = lines.slice(dateLine + 1)
    .filter((line) => !/^\s*(?:---+|\|\s*:?-[\s|:-]*)\s*$/.test(line))
    .join("\n");
  const text = body
    .replace(/\[([^\]]+)\]\([^)]+\)/g, "$1")
    .replace(/<(https?:\/\/[^>]+)>/g, "$1")
    .replace(/^\s*(?:#+|-)\s+/gm, "")
    .replace(/[*`|]/g, (mark) => mark === "|" ? " " : "");
  return {
    words: words(text),
    links: [...body.matchAll(/\]\((https?:[^)]+)\)|<(https?:[^>]+)>/g)].map((match) => match[1] ?? match[2]),
    date: lines[dateLine].replace(/^.*?last updated:/i, "").replace(/\*/g, "").trim()
  };
}

// Longest common subsequence, returned as the stretches that differ.
function difference(a, b) {
  const width = b.length + 1;
  const table = new Uint16Array((a.length + 1) * width);
  for (let i = a.length - 1; i >= 0; i--) {
    for (let j = b.length - 1; j >= 0; j--) {
      table[i * width + j] = a[i] === b[j]
        ? table[(i + 1) * width + j + 1] + 1
        : Math.max(table[(i + 1) * width + j], table[i * width + j + 1]);
    }
  }
  const changes = [];
  let i = 0;
  let j = 0;
  while (i < a.length || j < b.length) {
    if (i < a.length && j < b.length && a[i] === b[j]) { i++; j++; continue; }
    const from = [i, j];
    while ((i < a.length || j < b.length) && !(i < a.length && j < b.length && a[i] === b[j])) {
      if (j >= b.length || (i < a.length && table[(i + 1) * width + j] >= table[i * width + j + 1])) i++;
      else j++;
    }
    changes.push({ a: [from[0], i], b: [from[1], j] });
  }
  return changes;
}

const isoDay = (text) => {
  const date = new Date(`${text} UTC`);
  return Number.isNaN(date.getTime()) ? undefined : date.toISOString().slice(0, 10);
};
// Ignores letter case, "&" and punctuation, but keeps separators inside numbers (2.5%, 1.2.0).
const loose = (list) => list.join(" ").toLowerCase().replace(/&/g, "and").replace(/[,.:](?!\d)|\s/g, "");
const excerpt = (list, [start, end]) => {
  const before = list.slice(Math.max(0, start - 4), start).join(" ");
  const after = list.slice(end, end + 3).join(" ");
  return `…${before} [${list.slice(start, end).join(" ")}] ${after}…`;
};

const site = parsePage(await readFile(`app/pages/${page}.vue`, "utf8"));
const doc = parseDocument(await readFile(documentPath, "utf8"));

const changes = difference(site.words, doc.words);
const content = changes.filter(({ a, b }) => loose(site.words.slice(...a)) !== loose(doc.words.slice(...b)));

const day = isoDay(doc.date);
const datesMatch = day !== undefined && day === site.isoDate && day === isoDay(site.shownDate ?? "");
console.log(`${page}: document ${doc.date}; page shows ${site.shownDate} (${site.isoDate}) ${datesMatch ? "— dates match" : "— DATES DIFFER"}`);
if (day && site.isoDate && day < site.isoDate) console.log("WARNING: the document is OLDER than the page. Confirm that it is the right version.");

const missing = [...new Set(doc.links)].filter((link) => !site.links.includes(link) && !link.startsWith("https://tarra-soft.vercel.app/"));
for (const link of missing) console.log(`Link missing on the page: ${link}`);

console.log(`${content.length} content difference(s), ${changes.length - content.length} punctuation or letter-case difference(s)`);
for (const { a, b } of content) {
  console.log(`\n  page: ${excerpt(site.words, a)}\n  doc:  ${excerpt(doc.words, b)}`);
}
