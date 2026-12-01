<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref } from "vue";
import { motionTokens } from "~~/creative/motion/tokens";
import { setMotionState } from "~~/creative/engine/motion-bus";
import { bindHeroPointerInput } from "~~/creative/engine/pointer-input";
import SiteHeader from "~/components/layout/SiteHeader.vue";
import HeroParticleField from "~/components/scenes/HeroParticleField.vue";
import RibbonScene from "~/components/scenes/RibbonScene.vue";

useSeoMeta({
  title: "Engineering What's Next",
  description: "TARRA Soft is an independent technology studio building intelligent software, AI-powered products, and digital infrastructure.",
  ogTitle: "TARRA Soft — Engineering What's Next",
  ogDescription: "An independent technology studio building intelligent software, AI-powered products, and digital infrastructure.",
  ogType: "website",
  twitterCard: "summary_large_image"
});

const root = ref<HTMLElement | null>(null);
let revertMotion: (() => void) | undefined;
let stopHeroPointerInput: (() => void) | undefined;
let cancelled = false;

onMounted(() => {
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  setMotionState({
    heroIntro: reducedMotion ? 1 : 0,
    scrollProgress: 0,
    pointerActive: 0
  });
  if (!reducedMotion) {
    const hero = root.value?.querySelector<HTMLElement>(".hero");
    if (hero) stopHeroPointerInput = bindHeroPointerInput(hero);
    void initializeMotion();
  }
});

onBeforeUnmount(() => {
  cancelled = true;
  stopHeroPointerInput?.();
  revertMotion?.();
});

async function initializeMotion(): Promise<void> {
  if (!root.value) return;
  try {
    const [{ gsap }, { ScrollTrigger }] = await Promise.all([
      import("gsap"),
      import("gsap/ScrollTrigger")
    ]);
    if (cancelled || !root.value) return;
    gsap.registerPlugin(ScrollTrigger);
    const introState = { progress: 0 };

    const context = gsap.context(() => {
      const intro = gsap.timeline({ defaults: { ease: motionTokens.ease.reveal } });
      intro
        .from(".hero-kicker", { y: 18, autoAlpha: 0, duration: motionTokens.duration.reveal })
        .from(".hero-title-line", {
          yPercent: 118,
          rotateX: -15,
          autoAlpha: 0,
          stagger: motionTokens.stagger.normal,
          duration: motionTokens.duration.cinematic,
          ease: motionTokens.ease.cinematic
        }, "-=0.3")
        .from(".hero-description, .hero-actions, .hero-footnote", {
          y: 22,
          autoAlpha: 0,
          stagger: motionTokens.stagger.tight,
          duration: motionTokens.duration.reveal
        }, "-=0.62")
        .to(introState, {
          progress: 1,
          duration: motionTokens.duration.cinematic,
          ease: motionTokens.ease.cinematic,
          onUpdate: () => setMotionState({ heroIntro: introState.progress })
        }, 0.08);

      gsap.utils.toArray<HTMLElement>("[data-reveal]").forEach((element) => {
        gsap.fromTo(element, { y: 34, autoAlpha: 0 }, {
          y: 0,
          autoAlpha: 1,
          duration: 0.82,
          ease: "power2.out",
          clearProps: "transform,opacity,visibility",
          scrollTrigger: { trigger: element, start: "top 87%", once: true }
        });
      });

      ScrollTrigger.create({
        trigger: "#signal",
        start: "top bottom",
        end: "bottom top",
        onUpdate: (self) => setMotionState({ scrollProgress: self.progress }),
        onLeaveBack: () => setMotionState({ scrollProgress: 0 })
      });

      gsap.to(".signal-orbit", {
        rotate: 18,
        scale: 1.12,
        ease: "none",
        scrollTrigger: { trigger: "#signal", start: "top bottom", end: "bottom top", scrub: 1 }
      });
      gsap.to(".hero-art-ring-one", { rotate: 335, duration: 82, repeat: -1, ease: "none" });
      gsap.to(".hero-art-ring-two", { rotate: -345, duration: 108, repeat: -1, ease: "none" });
      gsap.to(".hero-art-halo", {
        scale: 1.12,
        opacity: 0.78,
        duration: 6.5,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut"
      });
    }, root.value);

    revertMotion = () => context.revert();
  } catch {
    setMotionState({ heroIntro: 1 });
  }
}
</script>

<template>
  <main ref="root" class="immersive-site">
    <SiteHeader />
    <section class="hero" aria-labelledby="hero-title">
      <div class="hero-grid" aria-hidden="true" />
      <HeroParticleField />
      <div class="hero-glow hero-glow-one" aria-hidden="true" />
      <div class="hero-glow hero-glow-two" aria-hidden="true" />
      <div class="hero-art" aria-hidden="true">
        <div class="hero-art-halo" />
        <div class="hero-art-ring hero-art-ring-one" />
        <div class="hero-art-ring hero-art-ring-two" />
        <RibbonScene />
        <div class="hero-art-caption"><span class="caption-pulse" /><span>FORM / FUNCTION / FUTURE</span></div>
      </div>
      <div class="hero-content">
        <p class="hero-kicker"><span class="eyebrow-line" /> INDEPENDENT TECHNOLOGY STUDIO <span class="eyebrow-year">EST. 2026</span></p>
        <h1 id="hero-title" class="hero-title">
          <span class="hero-title-line">Engineering</span>
          <span class="hero-title-line">what's <em>next.</em></span>
        </h1>
        <p class="hero-description">We turn ambitious ideas into intelligent software, AI-powered products, and digital infrastructure built for the world ahead.</p>
        <div class="hero-actions">
          <a class="button button-primary" href="#ecosystem">Explore our universe <span aria-hidden="true">↗</span></a>
          <a class="text-link" href="#capabilities">Discover what we do <span aria-hidden="true">↓</span></a>
        </div>
        <div class="hero-footnote"><span>SOFTWARE</span><i /><span>INTELLIGENCE</span><i /><span>INFRASTRUCTURE</span></div>
      </div>
      <div class="hero-bottom">
        <span>SCROLL TO EXPLORE</span><span class="scroll-line" /><span class="hero-bottom-right">A NEW KIND OF TECHNOLOGY STUDIO</span>
      </div>
    </section>

    <section class="signal-section section-shell" id="signal" aria-labelledby="signal-title">
      <div class="signal-orbit" aria-hidden="true"><span /><span /><span /></div>
      <div class="section-topline" data-reveal><span>01 / THE SIGNAL</span><span>IDEAS INTO SYSTEMS</span></div>
      <div class="signal-copy" data-reveal>
        <p class="section-kicker">THE FUTURE ISN'T A TEMPLATE.</p>
        <h2 id="signal-title">We build beyond<br /><span>the expected.</span></h2>
        <p class="section-lede">Technology is most powerful when it disappears into what it makes possible. We design and engineer the systems behind better ways to work, create, and grow.</p>
      </div>
      <div class="signal-coordinate" aria-hidden="true">
        <span>ORIGIN / EVERYWHERE</span><span>MODE / ALWAYS BUILDING</span><span>NO FIXED FRONTIER</span>
      </div>
    </section>

    <section class="capabilities-section section-shell" id="capabilities" aria-labelledby="capabilities-title">
      <div class="section-topline" data-reveal><span>02 / WHAT WE ENGINEER</span><span>CAPABILITIES</span></div>
      <div class="capabilities-heading" data-reveal>
        <p class="section-kicker">A CONNECTED DISCIPLINE</p>
        <h2 id="capabilities-title">Not just software.<br /><span>New possibilities.</span></h2>
      </div>
      <div class="capability-grid">
        <article class="capability-card" data-reveal>
          <div class="capability-top"><span>01</span><span class="capability-glyph">⌘</span></div>
          <div class="capability-visual visual-code" aria-hidden="true"><b>〈</b><i>///</i><b>〉</b></div>
          <h3>Software engineering</h3>
          <p>Digital products and robust platforms, thoughtfully architected from the first line to the last mile.</p>
          <span class="card-index">SYSTEMS THAT SCALE</span>
        </article>
        <article class="capability-card" data-reveal>
          <div class="capability-top"><span>02</span><span class="capability-glyph">✳</span></div>
          <div class="capability-visual visual-ai" aria-hidden="true"><i /><i /><i /><i /><i /></div>
          <h3>Artificial intelligence</h3>
          <p>Applied intelligence, orchestration, and automation that move beyond novelty into real utility.</p>
          <span class="card-index">INTELLIGENCE, APPLIED</span>
        </article>
        <article class="capability-card" data-reveal>
          <div class="capability-top"><span>03</span><span class="capability-glyph">⌘</span></div>
          <div class="capability-visual visual-network" aria-hidden="true"><i /><i /><i /><i /><i /><i /></div>
          <h3>Digital infrastructure</h3>
          <p>APIs, integrations, and dependable foundations that connect products, people, and possibilities.</p>
          <span class="card-index">BUILT TO CONNECT</span>
        </article>
        <article class="capability-card" data-reveal>
          <div class="capability-top"><span>04</span><span class="capability-glyph">◌</span></div>
          <div class="capability-visual visual-lab" aria-hidden="true"><i /><i /><i /></div>
          <h3>Research &amp; innovation</h3>
          <p>Exploration at the edge of emerging technology, with curiosity grounded in practical outcomes.</p>
          <span class="card-index">ALWAYS IN MOTION</span>
        </article>
      </div>
    </section>

    <section class="ecosystem-section section-shell" id="ecosystem" aria-labelledby="ecosystem-title">
      <div class="section-topline" data-reveal><span>03 / THE ECOSYSTEM</span><span>ONE VISION / MANY EXPRESSIONS</span></div>
      <div class="ecosystem-intro" data-reveal>
        <p class="section-kicker">MADE TO MOVE THE WORLD FORWARD</p>
        <h2 id="ecosystem-title">One vision.<br /><span>Many possibilities.</span></h2>
        <p class="section-lede">A growing constellation of products and platforms, each designed to solve meaningful problems through technology.</p>
      </div>
      <article class="product-feature" data-reveal>
        <div class="product-feature-art" aria-hidden="true">
          <div class="product-grid-lines" /><div class="product-ring product-ring-a" /><div class="product-ring product-ring-b" />
          <div class="product-core"><span>T</span></div><div class="product-orbit-label">INTELLIGENT OPERATIONS / 001</div>
        </div>
        <div class="product-feature-copy">
          <div class="product-meta"><span>FLAGSHIP PRODUCT</span><span>01 — BUSINESS SYSTEMS</span></div>
          <div class="product-name">Tarra<span>POS</span></div>
          <p>An AI-native, offline-first point-of-sale platform for modern business operations.</p>
          <div class="product-tags"><span>AI-NATIVE</span><span>OFFLINE-FIRST</span><span>ADAPTIVE</span></div>
          <a class="product-link" href="https://app.tarrapos.id/login" target="_blank" rel="noreferrer">Open product portal <span aria-hidden="true">↗</span></a>
        </div>
      </article>
      <div class="ecosystem-foot" data-reveal><span>THE ECOSYSTEM IS JUST BEGINNING.</span><span>MORE WORLDS TO BUILD <b>↗</b></span></div>
    </section>

    <section class="beliefs-section section-shell" id="beliefs" aria-labelledby="beliefs-title">
      <div class="section-topline" data-reveal><span>04 / OUR POINT OF VIEW</span><span>THE TARRA PRINCIPLES</span></div>
      <div class="beliefs-layout">
        <div class="beliefs-heading" data-reveal>
          <p class="section-kicker">A DIFFERENT WAY FORWARD</p>
          <h2 id="beliefs-title">We believe<br />in <span>what's possible.</span></h2>
        </div>
        <div class="belief-list">
          <article data-reveal><span>01</span><div><h3>Build with intent.</h3><p>Technology should solve real problems, not create new layers of complexity.</p></div><b>↗</b></article>
          <article data-reveal><span>02</span><div><h3>Intelligence belongs everywhere.</h3><p>AI is most meaningful when it makes products more useful, adaptive, and human.</p></div><b>↗</b></article>
          <article data-reveal><span>03</span><div><h3>Infrastructure creates freedom.</h3><p>Strong foundations give ambitious ideas the room to become reality.</p></div><b>↗</b></article>
          <article data-reveal><span>04</span><div><h3>Stay curious. Keep moving.</h3><p>The best work begins with a question and improves through iteration.</p></div><b>↗</b></article>
        </div>
      </div>
    </section>

    <section class="contact-section section-shell" id="contact" aria-labelledby="contact-title">
      <div class="contact-ambient" aria-hidden="true" />
      <div class="contact-content" data-reveal>
        <p class="section-kicker">HAVE SOMETHING AMBITIOUS IN MIND?</p>
        <h2 id="contact-title">Let's build<br /><span>what's next.</span></h2>
        <p>Good ideas deserve exceptional engineering. We're always interested in what could be possible.</p>
        <a class="button button-primary" href="https://github.com/txufiknr/TARRA-Soft" target="_blank" rel="noreferrer">Find us on GitHub <span aria-hidden="true">↗</span></a>
      </div>
      <div class="contact-mark" aria-hidden="true">T.</div>
    </section>

    <footer class="site-footer">
      <div class="footer-brand"><span class="footer-symbol">T.</span><span>TARRA Soft</span></div>
      <span class="footer-note">ENGINEERING WHAT'S NEXT.</span>
      <div class="footer-links">
        <NuxtLink to="/concepts/afterimage">Alternate direction</NuxtLink>
        <a href="https://github.com/txufiknr/TARRA-Soft" target="_blank" rel="noreferrer">GitHub ↗</a>
      </div>
      <span class="footer-copy">© 2026 TARRA Soft. All rights reserved.</span>
    </footer>
  </main>
</template>
