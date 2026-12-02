<script setup lang="ts">
const { t } = useI18n();
</script>

<template>
  <section class="contact-section section-shell" id="contact" aria-labelledby="contact-title">
    <div class="contact-ambient" aria-hidden="true" />
    <div class="contact-content" data-reveal>
      <p class="section-kicker">{{ t("home.contact.kicker") }}</p>
      <h2 id="contact-title">{{ t("home.contact.titleLineOne") }}<br /><span>{{ t("home.contact.titleLineTwo") }}</span></h2>
      <p>{{ t("home.contact.description") }}</p>
      <a class="button button-primary" href="https://github.com/txufiknr/TARRA-Soft" target="_blank" rel="noreferrer">{{ t("home.contact.cta") }} <span aria-hidden="true">↗</span></a>
    </div>
    <div class="contact-mark" aria-hidden="true">T.</div>
  </section>
</template>
