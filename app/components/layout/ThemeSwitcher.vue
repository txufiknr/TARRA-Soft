<script setup lang="ts">
import type { ThemePreference } from "~/composables/useTheme";

const { t } = useI18n();
const { preference, cyclePreference } = useTheme();

function changeTheme() {
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const root = document.documentElement;
  const button = document.activeElement instanceof HTMLElement ? document.activeElement : null;
  if (reduceMotion) {
    cyclePreference();
    return;
  }

  if (button) {
    const bounds = button.getBoundingClientRect();
    const x = bounds.left + bounds.width / 2;
    const y = bounds.top + bounds.height / 2;
    const radius = Math.hypot(Math.max(x, window.innerWidth - x), Math.max(y, window.innerHeight - y));
    root.style.setProperty("--theme-origin-x", `${x}px`);
    root.style.setProperty("--theme-origin-y", `${y}px`);
    root.style.setProperty("--theme-reveal-radius", `${radius}px`);
  }

  root.dataset.themeTransition = "active";
  const transitionDocument = document as Document & { startViewTransition?: (callback: () => void) => { finished: Promise<void> } };
  if (transitionDocument.startViewTransition) {
    try {
      const transition = transitionDocument.startViewTransition(cyclePreference);
      void transition.finished.then(() => { delete root.dataset.themeTransition; }, () => { delete root.dataset.themeTransition; });
      return;
    } catch {
      // A browser may expose the API but still fail to start a transition.
    }
  }
  cyclePreference();
  window.setTimeout(() => { delete root.dataset.themeTransition; }, 520);
}

const nextPreference = computed<ThemePreference>(() => {
  if (preference.value === "system") return "light";
  if (preference.value === "light") return "dark";
  return "system";
});
const nextLabel = computed(() => t(`site.theme.next${nextPreference.value.charAt(0).toUpperCase()}${nextPreference.value.slice(1)}`));
</script>

<template>
  <button
    class="theme-switcher header-control"
    type="button"
    :aria-label="nextLabel"
    :title="nextLabel"
    :data-theme-preference="preference"
    @click="changeTheme"
  >
    <svg v-if="preference === 'light'" viewBox="0 0 24 24" aria-hidden="true">
      <circle cx="12" cy="12" r="3.5" />
      <path d="M12 2v2m0 16v2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42M2 12h2m16 0h2M4.93 19.07l1.42-1.42m11.3-11.3 1.42-1.42" />
    </svg>
    <svg v-else-if="preference === 'dark'" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M20.2 15.1A8.5 8.5 0 0 1 8.9 3.8 8.6 8.6 0 1 0 20.2 15.1Z" />
    </svg>
    <svg v-else viewBox="0 0 24 24" aria-hidden="true">
      <rect x="3.5" y="4.5" width="17" height="12" rx="1.8" />
      <path d="M8 20h8m-4-3.5V20" />
      <path d="M6.5 7.5h11v6h-11z" class="theme-screen" />
    </svg>
    <span class="theme-switcher-label">{{ t(`site.theme.${preference}`) }}</span>
  </button>
</template>
