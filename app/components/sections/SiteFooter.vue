<script setup lang="ts">
import BrandMark from "~/components/brand/BrandMark.vue";
const { t, locale } = useI18n();
const localePath = useLocalePath();
</script>

<template>
  <footer class="site-footer">
    <NuxtLink class="footer-brand" :to="localePath('index')" :aria-label="t('site.accessibility.home')"><BrandMark /></NuxtLink>
    <span class="footer-note">{{ t("site.footer.tagline") }}</span>
    <div class="footer-links">
      <NuxtLink v-if="locale === 'en'" to="/concepts/afterimage">{{ t("site.footer.alternateDirection") }}</NuxtLink>
      <a href="https://github.com/txufiknr/TARRA-Soft" target="_blank" rel="noreferrer">{{ t("site.footer.github") }} ↗</a>
    </div>
    <span class="footer-copy">{{ t("site.footer.copyright") }}</span>
  </footer>
</template>
