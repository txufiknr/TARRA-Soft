"use client";

import Link from "next/link";
import BrandMark from "@/components/brand-mark";

const capabilities = [
  ["01", "Software", "Products and platforms shaped around real human and business needs."],
  ["02", "Intelligence", "AI systems that make complex work feel simpler and more natural."],
  ["03", "Infrastructure", "The connected foundations that make ambitious ideas possible."],
];

export default function AfterimageHome() {
  return (
    <main className="afterimage-site">
      <header className="afterimage-header"><Link href="/" aria-label="Back to primary TARRA Soft concept"><BrandMark light /></Link><span>INDEPENDENT TECHNOLOGY STUDIO / 2026</span><Link className="afterimage-back" href="/">Return to primary concept ↗</Link></header>
      <section className="afterimage-hero"><div className="afterimage-mark" aria-hidden="true"><div /><div /></div><p className="afterimage-kicker">A DIFFERENT KIND OF TECHNOLOGY COMPANY</p><h1>Ideas deserve<br /><em>infrastructure.</em></h1><div className="afterimage-bottom"><p>We create the software, intelligence, and systems that turn ambitious ideas into something real.</p><a href="#afterimage-work">Explore our thinking <span>↓</span></a></div></section>
      <section className="afterimage-work" id="afterimage-work"><div className="afterimage-section-label"><span>01 — OUR PRACTICE</span><span>THOUGHTFUL BY DESIGN</span></div><div className="afterimage-practice"><h2>Technology is<br />a material.<br /><em>Possibility is the outcome.</em></h2><div className="afterimage-capabilities">{capabilities.map(([number, title, body]) => <article key={number}><span>{number}</span><div><h3>{title}</h3><p>{body}</p></div><b>↗</b></article>)}</div></div></section>
      <section className="afterimage-statement"><span>02 — OUR POINT OF VIEW</span><p>We don&apos;t chase the future.<br /><em>We give it somewhere to begin.</em></p><div className="afterimage-statement-art" aria-hidden="true"><div /><div /><div /></div></section>
      <footer className="afterimage-footer"><span>© 2026 TARRA Soft</span><span>ENGINEERING WHAT&apos;S NEXT.</span><Link href="/">Explore the immersive direction ↗</Link></footer>
    </main>
  );
}
