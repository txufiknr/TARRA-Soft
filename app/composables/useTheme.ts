import { computed, onBeforeUnmount, onMounted, ref, watch } from "vue";

export type ThemePreference = "system" | "light" | "dark";
export type ResolvedTheme = "light" | "dark";

const STORAGE_KEY = "tarra-theme-preference:v1";

function isThemePreference(value: unknown): value is ThemePreference {
  return value === "system" || value === "light" || value === "dark";
}

export function useTheme() {
  const preference = useState<ThemePreference>("tarra-theme-preference", () => "system");
  const systemPrefersDark = ref(true);
  const resolvedTheme = computed<ResolvedTheme>(() => {
    if (preference.value !== "system") return preference.value;
    return systemPrefersDark.value ? "dark" : "light";
  });

  let mediaQuery: MediaQueryList | undefined;
  let onSystemChange: ((event: MediaQueryListEvent) => void) | undefined;

  function applyTheme(theme: ResolvedTheme, selectedPreference = preference.value) {
    if (!import.meta.client) return;
    const root = document.documentElement;
    root.dataset.theme = theme;
    root.dataset.themePreference = selectedPreference;
    try {
      if (selectedPreference === "system") localStorage.removeItem(STORAGE_KEY);
      else localStorage.setItem(STORAGE_KEY, selectedPreference);
    } catch {
      // Theme remains usable for this session when storage is unavailable.
    }
    const themeColor = document.querySelector<HTMLMetaElement>("#theme-color-meta");
    themeColor?.setAttribute("content", theme === "dark" ? "#07070a" : "#f6f7fb");
    window.dispatchEvent(new CustomEvent("tarra-theme-change", { detail: { theme, preference: selectedPreference } }));
  }

  function setPreference(value: ThemePreference) {
    preference.value = value;
  }

  function cyclePreference() {
    const order: ThemePreference[] = ["system", "light", "dark"];
    const index = order.indexOf(preference.value);
    setPreference(order[(index + 1) % order.length] ?? "system");
  }

  if (import.meta.client) {
    watch([preference, resolvedTheme], ([nextPreference, nextTheme]) => {
      applyTheme(nextTheme, nextPreference);
    }, { flush: "sync" });

    onMounted(() => {
      const root = document.documentElement;
      const bootPreference = root.dataset.themePreference;
      if (isThemePreference(bootPreference)) preference.value = bootPreference;
      else {
        try {
          const stored = localStorage.getItem(STORAGE_KEY);
          preference.value = isThemePreference(stored) ? stored : "system";
        } catch {
          preference.value = "system";
        }
      }

      mediaQuery = window.matchMedia("(prefers-color-scheme: dark)");
      systemPrefersDark.value = mediaQuery.matches;
      onSystemChange = (event) => {
        systemPrefersDark.value = event.matches;
        if (preference.value === "system") applyTheme(event.matches ? "dark" : "light", "system");
      };
      mediaQuery.addEventListener("change", onSystemChange);
      applyTheme(resolvedTheme.value);
    });

    onBeforeUnmount(() => {
      if (mediaQuery && onSystemChange) mediaQuery.removeEventListener("change", onSystemChange);
    });
  }

  return { preference, resolvedTheme, setPreference, cyclePreference };
}
