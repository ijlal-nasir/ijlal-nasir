export type Theme = "day" | "night";

/** Told to the landscape and the switch whenever the theme changes. */
export const THEME_EVENT = "themechange";

export const readTheme = (): Theme => (document.documentElement.dataset.theme === "day" ? "day" : "night");

export function setTheme(theme: Theme) {
  document.documentElement.dataset.theme = theme;
  try {
    sessionStorage.setItem("theme", theme);
  } catch {}
  window.dispatchEvent(new Event(THEME_EVENT));
}

export function onTheme(listener: () => void) {
  window.addEventListener(THEME_EVENT, listener);
  return () => window.removeEventListener(THEME_EVENT, listener);
}

/** Runs before the first paint: day or night follows the real time in Islamabad (UTC+5 all year). */
export const themeScript = `(function(){var t;try{t=sessionStorage.getItem("theme")}catch(e){}if(!t){var h=(new Date().getUTCHours()+5)%24;t=h>=7&&h<19?"day":"night"}document.documentElement.dataset.theme=t})()`;

export const islamabadTime = () =>
  new Intl.DateTimeFormat("en-GB", { timeZone: "Asia/Karachi", hour: "2-digit", minute: "2-digit", hourCycle: "h23" }).format(new Date());
