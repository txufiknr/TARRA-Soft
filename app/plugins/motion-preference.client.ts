export default defineNuxtPlugin(() => {
  const query = window.matchMedia("(prefers-reduced-motion: reduce)");
  const syncPreference = () => {
    document.documentElement.dataset.motion = query.matches ? "reduced" : "full";
  };

  syncPreference();
  query.addEventListener("change", syncPreference);
});
