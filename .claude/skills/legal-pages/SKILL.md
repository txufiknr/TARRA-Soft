---
name: legal-pages
description: Create or update the privacy policy and terms pages of a TARRA Soft app on this website (app/pages/privacy and app/pages/terms) from Markdown documents. Use when asked to create, sync, refresh, align or fix an app's privacy policy, terms of use, terms of service or legal pages.
---

# Legal pages

Each app has two English-only pages, `/privacy/<app>` and `/terms/<app>`. They publish Markdown documents that are written and kept in the app's own project, usually under `docs/legal`. The document decides the wording; this site decides only the presentation.

## Rules

- **Patch, don't rewrite.** Change only the lines whose content changed. Leave lines that differ only in serial commas, "&"/"and", full stops or "App"/"app".
- **Never invent or silently correct legal text.** If a document contradicts itself or the app, publish it as written and tell the user.
- **Use the document the user gives.** If they only name a path on their computer, ask for the files. A copy on GitHub can be older than theirs, so check its date before using it.
- **Open a pull request or merge only when the user asks for it.**

## Update a page

1. Start from the latest `main`. These pages are also edited outside Claude sessions.
2. List what has to change, for both pages:

   ```bash
   node .claude/skills/legal-pages/scripts/compare-legal.mjs <document.md> privacy/<app>
   node .claude/skills/legal-pages/scripts/compare-legal.mjs <document.md> terms/<app>
   ```

   If it warns that the document is older than the page, or the document drops features that the page describes, mention it to the user.
3. Patch the changed lines in the page's own markup (see below). Update both `last-updated` and `last-updated-date`.
4. Fix what the change makes untrue elsewhere:
   - the `description` constant (search results) and the `description` prop (intro under the title), which are not in the document;
   - section ids, when a section gets a new subject (`terms-donations` → `terms-plus`), and "Section N" references;
   - assertions in `scripts/check-seo.mjs` that require or forbid the old wording. Change the assertion to fit the new document; don't just delete it.
5. Search both pages for names that the document no longer uses, such as a former service or feature.
6. Run the comparison again. Only the site's own touches may remain.

## Markup

Most pages have readable markup inside `<LegalDocumentShell>`. Use `privacy/zakat-calculator.vue` and `terms/zakat-calculator.vue` as the model:

- `<section aria-labelledby="terms-data">` with `<h2 id="terms-data">`; `<h3>` without an id, after a blank line
- tables inside `<div class="legal-table-wrap">`, one `<tr>` per line
- the opening and closing devotional lines in `<p class="legal-bismillah">`
- external links with `target="_blank" rel="noopener noreferrer"`; `mailto:` for the email address
- a link to `PRIVACY_POLICY.md` becomes `<NuxtLink to="/privacy/<app>">`
- no title, app name or date in the body: the shell shows them

| App | Slug | Differences to keep |
| :--- | :--- | :--- |
| Dhikr Counter | `dhikr-counter` | The body is one JSON string, `documentHtml`, kept on one line: write `"` as `&quot;` in text and as `\"` in attributes. The closing line is in the template. Titled "Terms of Service". States the current release. |
| Qur'an Recite | `quran-recite` | The site adds bold labels to the lists in privacy sections 1 and 4, writes "App" with a capital, defines "Terms" and "App" in the terms' intro, and adds a link and closing line to the privacy page. The comparison always lists these. |
| Qibla Locator | `qibla-locator` | – |
| Adhan Alarm | `adhan-alarm` | Formerly `adhan-notifier`, which redirects in `nuxt.config.ts`. `check-seo.mjs` allows `api.aladhan.com` only in the sentence about versions before 1.2.1. |
| Zakat Calculator | `zakat-calculator` | – |

## Add an app

Create both pages from the model, then register both routes in:

- `nuxt.config.ts`: `nitro.prerender.routes`
- `server/routes/sitemap.xml.ts`: `ENGLISH_ONLY_LEGAL_PATHS`
- `scripts/check-seo.mjs`: the file reads, `assertEnglishOnlyLegalPage`, the sitemap assertions and the `legalPath` list, plus an assertion or two on the statements that matter most
- `scripts/check-theme.mjs`: the prerendered routes
- the table above

The footer links only some apps. Ask before adding one. If a slug changes, add a 301 redirect under `routeRules`, because the app and Google Play link to the old address.

## Verify

CI runs the same steps on a pull request. In bash:

```bash
npm run typecheck
NUXT_PUBLIC_SITE_INDEXABLE=true npm run generate
NUXT_PUBLIC_SITE_INDEXABLE=true npm run check:seo
npm run check:i18n && npm run check:agent && npm run check:theme && npm run check:portfolio
```

`check:seo` fails if the site was generated without that variable. `generate` also leaves a `dist` link in the repository root: remove it and never commit it. For a new page or changed tables, look at the page at desktop and phone width too.

## Report

Tell the user what changed on each page, anything changed beyond the document (step 4), and anything that looked wrong in it. If the document describes an app version that may not be released yet, say that the pages would be ahead of the app. Don't say that the live pages are right unless you opened them.
