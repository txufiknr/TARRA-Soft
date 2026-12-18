<script setup lang="ts">
import BrandMark from "~/components/brand/BrandMark.vue";
import ThemeSwitcher from "~/components/layout/ThemeSwitcher.vue";

defineProps<{
  title: string;
  eyebrow: string;
  description: string;
  lastUpdated: string;
  lastUpdatedDate: string;
  appName: string;
  applicationId: string;
}>();
</script>

<template>
  <div class="legal-page">
    <header class="legal-nav">
      <NuxtLink class="legal-brand" to="/" aria-label="TARRA Soft home">
        <BrandMark />
      </NuxtLink>
      <div class="legal-nav-meta">
        <span>DOCUMENTS / {{ appName.toUpperCase() }}</span>
        <ThemeSwitcher />
        <NuxtLink to="/">Back to TARRA Soft <span aria-hidden="true">↗</span></NuxtLink>
      </div>
    </header>

    <main class="legal-main">
      <header class="legal-heading">
        <p class="legal-eyebrow">{{ eyebrow }}</p>
        <h1>{{ title }}</h1>
        <p class="legal-description">{{ description }}</p>
        <div class="legal-meta">
          <div>
            <span>LAST UPDATED</span>
            <time :datetime="lastUpdatedDate">{{ lastUpdated }}</time>
          </div>
          <div>
            <span>APPLICATION ID</span>
            <code>{{ applicationId }}</code>
          </div>
        </div>
      </header>

      <article class="legal-article">
        <slot />
      </article>
    </main>

    <footer class="legal-footer">
      <NuxtLink class="legal-footer-brand" to="/"><BrandMark compact /></NuxtLink>
      <span>© 2026 TARRA Soft. All rights reserved.</span>
      <NuxtLink to="/">TARRA Soft <span aria-hidden="true">↗</span></NuxtLink>
    </footer>
  </div>
</template>

<style scoped>
.legal-page {
  min-height: 100vh;
  padding: 0 5.4vw;
  background: var(--bg, #07070a);
  color: var(--ink, #f6f5fb);
}
.legal-nav {
  width: min(1120px, 100%);
  min-height: 88px;
  margin: 0 auto;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 24px;
  border-bottom: 1px solid var(--color-border);
}
.legal-brand :deep(.brand-symbol) { width: 35px; height: 35px; }
.legal-brand :deep(.brand-wordmark) { font-size: 18px; }
.legal-nav-meta {
  display: flex;
  align-items: center;
  gap: 28px;
  color: var(--color-text-muted);
  font: 500 9px/1.5 var(--font-mono);
  letter-spacing: .09em;
}
.legal-nav-meta > span { color: var(--color-accent-primary); }
.legal-nav-meta a, .legal-footer > a:last-child {
  color: var(--color-link);
  transition: color .2s ease;
}
.legal-nav-meta a:hover, .legal-footer > a:last-child:hover { color: var(--color-link-hover); }
.legal-main {
  width: min(820px, 100%);
  margin: 0 auto;
  padding: clamp(58px, 9vw, 108px) 0 100px;
}
.legal-heading {
  padding-bottom: 42px;
  border-bottom: 1px solid var(--color-border);
}
.legal-eyebrow {
  margin: 0 0 21px;
  color: var(--color-accent-primary);
  font: 500 9px/1.6 var(--font-mono);
  letter-spacing: .14em;
  text-transform: uppercase;
}
.legal-heading h1 {
  max-width: 750px;
  margin: 0;
  font: 600 clamp(42px, 7vw, 72px)/1.03 var(--font-display);
  letter-spacing: -.065em;
}
.legal-description {
  max-width: 650px;
  margin: 22px 0 0;
  color: var(--color-text-secondary);
  font-size: clamp(14px, 1.8vw, 17px);
  line-height: 1.8;
}
.legal-meta {
  display: flex;
  flex-wrap: wrap;
  gap: 24px 48px;
  margin-top: 33px;
}
.legal-meta > div { display: grid; gap: 7px; }
.legal-meta span {
  color: var(--color-text-muted);
  font: 500 8px/1.4 var(--font-mono);
  letter-spacing: .11em;
}
.legal-meta time, .legal-meta code {
  color: var(--color-text-primary);
  font: 500 11px/1.5 var(--font-mono);
}
.legal-article {
  padding-top: 34px;
  color: var(--color-text-secondary);
  font-size: 13px;
  line-height: 1.9;
  overflow-wrap: anywhere;
}
.legal-article :deep(.legal-bismillah) {
  margin: 0 0 18px;
  color: var(--color-link);
  font-style: italic;
}
.legal-article :deep(p) { margin: 0 0 16px; }
.legal-article :deep(h2) {
  margin: 48px 0 18px;
  padding-top: 23px;
  border-top: 1px solid var(--color-border);
  color: var(--color-text-primary);
  font: 600 clamp(21px, 3vw, 27px)/1.25 var(--font-display);
  letter-spacing: -.035em;
}
.legal-article :deep(h3) {
  margin: 27px 0 10px;
  color: var(--color-text-primary);
  font: 600 15px/1.45 var(--font-display);
  letter-spacing: -.015em;
}
.legal-article :deep(ul), .legal-article :deep(ol) {
  margin: 9px 0 20px;
  padding-left: 22px;
}
.legal-article :deep(li) { padding: 3px 0 5px 4px; }
.legal-article :deep(li::marker) { color: var(--color-accent-primary); }
.legal-article :deep(a) {
  color: var(--color-link);
  text-decoration: underline;
  text-decoration-color: var(--color-accent-soft);
  text-underline-offset: 3px;
}
.legal-article :deep(a:hover) { color: var(--color-link-hover); }
.legal-article :deep(strong) { color: var(--color-text-primary); font-weight: 600; }
.legal-article :deep(code) {
  padding: 2px 5px;
  border: 1px solid var(--color-border);
  border-radius: 3px;
  background: var(--color-surface);
  color: var(--color-link);
  font: 11px/1.6 var(--font-mono);
}
.legal-article :deep(.legal-table-wrap) {
  width: 100%;
  margin: 20px 0 25px;
  overflow-x: auto;
  border: 1px solid var(--color-border);
  border-radius: 5px;
}
.legal-article :deep(table) {
  width: 100%;
  border-collapse: collapse;
  text-align: left;
  font-size: 12px;
  line-height: 1.7;
}
.legal-article :deep(th), .legal-article :deep(td) {
  min-width: 115px;
  padding: 12px 14px;
  border-bottom: 1px solid var(--color-border);
  vertical-align: top;
}
.legal-article :deep(th) {
  background: var(--color-surface-raised);
  color: var(--color-text-primary);
  font: 500 9px/1.5 var(--font-mono);
  letter-spacing: .04em;
}
.legal-article :deep(tr:last-child td) { border-bottom: 0; }
.legal-article :deep(.legal-note) {
  margin: 20px 0;
  padding: 16px 18px;
  border-left: 2px solid var(--color-accent-primary);
  background: var(--color-accent-soft);
  color: var(--color-text-secondary);
}
.legal-footer {
  width: min(1120px, 100%);
  min-height: 84px;
  margin: 0 auto;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 20px;
  border-top: 1px solid var(--color-border);
  color: var(--color-text-muted);
  font: 500 9px/1.6 var(--font-mono);
  letter-spacing: .04em;
}
.legal-footer-brand :deep(.brand-symbol) { width: 27px; height: 27px; }
.legal-footer-brand :deep(.brand-wordmark) { font-size: 14px; }
.legal-footer > a:last-child { white-space: nowrap; }
@media (max-width: 640px) {
  .legal-page { padding-inline: 22px; }
  .legal-nav { min-height: 74px; }
  .legal-nav-meta { gap: 12px; font-size: 8px; }
  .legal-nav-meta > span { display: none; }
  .legal-main { padding: 58px 0 72px; }
  .legal-heading { padding-bottom: 30px; }
  .legal-meta { gap: 18px 30px; }
  .legal-footer { min-height: 76px; flex-wrap: wrap; justify-content: flex-start; padding-block: 17px; }
  .legal-footer > a:last-child { margin-left: auto; }
}
@media (max-width: 380px) {
  .legal-nav-meta { font-size: 7px; }
  .legal-brand :deep(.brand-wordmark) { font-size: 15px; }
}
</style>
