"use client";

import dynamic from "next/dynamic";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import SiteHeader from "@/components/site-header";
import { useReducedMotionPreference } from "@/components/motion/motion-provider";
import { loadMotionEngine, mountScrollReveals } from "@/components/motion/load-motion-engine";
import { motionSelectors, motionTokens } from "@/creative/motion/tokens";
import { setMotionState } from "@/creative/engine/motion-bus";

const RibbonCanvas = dynamic(() => import("@/components/ribbon-canvas"), {
  ssr: false,
  loading: () => null,
});

function DeferredRibbon() {
  const [ready, setReady] = useState(false);
  useEffect(() => {
    const id = window.setTimeout(() => setReady(true), 650);
    return () => window.clearTimeout(id);
  }, []);
  return ready ? <RibbonCanvas /> : null;
}

export default function ImmersiveHome() {
  const rootRef = useRef<HTMLElement>(null);
  const prefersReducedMotion = useReducedMotionPreference();

  useEffect(() => {
    let cancelled = false;
    let revertContext: (() => void) | undefined;

    setMotionState({
      heroIntro: prefersReducedMotion ? 1 : 0,
      scrollProgress: 0,
      pointerActive: 0,
    });

    if (prefersReducedMotion || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setMotionState({ heroIntro: 1 });
      return;
    }

    const initializeMotion = async () => {
      try {
        const engine = await loadMotionEngine();
        if (cancelled || !rootRef.current) return;

        const { gsap, ScrollTrigger } = engine;
        const scope = rootRef.current;
        const introState = { progress: 0 };

        const context = gsap.context(() => {
          const intro = gsap.timeline({
            defaults: { ease: motionTokens.ease.reveal },
          });

          intro
            .from(motionSelectors.heroKicker, {
              y: 18,
              autoAlpha: 0,
              duration: motionTokens.duration.reveal,
            })
            .from(motionSelectors.heroTitleLines, {
              yPercent: 118,
              rotateX: -15,
              autoAlpha: 0,
              stagger: motionTokens.stagger.normal,
              duration: motionTokens.duration.cinematic,
              ease: motionTokens.ease.cinematic,
            }, "-=0.3")
            .from(motionSelectors.heroSupporting, {
              y: 22,
              autoAlpha: 0,
              stagger: motionTokens.stagger.tight,
              duration: motionTokens.duration.reveal,
            }, "-=0.62")
            .to(introState, {
              progress: 1,
              duration: motionTokens.duration.cinematic,
              ease: motionTokens.ease.cinematic,
              onUpdate: () => setMotionState({ heroIntro: introState.progress }),
            }, 0.08);

          mountScrollReveals(engine, scope);

          ScrollTrigger.create({
            trigger: "#signal",
            start: "top bottom",
            end: "bottom top",
            onUpdate: (self) => setMotionState({ scrollProgress: self.progress }),
            onLeaveBack: () => setMotionState({ scrollProgress: 0 }),
          });

          gsap.to(".signal-orbit", {
            rotate: 18,
            scale: 1.12,
            ease: motionTokens.ease.linear,
            scrollTrigger: {
              trigger: "#signal",
              start: "top bottom",
              end: "bottom top",
              scrub: 1,
            },
          });

          gsap.to(".hero-art-ring-one", {
            rotate: 335,
            duration: 82,
            repeat: -1,
            ease: "none",
          });
          gsap.to(".hero-art-ring-two", {
            rotate: -345,
            duration: 108,
            repeat: -1,
            ease: "none",
          });
          gsap.to(".hero-art-halo", {
            scale: 1.12,
            opacity: 0.78,
            duration: 6.5,
            repeat: -1,
            yoyo: true,
            ease: "sine.inOut",
          });
        }, scope);

        revertContext = () => context.revert();
      } catch {
        // The page remains fully readable when the animation runtime cannot load.
        setMotionState({ heroIntro: 1 });
      }
    };

    void initializeMotion();

    return () => {
      cancelled = true;
      revertContext?.();
    };
  }, [prefersReducedMotion]);

  return (
    <main ref={rootRef} className="immersive-site">
      <SiteHeader />
      <section className="hero" aria-labelledby="hero-title">
        <div className="hero-grid" aria-hidden="true" />
        <div className="hero-glow hero-glow-one" aria-hidden="true" />
        <div className="hero-glow hero-glow-two" aria-hidden="true" />
        <div className="hero-art" aria-hidden="true">
          <div className="hero-art-halo" />
          <div className="hero-art-ring hero-art-ring-one" />
          <div className="hero-art-ring hero-art-ring-two" />
          <DeferredRibbon />
          <div className="hero-art-caption">
            <span className="caption-pulse" /><span>FORM / FUNCTION / FUTURE</span>
          </div>
        </div>
        <div className="hero-content">
          <p className="hero-kicker"><span className="eyebrow-line" /> INDEPENDENT TECHNOLOGY STUDIO <span className="eyebrow-year">EST. 2026</span></p>
          <h1 id="hero-title" className="hero-title">
            <span className="hero-title-line">Engineering</span>
            <span className="hero-title-line">what&apos;s <em>next.</em></span>
          </h1>
          <p className="hero-description">We turn ambitious ideas into intelligent software, AI-powered products, and digital infrastructure built for the world ahead.</p>
          <div className="hero-actions">
            <a className="button button-primary" href="#ecosystem">Explore our universe <span aria-hidden="true">↗</span></a>
            <a className="text-link" href="#capabilities">Discover what we do <span aria-hidden="true">↓</span></a>
          </div>
          <div className="hero-footnote"><span>SOFTWARE</span><i /><span>INTELLIGENCE</span><i /><span>INFRASTRUCTURE</span></div>
        </div>
        <div className="hero-bottom">
          <span>SCROLL TO EXPLORE</span><span className="scroll-line" /><span className="hero-bottom-right">A NEW KIND OF TECHNOLOGY STUDIO</span>
        </div>
      </section>

      <section className="signal-section section-shell" id="signal" aria-labelledby="signal-title">
        <div className="signal-orbit" aria-hidden="true"><span /><span /><span /></div>
        <div className="section-topline" data-reveal><span>01 / THE SIGNAL</span><span>IDEAS INTO SYSTEMS</span></div>
        <div className="signal-copy" data-reveal>
          <p className="section-kicker">THE FUTURE ISN&apos;T A TEMPLATE.</p>
          <h2 id="signal-title">We build beyond<br /><span>the expected.</span></h2>
          <p className="section-lede">Technology is most powerful when it disappears into what it makes possible. We design and engineer the systems behind better ways to work, create, and grow.</p>
        </div>
        <div className="signal-coordinate" aria-hidden="true"><span>ORIGIN / EVERYWHERE</span><span>MODE / ALWAYS BUILDING</span><span>NO FIXED FRONTIER</span></div>
      </section>

      <section className="capabilities-section section-shell" id="capabilities" aria-labelledby="capabilities-title">
        <div className="section-topline" data-reveal><span>02 / WHAT WE ENGINEER</span><span>CAPABILITIES</span></div>
        <div className="capabilities-heading" data-reveal>
          <p className="section-kicker">A CONNECTED DISCIPLINE</p>
          <h2 id="capabilities-title">Not just software.<br /><span>New possibilities.</span></h2>
        </div>
        <div className="capability-grid">
          <article className="capability-card" data-reveal><div className="capability-top"><span>01</span><span className="capability-glyph">⌘</span></div><div className="capability-visual visual-code" aria-hidden="true"><b>〈</b><i>///</i><b>〉</b></div><h3>Software engineering</h3><p>Digital products and robust platforms, thoughtfully architected from the first line to the last mile.</p><span className="card-index">SYSTEMS THAT SCALE</span></article>
          <article className="capability-card" data-reveal><div className="capability-top"><span>02</span><span className="capability-glyph">✳</span></div><div className="capability-visual visual-ai" aria-hidden="true"><i /><i /><i /><i /><i /></div><h3>Artificial intelligence</h3><p>Applied intelligence, orchestration, and automation that move beyond novelty into real utility.</p><span className="card-index">INTELLIGENCE, APPLIED</span></article>
          <article className="capability-card" data-reveal><div className="capability-top"><span>03</span><span className="capability-glyph">⌘</span></div><div className="capability-visual visual-network" aria-hidden="true"><i /><i /><i /><i /><i /><i /></div><h3>Digital infrastructure</h3><p>APIs, integrations, and dependable foundations that connect products, people, and possibilities.</p><span className="card-index">BUILT TO CONNECT</span></article>
          <article className="capability-card" data-reveal><div className="capability-top"><span>04</span><span className="capability-glyph">◌</span></div><div className="capability-visual visual-lab" aria-hidden="true"><i /><i /><i /></div><h3>Research &amp; innovation</h3><p>Exploration at the edge of emerging technology, with curiosity grounded in practical outcomes.</p><span className="card-index">ALWAYS IN MOTION</span></article>
        </div>
      </section>

      <section className="ecosystem-section section-shell" id="ecosystem" aria-labelledby="ecosystem-title">
        <div className="section-topline" data-reveal><span>03 / THE ECOSYSTEM</span><span>ONE VISION / MANY EXPRESSIONS</span></div>
        <div className="ecosystem-intro" data-reveal>
          <p className="section-kicker">MADE TO MOVE THE WORLD FORWARD</p>
          <h2 id="ecosystem-title">One vision.<br /><span>Many possibilities.</span></h2>
          <p className="section-lede">A growing constellation of products and platforms, each designed to solve meaningful problems through technology.</p>
        </div>
        <article className="product-feature" data-reveal>
          <div className="product-feature-art" aria-hidden="true">
            <div className="product-grid-lines" /><div className="product-ring product-ring-a" /><div className="product-ring product-ring-b" />
            <div className="product-core"><span>T</span></div><div className="product-orbit-label">INTELLIGENT OPERATIONS / 001</div>
          </div>
          <div className="product-feature-copy">
            <div className="product-meta"><span>FLAGSHIP PRODUCT</span><span>01 — BUSINESS SYSTEMS</span></div>
            <div className="product-name">Tarra<span>POS</span></div>
            <p>An AI-native, offline-first point-of-sale platform for modern business operations.</p>
            <div className="product-tags"><span>AI-NATIVE</span><span>OFFLINE-FIRST</span><span>ADAPTIVE</span></div>
            <a className="product-link" href="https://app.tarrapos.id/login" target="_blank" rel="noreferrer">Open product portal <span aria-hidden="true">↗</span></a>
          </div>
        </article>
        <div className="ecosystem-foot" data-reveal><span>THE ECOSYSTEM IS JUST BEGINNING.</span><span>MORE WORLDS TO BUILD <b>↗</b></span></div>
      </section>

      <section className="beliefs-section section-shell" id="beliefs" aria-labelledby="beliefs-title">
        <div className="section-topline" data-reveal><span>04 / OUR POINT OF VIEW</span><span>THE TARRA PRINCIPLES</span></div>
        <div className="beliefs-layout">
          <div className="beliefs-heading" data-reveal><p className="section-kicker">A DIFFERENT WAY FORWARD</p><h2 id="beliefs-title">We believe<br />in <span>what&apos;s possible.</span></h2></div>
          <div className="belief-list">
            <article data-reveal><span>01</span><div><h3>Build with intent.</h3><p>Technology should solve real problems, not create new layers of complexity.</p></div><b>↗</b></article>
            <article data-reveal><span>02</span><div><h3>Intelligence belongs everywhere.</h3><p>AI is most meaningful when it makes products more useful, adaptive, and human.</p></div><b>↗</b></article>
            <article data-reveal><span>03</span><div><h3>Infrastructure creates freedom.</h3><p>Strong foundations give ambitious ideas the room to become reality.</p></div><b>↗</b></article>
            <article data-reveal><span>04</span><div><h3>Stay curious. Keep moving.</h3><p>The best work begins with a question and improves through iteration.</p></div><b>↗</b></article>
          </div>
        </div>
      </section>

      <section className="contact-section section-shell" id="contact" aria-labelledby="contact-title">
        <div className="contact-ambient" aria-hidden="true" />
        <div className="contact-content" data-reveal>
          <p className="section-kicker">HAVE SOMETHING AMBITIOUS IN MIND?</p>
          <h2 id="contact-title">Let&apos;s build<br /><span>what&apos;s next.</span></h2>
          <p>Good ideas deserve exceptional engineering. We&apos;re always interested in what could be possible.</p>
          <a className="button button-primary" href="https://github.com/txufiknr/TARRA-Soft" target="_blank" rel="noreferrer">Find us on GitHub <span aria-hidden="true">↗</span></a>
        </div>
        <div className="contact-mark" aria-hidden="true">T.</div>
      </section>

      <footer className="site-footer">
        <div className="footer-brand"><span className="footer-symbol">T.</span><span>TARRA Soft</span></div>
        <span className="footer-note">ENGINEERING WHAT&apos;S NEXT.</span>
        <div className="footer-links"><Link href="/concepts/afterimage">Alternate direction</Link><a href="https://github.com/txufiknr/TARRA-Soft" target="_blank" rel="noreferrer">GitHub ↗</a></div>
        <span className="footer-copy">© 2026 TARRA Soft. All rights reserved.</span>
      </footer>
    </main>
  );
}
