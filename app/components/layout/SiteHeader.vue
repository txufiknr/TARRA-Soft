<script setup lang="ts">
import BrandMark from "~/components/brand/BrandMark.vue";
import { onBeforeUnmount, onMounted, ref } from "vue";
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
    <NuxtLink class="brand-home" to="/" aria-label="TARRA Soft home"><BrandMark /></NuxtLink>
    <nav class="desktop-nav" aria-label="Main navigation">
      <a href="/#capabilities">Capabilities</a>
      <a href="/#ecosystem">Ecosystem</a>
      <a href="/#beliefs">Point of view</a>
    </nav>
    <div class="header-actions">
      <NuxtLink class="concept-link" to="/concepts/afterimage"><span class="concept-dot" />Alternate concept</NuxtLink>
      <a class="header-cta" href="/#contact">Start a conversation <span aria-hidden="true">↗</span></a>
    </div>
  </header>
</template>
