<script setup lang="ts">
const { locale, t } = useI18n();
const switchLocalePath = useSwitchLocalePath();
const route = useRoute();
</script>

<template>
  <nav class="language-switcher header-control header-control-segmented" :aria-label="t('site.accessibility.languageNavigation')">
    <NuxtLink
      :to="{ path: switchLocalePath('en'), hash: route.hash }"
      :aria-current="locale === 'en' ? 'page' : undefined"
      :aria-label="t('site.languageNames.en')"
      :class="{ 'is-active': locale === 'en' }"
      hreflang="en"
    >EN</NuxtLink>
    <span aria-hidden="true">/</span>
    <NuxtLink
      :to="{ path: switchLocalePath('id'), hash: route.hash }"
      :aria-current="locale === 'id' ? 'page' : undefined"
      :aria-label="t('site.languageNames.id')"
      :class="{ 'is-active': locale === 'id' }"
      hreflang="id-ID"
    >ID</NuxtLink>
  </nav>
</template>
