<script setup lang="ts">
const { t } = useI18n();
</script>

<template>
  <section class="capabilities-section section-shell" id="capabilities" aria-labelledby="capabilities-title">
    <div class="section-topline" data-reveal><span>{{ t("home.capabilities.toplineLeft") }}</span><span>{{ t("home.capabilities.toplineRight") }}</span></div>
    <div class="capabilities-heading" data-reveal>
      <p class="section-kicker">{{ t("home.capabilities.kicker") }}</p>
      <h2 id="capabilities-title">{{ t("home.capabilities.titleLineOne") }}<br /><span>{{ t("home.capabilities.titleLineTwo") }}</span></h2>
    </div>
    <div class="capability-grid">
      <article v-for="index in 4" :key="index" class="capability-card" data-reveal>
        <div class="capability-top"><span>{{ String(index).padStart(2, "0") }}</span><span class="capability-glyph">{{ ["⌘", "✳", "⌘", "◌"][index - 1] }}</span></div>
        <div v-if="index === 1" class="capability-visual visual-code" aria-hidden="true"><b>〈</b><i>///</i><b>〉</b></div>
        <div v-else-if="index === 2" class="capability-visual visual-ai" aria-hidden="true"><i /><i /><i /><i /><i /></div>
        <div v-else-if="index === 3" class="capability-visual visual-network" aria-hidden="true"><i /><i /><i /><i /><i /><i /></div>
        <div v-else class="capability-visual visual-lab" aria-hidden="true"><i /><i /><i /></div>
        <h3>{{ t(`home.capabilities.items.${index - 1}.title`) }}</h3>
        <p>{{ t(`home.capabilities.items.${index - 1}.description`) }}</p>
        <span class="card-index">{{ t(`home.capabilities.items.${index - 1}.index`) }}</span>
      </article>
    </div>
  </section>
</template>
