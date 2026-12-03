<script setup lang="ts">
definePageMeta({ i18n: false });
import BrandMark from "~/components/brand/BrandMark.vue";
import ThemeSwitcher from "~/components/layout/ThemeSwitcher.vue";
const capabilities = [
  ["01", "Software", "Products and platforms shaped around real human and business needs."],
  ["02", "Intelligence", "AI systems that make complex work feel simpler and more natural."],
  ["03", "Infrastructure", "The connected foundations that make ambitious ideas possible."]
] as const;

useSeoMeta({
  title: "Afterimage — Alternate Brand Direction",
  description: "An alternate editorial direction for TARRA Soft: warm, precise, and radically typographic.",
  robots: "noindex,follow"
});
</script>

<template>
  <main class="afterimage-site">
    <header class="afterimage-header">
      <NuxtLink to="/" aria-label="Back to primary TARRA Soft concept"><BrandMark /></NuxtLink>
      <span>INDEPENDENT TECHNOLOGY STUDIO / 2026</span>
      <ThemeSwitcher />
      <NuxtLink class="afterimage-back" to="/">Return to primary concept ↗</NuxtLink>
    </header>
    <section class="afterimage-hero">
      <div class="afterimage-mark" aria-hidden="true"><div /><div /></div>
      <p class="afterimage-kicker">A DIFFERENT KIND OF TECHNOLOGY COMPANY</p>
      <h1>Ideas deserve<br /><em>infrastructure.</em></h1>
      <div class="afterimage-bottom">
        <p>We create the software, intelligence, and systems that turn ambitious ideas into something real.</p>
        <a href="#afterimage-work">Explore our thinking <span>↓</span></a>
      </div>
    </section>
    <section class="afterimage-work" id="afterimage-work">
      <div class="afterimage-section-label"><span>01 — OUR PRACTICE</span><span>THOUGHTFUL BY DESIGN</span></div>
      <div class="afterimage-practice">
        <h2>Technology is<br />a material.<br /><em>Possibility is the outcome.</em></h2>
        <div class="afterimage-capabilities">
          <article v-for="[number, title, body] in capabilities" :key="number">
            <span>{{ number }}</span><div><h3>{{ title }}</h3><p>{{ body }}</p></div><b>↗</b>
          </article>
        </div>
      </div>
    </section>
    <section class="afterimage-statement">
      <span>02 — OUR POINT OF VIEW</span>
      <p>We don't chase the future.<br /><em>We give it somewhere to begin.</em></p>
      <div class="afterimage-statement-art" aria-hidden="true"><div /><div /><div /></div>
    </section>
    <footer class="afterimage-footer">
      <span>© 2026 TARRA Soft</span><span>ENGINEERING WHAT'S NEXT.</span>
      <NuxtLink to="/">Explore the immersive direction ↗</NuxtLink>
    </footer>
  </main>
</template>
