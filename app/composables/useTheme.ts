import { THEME_STORAGE_KEY as STORAGE_KEY } from '#shared/theme'

export type Theme = 'light' | 'dark'

/**
 * Light / dark theme. The `dark` class on <html> is the source of truth: an
 * inline script in <head> (shared/theme.ts) sets it before first paint, from
 * the stored choice or the OS preference, so there is no flash of the wrong theme.
 */
export function useTheme() {
  const theme = useState<Theme>('theme', () => 'light')

  const setTheme = (next: Theme) => {
    theme.value = next
    if (!import.meta.client) return
    document.documentElement.classList.toggle('dark', next === 'dark')
    try {
      localStorage.setItem(STORAGE_KEY, next)
    } catch {
      // Storage disabled: the choice lasts for this page view only.
    }
  }

  const toggleTheme = () => setTheme(theme.value === 'dark' ? 'light' : 'dark')

  return { theme: readonly(theme), setTheme, toggleTheme }
}

