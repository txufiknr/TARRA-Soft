export default defineNuxtPlugin((nuxtApp) => {
  const query = window.matchMedia("(prefers-reduced-motion: reduce)");
  const syncPreference = () => {
    document.documentElement.dataset.motion = query.matches ? "reduced" : "full";
  };
  syncPreference();
  query.addEventListener("change", syncPreference);
  nuxtApp.hook("app:beforeUnmount", () => {
    query.removeEventListener("change", syncPreference);
    delete document.documentElement.dataset.motion;
  });
});
