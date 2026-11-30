import Link from "next/link";
import BrandMark from "@/components/brand-mark";

export default function SiteHeader() {
  return (
    <header className="site-header">
      <Link className="brand-home" href="/" aria-label="TARRA Soft home"><BrandMark /></Link>
      <nav className="desktop-nav" aria-label="Main navigation">
        <a href="#capabilities">Capabilities</a>
        <a href="#ecosystem">Ecosystem</a>
        <a href="#beliefs">Point of view</a>
      </nav>
      <div className="header-actions">
        <Link className="concept-link" href="/concepts/afterimage"><span className="concept-dot" />Alternate concept</Link>
        <a className="header-cta" href="#contact">Start a conversation <span aria-hidden="true">↗</span></a>
      </div>
    </header>
  );
}
