/**
 * Restores the visitor's saved language and the theme chosen by the <head>
 * boot script. Waits for hydration to finish (app:suspense:resolve), so the
 * prerendered English markup hydrates cleanly before anything switches.
 */
export default defineNuxtPlugin((nuxtApp) => {
  let restored = false

  nuxtApp.hook('app:suspense:resolve', () => {
    if (restored) return
    restored = true

    const { setLocale } = useLocale()
    const { setTheme } = useTheme()

    const stored = readStoredLocale()
    if (stored) setLocale(stored)

    setTheme(document.documentElement.classList.contains('dark') ? 'dark' : 'light')
  })
})
