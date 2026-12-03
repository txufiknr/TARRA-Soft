<script setup lang="ts">
const localeHead = useLocaleHead();
const route = useRoute();
const isAgentPage = computed(() => route.path.replace(/\/+$/, "").endsWith("/agent"));
const isEnglishOnlyPage = computed(() => /^\/(privacy|terms)\//.test(route.path));

useHead(() => ({
  htmlAttrs: localeHead.value.htmlAttrs,
  link: (localeHead.value.link || []).filter((item) => {
    if (isAgentPage.value && item.rel === "alternate") return false;
    if (isEnglishOnlyPage.value && (item.rel === "alternate" || item.rel === "canonical")) return false;
    return true;
  }),
  meta: localeHead.value.meta
}));
</script>

<template>
  <div class="site-frame"><slot /></div>
</template>
