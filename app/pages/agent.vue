<script setup lang="ts">
import SiteHeader from "~/components/layout/SiteHeader.vue";
import SiteFooter from "~/components/sections/SiteFooter.vue";

const { t, locale } = useI18n();
const localePath = useLocalePath();
const canonicalUrl = useCanonicalUrl();
const socialImageUrl = useCanonicalUrl(locale.value === "id" ? "/og-image-id.svg" : "/og-image.svg");

useSeoMeta({
  title: () => t("seo.agent.title"),
  description: () => t("seo.agent.description"),
  robots: "noindex,follow",
  ogTitle: () => t("seo.agent.title"),
  ogDescription: () => t("seo.agent.description"),
  ogType: "website",
  ogUrl: () => canonicalUrl,
  ogImage: socialImageUrl,
  ogImageAlt: () => t("seo.home.ogImageAlt"),
  twitterCard: "summary_large_image",
  twitterTitle: () => t("seo.agent.title"),
  twitterDescription: () => t("seo.agent.description"),
  twitterImage: socialImageUrl
});

// The page deliberately reuses the existing company identity and does not
// create a second Organization entity in structured data.
const capabilityKeys = ["software", "ai", "infrastructure", "research"] as const;
const products = [
  { key: "tarrapos", href: "https://app.tarrapos.id/login" },
  { key: "tasbih", href: "https://play.google.com/store/apps/details?id=com.tarra.tasbih" },
  { key: "muslimDigest", href: "https://play.google.com/store/apps/details?id=com.tarra.muslimdigest" },
  { key: "quran", href: "https://play.google.com/store/apps/details?id=com.tarra.alquran" },
  { key: "zakat", href: "https://play.google.com/store/apps/details?id=com.tarra.zakat" }
] as const;
</script>

<template>
  <main class="agent-page">
    <SiteHeader />
    <header class="agent-page-header">
      <div class="agent-eyebrow">{{ t("agent.eyebrow") }}</div>
      <h1>{{ t("agent.title") }}</h1>
      <p class="agent-lede">{{ t("agent.summary") }}</p>
    </header>

    <div class="agent-document">
      <section aria-labelledby="agent-company">
        <p class="agent-index">01 / {{ t("agent.sections.companyLabel") }}</p>
        <h2 id="agent-company">{{ t("agent.sections.companyTitle") }}</h2>
        <dl class="agent-facts">
          <div><dt>{{ t("agent.facts.name") }}</dt><dd>TARRA Soft</dd></div>
          <div><dt>{{ t("agent.facts.type") }}</dt><dd>{{ t("agent.facts.typeValue") }}</dd></div>
          <div><dt>{{ t("agent.facts.focus") }}</dt><dd>{{ t("agent.facts.focusValue") }}</dd></div>
          <div><dt>{{ t("agent.facts.primaryAudience") }}</dt><dd>{{ t("agent.facts.audienceValue") }}</dd></div>
        </dl>
        <p>{{ t("agent.companyDescription") }}</p>
      </section>

      <section aria-labelledby="agent-capabilities">
        <p class="agent-index">02 / {{ t("agent.sections.capabilitiesLabel") }}</p>
        <h2 id="agent-capabilities">{{ t("agent.sections.capabilitiesTitle") }}</h2>
        <ul class="agent-capabilities">
          <li v-for="key in capabilityKeys" :key="key">
            <h3>{{ t(`agent.capabilities.${key}.title`) }}</h3>
            <p>{{ t(`agent.capabilities.${key}.description`) }}</p>
          </li>
        </ul>
        <p class="agent-qualification">{{ t("agent.capabilityQualification") }}</p>
      </section>

      <section aria-labelledby="agent-products">
        <p class="agent-index">03 / {{ t("agent.sections.productsLabel") }}</p>
        <h2 id="agent-products">{{ t("agent.sections.productsTitle") }}</h2>
        <ul class="agent-products">
          <li v-for="product in products" :key="product.key">
            <div><h3>{{ t(`agent.products.${product.key}.name`) }}</h3><p>{{ t(`agent.products.${product.key}.description`) }}</p></div>
            <a :href="product.href" target="_blank" rel="noopener noreferrer">{{ t("agent.officialLink") }} <span aria-hidden="true">↗</span></a>
          </li>
        </ul>
        <p class="agent-qualification">{{ t("agent.productQualification") }}</p>
      </section>

      <section aria-labelledby="agent-collaboration">
        <p class="agent-index">04 / {{ t("agent.sections.collaborationLabel") }}</p>
        <h2 id="agent-collaboration">{{ t("agent.sections.collaborationTitle") }}</h2>
        <p>{{ t("agent.collaboration") }}</p>
        <a class="agent-primary-link" href="https://github.com/txufiknr/TARRA-Soft" target="_blank" rel="noopener noreferrer">{{ t("agent.githubCta") }} <span aria-hidden="true">↗</span></a>
      </section>

      <section aria-labelledby="agent-notes">
        <p class="agent-index">05 / {{ t("agent.sections.notesLabel") }}</p>
        <h2 id="agent-notes">{{ t("agent.sections.notesTitle") }}</h2>
        <ol class="agent-notes">
          <li>{{ t("agent.notes.companyProduct") }}</li>
          <li>{{ t("agent.notes.releaseStatus") }}</li>
          <li>{{ t("agent.notes.officialSources") }}</li>
          <li>{{ t("agent.notes.unknowns") }}</li>
        </ol>
      </section>
    </div>

    <SiteFooter />
  </main>
</template>
