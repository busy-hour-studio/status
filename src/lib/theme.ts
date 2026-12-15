const THEME_KEY = "busyhour-status:theme";

export type Theme = "dark" | "light";

/** Reads the initial theme from localStorage (defaults to dark). */
export function getInitialTheme(): Theme {
  try {
    const saved = localStorage.getItem(THEME_KEY);
    if (saved === "light" || saved === "dark") return saved;
  } catch {
    // Ignore storage errors in restricted environments.
  }
  return "dark";
}

/** Applies the theme class to `<html>` and persists the preference. */
export function applyTheme(theme: Theme): void {
  document.documentElement.classList.toggle("dark", theme === "dark");
  try {
    localStorage.setItem(THEME_KEY, theme);
  } catch {
    // Ignore storage errors in restricted environments.
  }
}
