<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref } from "vue";
import { motionTokens } from "~~/creative/motion/tokens";
import { setMotionState } from "~~/creative/engine/motion-bus";
import { bindHeroPointerInput } from "~~/creative/engine/pointer-input";
import HeroSection from "~/components/sections/HeroSection.vue";
import SignalSection from "~/components/sections/SignalSection.vue";
import CapabilitiesSection from "~/components/sections/CapabilitiesSection.vue";
import EcosystemSection from "~/components/sections/EcosystemSection.vue";
import BeliefsSection from "~/components/sections/BeliefsSection.vue";
import ContactSection from "~/components/sections/ContactSection.vue";
import SiteFooter from "~/components/sections/SiteFooter.vue";

const runtimeConfig = useRuntimeConfig();
const canonicalUrl = useCanonicalUrl("/");
const socialImageUrl = useCanonicalUrl("/og-image.svg");
const isIndexable = String(runtimeConfig.public.siteIndexable) === "true";

const companyDescription = "TARRA Soft is an independent technology studio building intelligent software, AI-powered products, and digital infrastructure.";

useSeoMeta({
  title: "TARRA Soft — Independent Technology Studio",
  description: companyDescription,
  robots: isIndexable ? "index,follow" : "noindex,follow",
  ogTitle: "TARRA Soft — Engineering What's Next",
  ogDescription: companyDescription,
  ogType: "website",
  ogUrl: canonicalUrl,
  ogImage: socialImageUrl,
  ogImageAlt: "TARRA Soft — Engineering What's Next",
  twitterCard: "summary_large_image",
  twitterTitle: "TARRA Soft — Engineering What's Next",
  twitterDescription: companyDescription,
  twitterImage: socialImageUrl
});

useHead({
  link: [{ rel: "canonical", href: canonicalUrl }],
  script: [{
    type: "application/ld+json",
    innerHTML: JSON.stringify({
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "Organization",
          "@id": `${canonicalUrl}#organization`,
          name: "TARRA Soft",
          url: canonicalUrl,
          description: companyDescription
        },
        {
          "@type": "WebSite",
          "@id": `${canonicalUrl}#website`,
          name: "TARRA Soft",
          url: canonicalUrl,
          publisher: { "@id": `${canonicalUrl}#organization` },
          inLanguage: "en"
        }
      ]
    })
  }]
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
  const hero = root.value?.querySelector<HTMLElement>(".hero");
  if (hero) stopHeroPointerInput = bindHeroPointerInput(hero);
  if (!reducedMotion) void initializeMotion();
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
    <HeroSection />
    <SignalSection />
    <CapabilitiesSection />
    <EcosystemSection />
    <BeliefsSection />
    <ContactSection />
    <SiteFooter />
  </main>
</template>
