<script setup lang="ts">
const { locale, t } = useI18n();
const switchLocalePath = useSwitchLocalePath();
</script>

<template>
  <nav class="language-switcher" :aria-label="t('site.accessibility.languageNavigation')">
    <NuxtLink
      :to="switchLocalePath('en')"
      :aria-current="locale === 'en' ? 'page' : undefined"
      :aria-label="t('site.languageNames.en')"
      :class="{ 'is-active': locale === 'en' }"
      hreflang="en"
    >EN</NuxtLink>
    <span aria-hidden="true">/</span>
    <NuxtLink
      :to="switchLocalePath('id')"
      :aria-current="locale === 'id' ? 'page' : undefined"
      :aria-label="t('site.languageNames.id')"
      :class="{ 'is-active': locale === 'id' }"
      hreflang="id-ID"
    >ID</NuxtLink>
  </nav>
</template>
