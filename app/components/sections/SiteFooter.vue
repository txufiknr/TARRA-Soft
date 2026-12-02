<script setup lang="ts">
import BrandMark from "~/components/brand/BrandMark.vue";
</script>

<template>
  <footer class="site-footer">
    <NuxtLink class="footer-brand" to="/" aria-label="TARRA Soft home"><BrandMark /></NuxtLink>
    <span class="footer-note">ENGINEERING WHAT'S NEXT.</span>
    <div class="footer-links">
      <NuxtLink to="/concepts/afterimage">Alternate direction</NuxtLink>
      <a href="https://github.com/txufiknr/TARRA-Soft" target="_blank" rel="noreferrer">GitHub ↗</a>
    </div>
    <span class="footer-copy">© 2026 TARRA Soft. All rights reserved.</span>
  </footer>
</template>
