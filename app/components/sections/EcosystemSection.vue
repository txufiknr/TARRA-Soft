<script setup lang="ts">
const { t } = useI18n();
const apps = [
  { href: "https://play.google.com/store/apps/details?id=com.tarra.tasbih", image: "/products/tasbih.webp", logo: "/brand/tasbih.png", icon: "◉" },
  { href: "https://play.google.com/store/apps/details?id=com.tarra.muslimdigest", image: "/products/muslimdigest.webp", logo: "/brand/muslimdigest.png", icon: "✳" },
  { href: "https://play.google.com/store/apps/details?id=com.tarra.alquran", image: "/products/quran.webp", logo: "/brand/quran.png", icon: "◌" },
  { href: "https://play.google.com/store/apps/details?id=com.tarra.zakat", image: "/products/zakat.webp", logo: "/brand/zakat.png", icon: "⊕" }
] as const;
</script>

<template>
  <section class="ecosystem-section section-shell" id="ecosystem" aria-labelledby="ecosystem-title">
    <div class="section-topline" data-reveal><span>{{ t("home.ecosystem.toplineLeft") }}</span><span>{{ t("home.ecosystem.toplineRight") }}</span></div>
    <div class="ecosystem-intro" data-reveal>
      <p class="section-kicker">{{ t("home.ecosystem.kicker") }}</p>
      <h2 id="ecosystem-title">{{ t("home.ecosystem.titleLineOne") }}<br /><span>{{ t("home.ecosystem.titleLineTwo") }}</span></h2>
      <p class="section-lede">{{ t("home.ecosystem.description") }}</p>
    </div>
    <article class="product-feature" data-reveal>
      <div class="product-feature-art" aria-hidden="true">
        <div class="product-grid-lines" /><div class="product-ring product-ring-a" /><div class="product-ring product-ring-b" />
        <div class="product-core"><img class="product-logo" :src="'/brand/tarrapos-logo.svg'" alt="" /></div>
        <div class="product-orbit-label">{{ t("home.ecosystem.productOrbitLabel") }}</div>
      </div>
      <div class="product-feature-copy">
        <div class="product-meta"><span>{{ t("home.ecosystem.productMetaOne") }}</span><span>{{ t("home.ecosystem.productMetaTwo") }}</span></div>
        <div class="product-name">Tarra<span>POS</span></div>
        <p>{{ t("home.ecosystem.productDescription") }}</p>
        <div class="product-tags"><span>{{ t("home.ecosystem.productTagOne") }}</span><span>{{ t("home.ecosystem.productTagTwo") }}</span><span>{{ t("home.ecosystem.productTagThree") }}</span></div>
        <a class="product-link" href="https://app.tarrapos.id/login" target="_blank" rel="noreferrer">{{ t("home.ecosystem.productLink") }} <span aria-hidden="true">↗</span></a>
      </div>
    </article>
    <div class="capability-grid product-app-grid">
      <a
        v-for="(app, index) in apps"
        :key="app.href"
        class="capability-card product-app-card"
        :href="app.href"
        target="_blank"
        rel="noopener noreferrer"
        data-reveal
      >
        <div class="product-app-backdrop" aria-hidden="true"><img :src="app.image" alt="" /></div>
        <div class="capability-top"><span>{{ String(index + 1).padStart(2, "0") }}</span><span class="capability-glyph">{{ app.icon }}</span></div>
        <div class="product-app-content">
          <div class="product-app-logo-wrap"><img class="product-app-logo" :src="app.logo" alt="" /></div>
          <h3>{{ t(`home.ecosystem.apps.${index}.title`) }}</h3>
          <p>{{ t(`home.ecosystem.apps.${index}.subtitle`) }}</p>
          <span class="card-index">{{ t("home.ecosystem.appStoreLink") }} ↗</span>
        </div>
      </a>
    </div>
    <div class="ecosystem-foot" data-reveal><span>{{ t("home.ecosystem.footLeft") }}</span><span>{{ t("home.ecosystem.footRight") }} <b>↗</b></span></div>
  </section>
</template>
