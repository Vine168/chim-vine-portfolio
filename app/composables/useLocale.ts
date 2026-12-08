import { en, type MessageKey } from '~/i18n/en'
import { km } from '~/i18n/km'

export type Locale = 'en' | 'km'

const messages: Record<Locale, Record<string, string>> = { en, km }
const STORAGE_KEY = 'locale'

type Params = Record<string, string | number>

const fill = (template: string, params?: Params) =>
  params
    ? template.replace(/\{(\w+)\}/g, (match, name: string) =>
        name in params ? String(params[name]) : match,
      )
    : template

/**
 * English / Khmer switch, without a routing-based i18n module.
 *
 * Pages are prerendered in English (that is what crawlers index); a visitor's
 * choice is stored in localStorage and applied on the client after hydration.
 */
export function useLocale() {
  const locale = useState<Locale>('locale', () => 'en')

  const t = (key: MessageKey, params?: Params) =>
    fill(messages[locale.value][key] ?? en[key], params)

  /** For keys built from data (e.g. skill group ids), with the data text as fallback. */
  const tOr = (key: string, fallback: string, params?: Params) =>
    fill(messages[locale.value][key] ?? fallback, params)

  const setLocale = (next: Locale) => {
    locale.value = next
    if (import.meta.client) {
      try {
        localStorage.setItem(STORAGE_KEY, next)
      } catch {
        // Private mode or storage disabled: the choice just won't persist.
      }
    }
  }

  const toggleLocale = () => setLocale(locale.value === 'en' ? 'km' : 'en')

  return { locale: readonly(locale), t, tOr, setLocale, toggleLocale }
}

export const readStoredLocale = (): Locale | null => {
  try {
    const stored = localStorage.getItem(STORAGE_KEY)
    return stored === 'en' || stored === 'km' ? stored : null
  } catch {
    return null
  }
}
