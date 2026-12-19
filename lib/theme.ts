export const THEME_STORAGE_KEY = "portfolio-theme";

/**
 * Runs before paint so the page never flashes the wrong theme.
 * Keep in sync with ThemeProvider.
 */
export const themeScript = `(function(){try{var key="${THEME_STORAGE_KEY}";var stored=localStorage.getItem(key);var theme=stored==="light"||stored==="dark"?stored:(window.matchMedia("(prefers-color-scheme: light)").matches?"light":"dark");var root=document.documentElement;root.classList.toggle("dark",theme==="dark");root.style.setProperty("color-scheme",theme);}catch(e){}})();`;
