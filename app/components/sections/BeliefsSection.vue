<script setup lang="ts">
const { t } = useI18n();
</script>

<template>
  <section class="beliefs-section section-shell" id="beliefs" aria-labelledby="beliefs-title">
    <div class="section-topline" data-reveal><span>{{ t("home.beliefs.toplineLeft") }}</span><span>{{ t("home.beliefs.toplineRight") }}</span></div>
    <div class="beliefs-layout">
      <div class="beliefs-heading" data-reveal>
        <p class="section-kicker">{{ t("home.beliefs.kicker") }}</p>
        <h2 id="beliefs-title">{{ t("home.beliefs.titleLineOne") }}<br />{{ t("home.beliefs.titleLineTwo") }} <span>{{ t("home.beliefs.titleEmphasis") }}</span></h2>
      </div>
      <div class="belief-list">
        <article v-for="index in 4" :key="index" data-reveal>
          <span>{{ String(index).padStart(2, "0") }}</span>
          <div><h3>{{ t(`home.beliefs.items.${index - 1}.title`) }}</h3><p>{{ t(`home.beliefs.items.${index - 1}.description`) }}</p></div>
          <b>↗</b>
        </article>
      </div>
    </div>
  </section>
</template>
