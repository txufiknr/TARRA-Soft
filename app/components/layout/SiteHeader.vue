<script setup lang="ts">
import BrandMark from "~/components/brand/BrandMark.vue";
import { onBeforeUnmount, onMounted, ref } from "vue";

const { t, locale } = useI18n();
const localePath = useLocalePath();
const isScrolled = ref(false);
let onScroll: (() => void) | undefined;

onMounted(() => {
  onScroll = () => { isScrolled.value = window.scrollY > 24; };
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });
});

onBeforeUnmount(() => {
  if (onScroll) window.removeEventListener("scroll", onScroll);
});
</script>

<template>
  <header class="site-header" :class="{ 'site-header-scrolled': isScrolled }">
    <NuxtLink class="brand-home" :to="localePath('index')" :aria-label="t('site.accessibility.home')"><BrandMark /></NuxtLink>
    <nav class="desktop-nav" :aria-label="t('site.accessibility.mainNavigation')">
      <a href="#capabilities">{{ t("site.navigation.capabilities") }}</a>
      <a href="#ecosystem">{{ t("site.navigation.ecosystem") }}</a>
      <a href="#beliefs">{{ t("site.navigation.beliefs") }}</a>
    </nav>
    <div class="header-actions">
      <NuxtLink v-if="locale === 'en'" class="concept-link" to="/concepts/afterimage"><span class="concept-dot" />{{ t("site.navigation.alternateConcept") }}</NuxtLink>
      <LanguageSwitcher />
      <a class="header-cta" href="#contact">{{ t("site.navigation.contact") }} <span aria-hidden="true">↗</span></a>
    </div>
  </header>
</template>
