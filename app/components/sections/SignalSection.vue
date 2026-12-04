<script setup lang="ts">
const { t } = useI18n();
const localePath = useLocalePath();
</script>

<template>
  <section class="signal-section section-shell" id="signal" aria-labelledby="signal-title">
    <div class="signal-orbit" aria-hidden="true"><span /><span /><span /></div>
    <div class="section-topline" data-reveal><span>{{ t("home.signal.toplineLeft") }}</span><span>{{ t("home.signal.toplineRight") }}</span></div>
    <div class="signal-copy" data-reveal>
      <p class="section-kicker">{{ t("home.signal.kicker") }}</p>
      <h2 id="signal-title">{{ t("home.signal.titleLineOne") }}<br /><span>{{ t("home.signal.titleLineTwo") }}</span></h2>
      <p class="section-lede">{{ t("home.signal.description") }}</p>
      <NuxtLink class="signal-founder-link" :to="localePath('profile')">
        {{ t("home.signal.portfolioCta") }} <span aria-hidden="true">↗</span>
      </NuxtLink>
    </div>
    <div class="signal-coordinate" aria-hidden="true">
      <span>{{ t("home.signal.coordinateOne") }}</span><span>{{ t("home.signal.coordinateTwo") }}</span><span>{{ t("home.signal.coordinateThree") }}</span>
    </div>
  </section>
</template>
