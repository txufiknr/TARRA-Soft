<script setup lang="ts">
import BrandMark from "~/components/brand/BrandMark.vue";
const { t } = useI18n();
const localePath = useLocalePath();
const route = useRoute();
const isAgentMode = computed(() => route.path.replace(/\/+$/, "").endsWith("/agent"));
</script>

<template>
  <footer class="site-footer">
    <NuxtLink class="footer-brand" :to="localePath('index')" :aria-label="t('site.accessibility.home')"><BrandMark /></NuxtLink>
    <span class="footer-note">{{ t("site.footer.tagline") }}</span>
    <div class="footer-links">
      <NuxtLink :to="isAgentMode ? localePath('index') : localePath('agent')">{{ isAgentMode ? t("site.navigation.human") : t("site.navigation.agent") }}</NuxtLink>
      <NuxtLink to="/privacy/dhikr-counter">{{ t("site.footer.dhikrPrivacy") }}</NuxtLink>
      <NuxtLink to="/terms/dhikr-counter">{{ t("site.footer.dhikrTerms") }}</NuxtLink>
      <NuxtLink to="/privacy/quran-recite">{{ t("site.footer.quranPrivacy") }}</NuxtLink>
      <NuxtLink to="/terms/quran-recite">{{ t("site.footer.quranTerms") }}</NuxtLink>
      <a href="https://github.com/txufiknr/TARRA-Soft" target="_blank" rel="noopener noreferrer">{{ t("site.footer.github") }} ↗</a>
    </div>
    <span class="footer-copy">{{ t("site.footer.copyright") }}</span>
  </footer>
</template>
