export const themeStorageKey = "portfolio-theme";
export const themeChangeEvent = "portfolio-theme-change";

export function normalizeTheme(value) {
  return value === "sage" ? "sage" : "vice";
}

// Fixed source only: no stored value is interpolated into executable code.
// Runs in the document head so a saved preference applies before body content.
export const themeBootstrap = `(() => {
  try {
    document.documentElement.dataset.theme = localStorage.getItem("portfolio-theme") === "sage" ? "sage" : "vice";
  } catch {
    document.documentElement.dataset.theme = "vice";
  }
})();`;
