export const THEME_STORAGE_KEY = 'theme'

/**
 * Inlined into <head> by nuxt.config.ts: applies the stored theme (or the OS
 * preference) before first paint, so there is no flash of the wrong theme.
 * Keep it dependency-free and tiny.
 */
export const themeBootScript = `(function(){try{var t=localStorage.getItem('${THEME_STORAGE_KEY}');if(t==='dark'||(!t&&window.matchMedia('(prefers-color-scheme: dark)').matches)){document.documentElement.classList.add('dark')}}catch(e){}})()`
