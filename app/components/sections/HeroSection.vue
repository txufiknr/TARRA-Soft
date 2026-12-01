<script setup lang="ts">
import SiteHeader from "~/components/layout/SiteHeader.vue";
import HeroParticleField from "~/components/scenes/HeroParticleField.vue";
import RibbonScene from "~/components/scenes/RibbonScene.vue";
</script>

<template>
  <SiteHeader />
  <section class="hero" aria-labelledby="hero-title">
      <div class="hero-grid" aria-hidden="true" />
      <HeroParticleField />
      <div class="hero-glow hero-glow-one" aria-hidden="true" />
      <div class="hero-glow hero-glow-two" aria-hidden="true" />
      <div class="hero-art" aria-hidden="true">
        <div class="hero-art-halo" />
        <div class="hero-art-ring hero-art-ring-one" />
        <div class="hero-art-ring hero-art-ring-two" />
        <RibbonScene />
        <div class="hero-art-caption"><span class="caption-pulse" /><span>FORM / FUNCTION / FUTURE</span></div>
      </div>
      <div class="hero-content">
        <p class="hero-kicker"><span class="eyebrow-line" /> INDEPENDENT TECHNOLOGY STUDIO <span class="eyebrow-year">EST. 2026</span></p>
        <h1 id="hero-title" class="hero-title">
          <span class="hero-title-line">Engineering</span>
          <span class="hero-title-line">what's <em>next.</em></span>
        </h1>
        <p class="hero-description">We turn ambitious ideas into intelligent software, AI-powered products, and digital infrastructure built for the world ahead.</p>
        <div class="hero-actions">
          <a class="button button-primary" href="#ecosystem">Explore our universe <span aria-hidden="true">↗</span></a>
          <a class="text-link" href="#capabilities">Discover what we do <span aria-hidden="true">↓</span></a>
        </div>
        <div class="hero-footnote"><span>SOFTWARE</span><i /><span>INTELLIGENCE</span><i /><span>INFRASTRUCTURE</span></div>
      </div>
      <div class="hero-bottom">
        <span>SCROLL TO EXPLORE</span><span class="scroll-line" /><span class="hero-bottom-right">A NEW KIND OF TECHNOLOGY STUDIO</span>
      </div>
    </section>
</template>
