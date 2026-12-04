<script setup lang="ts">
import SiteHeader from "~/components/layout/SiteHeader.vue";
import HeroVisualScene from "~/components/scenes/HeroVisualScene.vue";
const { t } = useI18n();
const localePath = useLocalePath();
const portfolioPath = localePath("profile");
</script>

<template>
  <SiteHeader />
  <section class="hero" aria-labelledby="hero-title">
    <div class="hero-grid" aria-hidden="true" />
    <HeroVisualScene />
    <div class="hero-glow hero-glow-one" aria-hidden="true" />
    <div class="hero-glow hero-glow-two" aria-hidden="true" />
    <div class="hero-art" aria-hidden="true">
      <div class="hero-art-halo" />
      <div class="hero-art-ring hero-art-ring-one" />
      <div class="hero-art-ring hero-art-ring-two" />
      <div class="hero-art-caption"><span class="caption-pulse" /><span>{{ t("home.hero.artCaption") }}</span></div>
    </div>
    <div class="hero-content">
      <p class="hero-kicker"><span class="eyebrow-line" /> {{ t("home.hero.eyebrow") }} <span class="eyebrow-year">EST. 2026</span></p>
      <h1 id="hero-title" class="hero-title">
        <span class="hero-title-line">{{ t("home.hero.titleLineOne") }}</span>
        <span class="hero-title-line">{{ t("home.hero.titleLineTwo") }} <em>{{ t("home.hero.titleEmphasis") }}</em></span>
      </h1>
      <p class="hero-description">{{ t("home.hero.description") }}</p>
      <div class="hero-actions">
        <a class="button button-primary" href="#ecosystem">{{ t("home.hero.primaryCta") }} <span aria-hidden="true">↗</span></a>
        <NuxtLink class="button button-secondary" :to="portfolioPath">{{ t("home.hero.portfolioCta") }} <span aria-hidden="true">↗</span></NuxtLink>
        <a class="text-link" href="#capabilities">{{ t("home.hero.secondaryCta") }} <span aria-hidden="true">↓</span></a>
      </div>
      <div class="hero-footnote"><span>{{ t("home.hero.footnoteOne") }}</span><i /><span>{{ t("home.hero.footnoteTwo") }}</span><i /><span>{{ t("home.hero.footnoteThree") }}</span></div>
    </div>
    <div class="hero-bottom">
      <span>{{ t("home.hero.scroll") }}</span><span class="scroll-line" /><span class="hero-bottom-right">{{ t("home.hero.bottomNote") }}</span>
    </div>
  </section>
</template>
