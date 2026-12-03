<script setup lang="ts">
import BrandMark from "~/components/brand/BrandMark.vue";
import ThemeSwitcher from "~/components/layout/ThemeSwitcher.vue";
import { onBeforeUnmount, onMounted, ref, computed } from "vue";

const { t } = useI18n();
const localePath = useLocalePath();
const route = useRoute();
const isScrolled = ref(false);
const isAgentMode = computed(() => route.path.replace(/\/+$/, "").endsWith("/agent"));
const humanPath = computed(() => localePath("index"));
const agentPath = computed(() => localePath("agent"));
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
  <header class="site-header" :class="{ 'site-header-scrolled': isScrolled, 'site-header-agent': isAgentMode }">
    <NuxtLink class="brand-home" :to="humanPath" :aria-label="t('site.accessibility.home')"><BrandMark /></NuxtLink>
    <nav v-if="!isAgentMode" class="desktop-nav" :aria-label="t('site.accessibility.mainNavigation')">
      <a href="#capabilities">{{ t("site.navigation.capabilities") }}</a>
      <a href="#ecosystem">{{ t("site.navigation.ecosystem") }}</a>
      <a href="#beliefs">{{ t("site.navigation.beliefs") }}</a>
    </nav>
    <div class="header-actions">
      <nav class="audience-switch header-control header-control-segmented" :aria-label="t('site.accessibility.audienceNavigation')" data-audience-switch>
        <NuxtLink :to="humanPath" :aria-current="!isAgentMode ? 'page' : undefined">{{ t("site.navigation.human") }}</NuxtLink>
        <span class="audience-switch-divider" aria-hidden="true">/</span>
        <NuxtLink :to="agentPath" :aria-current="isAgentMode ? 'page' : undefined">{{ t("site.navigation.agent") }}</NuxtLink>
      </nav>
      <ThemeSwitcher />
      <LanguageSwitcher />
      <a v-if="!isAgentMode" class="header-cta header-control header-control-cta" href="#contact">{{ t("site.navigation.contact") }} <span aria-hidden="true">↗</span></a>
      <a v-else class="header-cta header-control header-control-cta" href="https://github.com/txufiknr/TARRA-Soft" target="_blank" rel="noopener noreferrer">{{ t("site.navigation.github") }} <span aria-hidden="true">↗</span></a>
    </div>
  </header>
</template>
