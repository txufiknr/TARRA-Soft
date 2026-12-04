<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref } from "vue";
import SiteHeader from "~/components/layout/SiteHeader.vue";
import SiteFooter from "~/components/sections/SiteFooter.vue";

definePageMeta({
  i18n: {
    paths: {
      en: "/@txufiknr",
      id: "/@txufiknr"
    }
  }
});

const { t, locale } = useI18n();
const runtimeConfig = useRuntimeConfig();
const canonicalUrl = useCanonicalUrl();
const socialImageUrl = useCanonicalUrl("/portfolio-og.svg");
const siteUrl = String(runtimeConfig.public.siteUrl).replace(/\/+$/, "");
const isIndexable = String(runtimeConfig.public.siteIndexable) === "true";
const root = ref<HTMLElement | null>(null);
const portraitFailed = ref(false);

const projectIds = ["tarrapos", "twistloom", "signal", "dhikr"] as const;
const capabilityIds = ["product", "web", "mobile", "platform"] as const;
const projectLinks: Record<(typeof projectIds)[number], string | null> = {
  tarrapos: null,
  twistloom: "https://twistloom-web.vercel.app/",
  signal: "https://tarra-soft.vercel.app/",
  dhikr: "https://play.google.com/store/apps/details?id=com.tarra.tasbih"
};
const projectStacks: Record<(typeof projectIds)[number], string[]> = {
  tarrapos: ["Flutter", "Offline-first", "AI-native"],
  twistloom: ["Next.js", "TypeScript", "PostgreSQL", "pgvector"],
  signal: ["Nuxt 4", "Vue 3", "Three.js", "GSAP"],
  dhikr: ["Flutter", "Dart", "Android"]
};

const projects = computed(() => projectIds.map((id) => ({
  id,
  href: projectLinks[id],
  stack: projectStacks[id],
  title: t("portfolio.work.projects." + id + ".title"),
  category: t("portfolio.work.projects." + id + ".category"),
  summary: t("portfolio.work.projects." + id + ".summary"),
  role: t("portfolio.work.projects." + id + ".role"),
  status: t("portfolio.work.projects." + id + ".status"),
  outcome: t("portfolio.work.projects." + id + ".outcome"),
  visual: t("portfolio.work.projects." + id + ".visual")
})));

const capabilities = computed(() => capabilityIds.map((id) => ({
  id,
  title: t("portfolio.capabilities.items." + id + ".title"),
  description: t("portfolio.capabilities.items." + id + ".description"),
  index: t("portfolio.capabilities.items." + id + ".index")
})));

const stackGroups = [
  { id: "web", stage: "active", items: ["Nuxt 4", "Vue 3", "Next.js", "TypeScript"], architecture: ["SvelteKit"] },
  { id: "api", stage: "production", items: ["Node.js", "REST APIs"], architecture: ["Bun", "Hono", "Hono RPC"] },
  { id: "mobile", stage: "production", items: ["Flutter", "Dart", "Kotlin", "Java"], architecture: [] },
  { id: "data", stage: "production", items: ["PostgreSQL", "Neon", "Drizzle ORM", "pgvector", "MySQL", "Redis"], architecture: [] },
  { id: "ai", stage: "exploring", items: ["RAG", "Embeddings", "Vector search", "LLM orchestration", "Multi-provider routing"], architecture: [] },
  { id: "creative", stage: "active", items: ["Three.js", "GLSL", "GSAP", "ScrollTrigger", "CSS motion"], architecture: [] },
  { id: "infrastructure", stage: "production", items: ["Vercel", "Cloudflare", "GitHub Actions", "Firebase", "Docker", "Git"], architecture: [] }
] as const;

const journey = computed(() => [
  {
    id: "tarra",
    current: true,
    period: t("portfolio.journey.entries.tarra.period"),
    role: t("portfolio.journey.entries.tarra.role"),
    organization: t("portfolio.journey.entries.tarra.organization"),
    description: t("portfolio.journey.entries.tarra.description"),
    highlights: [
      t("portfolio.journey.entries.tarra.highlights.first"),
      t("portfolio.journey.entries.tarra.highlights.second"),
      t("portfolio.journey.entries.tarra.highlights.third")
    ]
  },
  {
    id: "nurosoft",
    current: false,
    period: t("portfolio.journey.entries.nurosoft.period"),
    role: t("portfolio.journey.entries.nurosoft.role"),
    organization: t("portfolio.journey.entries.nurosoft.organization"),
    description: t("portfolio.journey.entries.nurosoft.description"),
    highlights: [
      t("portfolio.journey.entries.nurosoft.highlights.first"),
      t("portfolio.journey.entries.nurosoft.highlights.second"),
      t("portfolio.journey.entries.nurosoft.highlights.third")
    ]
  }
]);

useSeoMeta({
  title: () => t("portfolio.seo.title"),
  description: () => t("portfolio.seo.description"),
  robots: isIndexable ? "index,follow" : "noindex,follow",
  ogTitle: () => t("portfolio.seo.ogTitle"),
  ogDescription: () => t("portfolio.seo.ogDescription"),
  ogType: "profile",
  ogUrl: () => canonicalUrl,
  ogImage: socialImageUrl,
  ogImageAlt: () => t("portfolio.seo.ogTitle"),
  twitterCard: "summary_large_image",
  twitterTitle: () => t("portfolio.seo.ogTitle"),
  twitterDescription: () => t("portfolio.seo.ogDescription"),
  twitterImage: socialImageUrl
});

useHead(() => ({
  script: [{
    type: "application/ld+json",
    innerHTML: JSON.stringify({
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "Organization",
          "@id": siteUrl + "/#organization",
          name: "TARRA Soft",
          url: siteUrl
        },
        {
          "@type": "WebSite",
          "@id": siteUrl + "/#website",
          name: "TARRA Soft",
          url: siteUrl,
          publisher: { "@id": siteUrl + "/#organization" }
        },
        {
          "@type": "Person",
          "@id": siteUrl + "/#person-txufiknr",
          name: "Taufik Nur Rahmanda",
          alternateName: "txufiknr",
          url: canonicalUrl,
          image: "https://raw.githubusercontent.com/txufiknr/txufiknr.github.io/master/assets/images/me/taufik-nur-rahmanda-550.webp",
          jobTitle: "Software Engineer and Founder",
          description: t("portfolio.seo.description"),
          sameAs: [
            "https://github.com/txufiknr",
            "https://www.linkedin.com/in/taufik-nur-rahmanda/",
            "https://x.com/txufiknr"
          ],
          worksFor: { "@id": siteUrl + "/#organization" }
        },
        {
          "@type": "ProfilePage",
          "@id": canonicalUrl + "#profile",
          url: canonicalUrl,
          name: t("portfolio.seo.title"),
          description: t("portfolio.seo.description"),
          inLanguage: locale.value === "id" ? "id-ID" : "en",
          isPartOf: { "@id": siteUrl + "/#website" },
          mainEntity: { "@id": siteUrl + "/#person-txufiknr" }
        }
      ]
    })
  }]
}));

let motionContext: { revert: () => void } | undefined;
let motionMatchMediaRevert: (() => void) | undefined;
let cancelled = false;

onMounted(() => {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  void initializePortfolioMotion();
});

onBeforeUnmount(() => {
  cancelled = true;
  motionMatchMediaRevert?.();
  motionContext?.revert();
});

async function initializePortfolioMotion(): Promise<void> {
  if (!root.value) return;
  try {
    const [{ gsap }, { ScrollTrigger }] = await Promise.all([
      import("gsap"),
      import("gsap/ScrollTrigger")
    ]);
    if (cancelled || !root.value) return;
    gsap.registerPlugin(ScrollTrigger);
    const context = gsap.context(() => {
      gsap.from(".portfolio-hero-copy > *", {
        y: 24,
        autoAlpha: 0,
        duration: 0.82,
        stagger: 0.075,
        ease: "power3.out",
        clearProps: "all"
      });
      gsap.from(".portfolio-portrait-frame", {
        y: 34,
        scale: 0.96,
        autoAlpha: 0,
        duration: 1.15,
        delay: 0.18,
        ease: "power3.out",
        clearProps: "all"
      });
      gsap.utils.toArray<HTMLElement>("[data-portfolio-reveal]").forEach((element) => {
        gsap.fromTo(element, { y: 28, autoAlpha: 0 }, {
          y: 0,
          autoAlpha: 1,
          duration: 0.78,
          ease: "power2.out",
          clearProps: "transform,opacity,visibility",
          scrollTrigger: {
            trigger: element,
            start: "top 88%",
            once: true
          }
        });
      });
      gsap.to(".portfolio-portrait-frame", {
        yPercent: -5,
        ease: "none",
        scrollTrigger: {
          trigger: ".portfolio-hero",
          start: "top top",
          end: "bottom top",
          scrub: 0.8
        }
      });
      gsap.to(".portfolio-journey-progress", {
        scaleY: 1,
        ease: "none",
        scrollTrigger: {
          trigger: ".portfolio-journey",
          start: "top 72%",
          end: "bottom 58%",
          scrub: 0.7
        }
      });
      const workStage = root.value?.querySelector<HTMLElement>(".portfolio-work-stage");
      const workCards = workStage
        ? Array.from(workStage.querySelectorAll<HTMLElement>(".portfolio-work-card"))
        : [];

      if (workStage && workCards.length > 1) {
        const media = gsap.matchMedia();
        motionMatchMediaRevert = () => media.revert();
        media.add("(min-width: 1101px) and (min-height: 760px) and (hover: hover)", () => {
          workStage.classList.add("portfolio-work-stage--pinned");
          gsap.set(workCards.slice(1), { autoAlpha: 0, y: 22 });

          const sequence = gsap.timeline({
            scrollTrigger: {
              trigger: workStage,
              start: "top top+=96",
              end: () => "+=" + ((workCards.length - 1) * Math.max(560, Math.round(window.innerHeight * 0.72))),
              pin: workStage,
              pinSpacing: true,
              scrub: 0.55,
              anticipatePin: 1,
              invalidateOnRefresh: true
            }
          });

          workCards.slice(1).forEach((card, index) => {
            const previousCard = workCards[index];
            if (!previousCard) return;
            sequence
              .to(previousCard, { autoAlpha: 0, y: -18, duration: 0.42, ease: "none" }, index)
              .fromTo(card, { autoAlpha: 0, y: 22 }, {
                autoAlpha: 1,
                y: 0,
                duration: 0.42,
                ease: "none"
              }, index + 0.14);
          });

          return () => workStage.classList.remove("portfolio-work-stage--pinned");
        });
      }
    }, root.value);
    if (cancelled) context.revert();
    else motionContext = context;
  } catch {
    // Content is already visible; motion is progressive enhancement only.
  }
}
</script>

<template>
  <a class="portfolio-skip-link" href="#portfolio-main">{{ t("portfolio.accessibility.skip") }}</a>

  <SiteHeader />

  <main id="portfolio-main" ref="root" class="portfolio-page">
    <section id="top" class="portfolio-hero" aria-labelledby="portfolio-title">
      <div class="portfolio-hero-grid" aria-hidden="true" />
      <div class="portfolio-hero-ambient" aria-hidden="true">
        <span class="portfolio-orbit portfolio-orbit-one" />
        <span class="portfolio-orbit portfolio-orbit-two" />
        <span class="portfolio-orbit portfolio-orbit-three" />
        <span class="portfolio-signal-node portfolio-signal-node-one" />
        <span class="portfolio-signal-node portfolio-signal-node-two" />
      </div>

      <div class="portfolio-hero-inner">
        <div class="portfolio-hero-copy">
          <p class="portfolio-eyebrow"><span class="portfolio-eyebrow-line" />{{ t("portfolio.hero.eyebrow") }}</p>
          <h1 id="portfolio-title" class="portfolio-title">
            <span>Taufik</span>
            <span>Nur <em>Rahmanda.</em></span>
          </h1>
          <p class="portfolio-role">{{ t("portfolio.hero.role") }}</p>
          <p class="portfolio-intro">{{ t("portfolio.hero.description") }}</p>
          <div class="portfolio-actions">
            <a class="portfolio-button portfolio-button-primary" href="#ecosystem">{{ t("portfolio.hero.primary") }} <span aria-hidden="true">↗</span></a>
            <a class="portfolio-text-link" href="#contact">{{ t("portfolio.hero.secondary") }} <span aria-hidden="true">↓</span></a>
          </div>
          <div class="portfolio-socials">
            <span>{{ t("portfolio.hero.socialLabel") }}</span>
            <a href="https://github.com/txufiknr" target="_blank" rel="noopener noreferrer" :aria-label="'GitHub — ' + t('portfolio.accessibility.external')">GH ↗</a>
            <a href="https://www.linkedin.com/in/taufik-nur-rahmanda/" target="_blank" rel="noopener noreferrer" :aria-label="'LinkedIn — ' + t('portfolio.accessibility.external')">IN ↗</a>
            <a href="https://x.com/txufiknr" target="_blank" rel="noopener noreferrer" :aria-label="'X — ' + t('portfolio.accessibility.external')">X ↗</a>
          </div>
        </div>

        <figure class="portfolio-portrait">
          <div class="portfolio-portrait-frame">
            <img
              v-if="!portraitFailed"
              src="https://raw.githubusercontent.com/txufiknr/txufiknr.github.io/master/assets/images/me/taufik-nur-rahmanda-550.webp"
              :alt="t('portfolio.hero.portraitAlt')"
              width="550"
              height="825"
              loading="eager"
              fetchpriority="high"
              decoding="async"
              referrerpolicy="no-referrer"
              @error="portraitFailed = true"
            >
            <div v-else class="portfolio-portrait-fallback" aria-hidden="true">TN<span>TXUFIKNR</span></div>
            <div class="portfolio-portrait-shade" aria-hidden="true" />
            <span class="portfolio-portrait-index" aria-hidden="true">ID / 001</span>
            <span class="portfolio-portrait-coordinate" aria-hidden="true">−7.9° / 112.6°</span>
          </div>
          <figcaption>{{ t("portfolio.hero.imageCaption") }}</figcaption>
        </figure>
      </div>

      <div class="portfolio-hero-bottom">
        <span>{{ t("portfolio.hero.scroll") }}</span>
        <span class="portfolio-scroll-line" aria-hidden="true" />
        <span>{{ t("portfolio.hero.availability") }}</span>
      </div>
    </section>

    <section class="portfolio-proof" aria-label="Professional overview">
      <div class="portfolio-proof-item">
        <strong>{{ t("portfolio.proof.experienceValue") }}</strong>
        <span>{{ t("portfolio.proof.experienceLabel") }}</span>
      </div>
      <div class="portfolio-proof-item">
        <strong>{{ t("portfolio.proof.founderValue") }}</strong>
        <span>{{ t("portfolio.proof.founderLabel") }}</span>
      </div>
      <div class="portfolio-proof-item">
        <strong>{{ t("portfolio.proof.disciplinesValue") }}</strong>
        <span>{{ t("portfolio.proof.disciplinesLabel") }}</span>
      </div>
      <p>{{ t("portfolio.proof.note") }}</p>
    </section>

    <section id="ecosystem" class="portfolio-section portfolio-work">
      <div class="portfolio-section-topline">
        <span>{{ t("portfolio.work.index") }}</span>
        <span>{{ t("portfolio.work.eyebrow") }}</span>
      </div>
      <div class="portfolio-section-heading" data-portfolio-reveal>
        <h2>{{ t("portfolio.work.title") }}</h2>
        <p>{{ t("portfolio.work.description") }}</p>
      </div>

      <div class="portfolio-work-stage">
      <div class="portfolio-work-grid">
        <article
          v-for="(project, index) in projects"
          :key="project.id"
          class="portfolio-work-card"
          :class="['portfolio-work-card--' + project.id, { 'portfolio-work-card-featured': index === 0 }]"
        >
          <div class="portfolio-project-visual" :class="'portfolio-project-visual--' + project.id" aria-hidden="true">
            <div class="portfolio-project-visual-top">
              <span>{{ t("portfolio.work.visualLabel") }} / 0{{ index + 1 }}</span>
              <span class="portfolio-project-visual-status"><i />{{ project.status }}</span>
            </div>

            <template v-if="project.id === 'tarrapos'">
              <div class="pos-mockup">
                <div class="pos-mockup-sidebar"><img src="/brand/tarrapos-logo.svg" alt="" loading="lazy" decoding="async"><i /><i /><i /><i /></div>
                <div class="pos-mockup-main">
                  <div class="pos-mockup-heading"><span>OVERVIEW / TODAY</span><b>Business pulse</b></div>
                  <div class="pos-mockup-stats"><i /><i /><i /></div>
                  <div class="pos-mockup-table"><i /><i /><i /><i /></div>
                </div>
              </div>
              <span class="portfolio-project-visual-caption">ADAPTIVE / OFFLINE / INTELLIGENT</span>
            </template>

            <template v-else-if="project.id === 'twistloom'">
              <div class="story-mockup">
                <span class="story-mockup-kicker">A STORY IS NEVER JUST ONE STORY</span>
                <b>Every choice<br>leaves a trace.</b>
                <div class="story-mockup-branches"><i /><i /><i /><i /></div>
                <span class="story-mockup-footer">NARRATIVE STATE / 04 BRANCHES</span>
              </div>
              <span class="portfolio-project-visual-caption">STORY / CHOICE / CONSEQUENCE</span>
            </template>

            <template v-else-if="project.id === 'signal'">
              <div class="signal-mockup">
                <img class="signal-mockup-ribbon" src="/brand/tarra-ribbon-mark.svg" alt="" loading="lazy" decoding="async">
                <span>ENGINEERING<br>WHAT'S NEXT.</span>
                <small>FORM / FUNCTION / FUTURE</small>
              </div>
              <span class="portfolio-project-visual-caption">NUXT / THREE.JS / GLSL</span>
            </template>

            <template v-else>
              <div class="dhikr-product-preview">
                <img src="/products/tasbih.webp" alt="" loading="lazy" decoding="async">
                <img class="dhikr-product-logo" src="/brand/tasbih.png" alt="" loading="lazy" decoding="async">
              </div>
              <span class="portfolio-project-visual-caption">FOCUS / SIMPLICITY / ROUTINE</span>
            </template>
          </div>

          <div class="portfolio-project-content">
            <div class="portfolio-project-heading">
              <span class="portfolio-project-category">{{ project.category }}</span>
              <h3>{{ project.title }}</h3>
              <p>{{ project.summary }}</p>
            </div>
            <p class="portfolio-project-outcome">{{ project.outcome }}</p>
            <div class="portfolio-project-details">
              <div>
                <span>{{ t("portfolio.work.roleLabel") }}</span>
                <strong>{{ project.role }}</strong>
              </div>
              <div>
                <span>{{ t("portfolio.work.statusLabel") }}</span>
                <strong>{{ project.status }}</strong>
              </div>
              <div class="portfolio-project-stack">
                <span>{{ t("portfolio.work.stackLabel") }}</span>
                <ul>
                  <li v-for="tag in project.stack" :key="tag">{{ tag }}</li>
                </ul>
              </div>
            </div>
            <a v-if="project.href" class="portfolio-project-link" :href="project.href" target="_blank" rel="noopener noreferrer">
              {{ t("portfolio.work.openProject") }} <span aria-hidden="true">↗</span>
            </a>
            <span v-else class="portfolio-project-link portfolio-project-link-muted">{{ t("portfolio.work.privateProject") }}</span>
          </div>
        </article>
      </div>
      </div>
    </section>

    <section id="capabilities" class="portfolio-section portfolio-capabilities">
      <div class="portfolio-section-topline">
        <span>{{ t("portfolio.capabilities.index") }}</span>
        <span>{{ t("portfolio.capabilities.eyebrow") }}</span>
      </div>
      <div class="portfolio-section-heading" data-portfolio-reveal>
        <h2>{{ t("portfolio.capabilities.title") }}</h2>
        <p>{{ t("portfolio.capabilities.description") }}</p>
      </div>
      <div class="portfolio-capability-grid">
        <article v-for="item in capabilities" :key="item.id" class="portfolio-capability" data-portfolio-reveal>
          <span>{{ item.index }}</span>
          <h3>{{ item.title }}</h3>
          <p>{{ item.description }}</p>
          <i aria-hidden="true">↗</i>
        </article>
      </div>
    </section>

    <section class="portfolio-section portfolio-stack">
      <div class="portfolio-section-topline">
        <span>{{ t("portfolio.stack.index") }}</span>
        <span>{{ t("portfolio.stack.eyebrow") }}</span>
      </div>
      <div class="portfolio-section-heading" data-portfolio-reveal>
        <h2>{{ t("portfolio.stack.title") }}</h2>
        <p>{{ t("portfolio.stack.description") }}</p>
      </div>
      <div class="portfolio-stack-grid">
        <article v-for="group in stackGroups" :key="group.id" class="portfolio-stack-group" data-portfolio-reveal>
          <div class="portfolio-stack-group-heading">
            <h3>{{ t("portfolio.stack.groups." + group.id + ".title") }}</h3>
            <span :class="'portfolio-stack-stage portfolio-stack-stage--' + group.stage">{{ t("portfolio.stack.stages." + group.stage) }}</span>
          </div>
          <p>{{ t("portfolio.stack.groups." + group.id + ".description") }}</p>
          <ul>
            <li v-for="item in group.items" :key="item" :class="{ 'portfolio-stack-item-featured': item === 'Nuxt 4' }">{{ item }}</li>
            <li v-for="item in group.architecture || []" :key="item" class="portfolio-stack-item-architecture">{{ item }} · {{ t("portfolio.stack.stages.architecture") }}</li>
          </ul>
          <small v-if="group.id === 'web'">{{ t("portfolio.stack.notes.nuxt") }} {{ t("portfolio.stack.notes.sveltekit") }}</small>
          <small v-else-if="group.id === 'api'">{{ t("portfolio.stack.notes.hono") }}</small>
        </article>
      </div>
    </section>

    <section class="portfolio-section portfolio-journey">
      <div class="portfolio-section-topline">
        <span>{{ t("portfolio.journey.index") }}</span>
        <span>{{ t("portfolio.journey.eyebrow") }}</span>
      </div>
      <div class="portfolio-section-heading" data-portfolio-reveal>
        <h2>{{ t("portfolio.journey.title") }}</h2>
        <p>{{ t("portfolio.journey.description") }}</p>
      </div>
      <div class="portfolio-journey-track">
        <span class="portfolio-journey-progress" aria-hidden="true" />
        <article v-for="entry in journey" :key="entry.id" class="portfolio-journey-entry" data-portfolio-reveal>
          <div class="portfolio-journey-marker"><i /></div>
          <div class="portfolio-journey-period">{{ entry.period }} <span v-if="entry.current">{{ t("portfolio.journey.current") }}</span></div>
          <div class="portfolio-journey-copy">
            <h3>{{ entry.organization }}</h3>
            <p class="portfolio-journey-role">{{ entry.role }}</p>
            <p>{{ entry.description }}</p>
            <ul>
              <li v-for="highlight in entry.highlights" :key="highlight">{{ highlight }}</li>
            </ul>
          </div>
        </article>
      </div>
    </section>

    <section id="beliefs" class="portfolio-section portfolio-principles">
      <div class="portfolio-section-topline">
        <span>{{ t("portfolio.principles.index") }}</span>
        <span>{{ t("portfolio.principles.eyebrow") }}</span>
      </div>
      <div class="portfolio-section-heading" data-portfolio-reveal>
        <h2>{{ t("portfolio.principles.title") }}</h2>
      </div>
      <div class="portfolio-principle-grid">
        <article v-for="id in ['intent', 'resilience', 'clarity']" :key="id" data-portfolio-reveal>
          <span>0{{ ['intent', 'resilience', 'clarity'].indexOf(id) + 1 }}</span>
          <h3>{{ t("portfolio.principles.items." + id + ".title") }}</h3>
          <p>{{ t("portfolio.principles.items." + id + ".description") }}</p>
        </article>
      </div>
    </section>

    <section id="contact" class="portfolio-contact">
      <div class="portfolio-contact-ambient" aria-hidden="true" />
      <div class="portfolio-section-topline">
        <span>{{ t("portfolio.contact.index") }}</span>
        <span>{{ t("portfolio.contact.channels") }}</span>
      </div>
      <div class="portfolio-contact-content" data-portfolio-reveal>
        <p class="portfolio-eyebrow">{{ t("portfolio.contact.eyebrow") }}</p>
        <h2>{{ t("portfolio.contact.titleLineOne") }}<br><em>{{ t("portfolio.contact.titleLineTwo") }}</em></h2>
        <p>{{ t("portfolio.contact.description") }}</p>
        <a class="portfolio-button portfolio-button-primary" href="mailto:taufik.nur.rahmanda93@gmail.com">
          taufik.nur.rahmanda93@gmail.com <span aria-hidden="true">↗</span>
        </a>
        <div class="portfolio-contact-links">
          <a href="https://www.linkedin.com/in/taufik-nur-rahmanda/" target="_blank" rel="noopener noreferrer">{{ t("portfolio.contact.linkedinLabel") }} ↗</a>
          <a href="https://github.com/txufiknr" target="_blank" rel="noopener noreferrer">{{ t("portfolio.contact.githubLabel") }} ↗</a>
        </div>
      </div>
      <span class="portfolio-contact-monogram" aria-hidden="true">TN.</span>
      <p class="portfolio-contact-closing">{{ t("portfolio.contact.closing") }}</p>
    </section>
  </main>

  <SiteFooter />
</template>
