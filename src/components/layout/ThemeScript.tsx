export const THEME_STORAGE_KEY = 'solace-theme'

/**
 * Runs before first paint so the correct palette is applied with no flash.
 * Stored preference wins; otherwise the operating system setting is used.
 * Without JavaScript the document keeps the light palette declared in CSS.
 */
const script = `(function(){try{var k='${THEME_STORAGE_KEY}';var s=localStorage.getItem(k);var t=(s==='dark'||s==='light')?s:(window.matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light');document.documentElement.setAttribute('data-theme',t);}catch(e){document.documentElement.setAttribute('data-theme','light');}})();`

export function ThemeScript() {
  return <script dangerouslySetInnerHTML={{ __html: script }} />
}
