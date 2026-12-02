<script setup lang="ts">
const localeHead = useLocaleHead();
const route = useRoute();
const isAgentPage = computed(() => route.path.replace(/\/+$/, "").endsWith("/agent"));

useHead(() => ({
  htmlAttrs: localeHead.value.htmlAttrs,
  link: (localeHead.value.link || []).filter((item) => !isAgentPage.value || item.rel !== "alternate"),
  meta: localeHead.value.meta
}));
</script>

<template>
  <div class="site-frame"><slot /></div>
</template>
