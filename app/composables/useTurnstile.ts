import type { ShallowRef } from 'vue'

interface TurnstileApi {
  render(container: HTMLElement, options: Record<string, unknown>): string
  reset(widgetId: string): void
  remove(widgetId: string): void
}

declare global {
  interface Window {
    turnstile?: TurnstileApi
  }
}

const SCRIPT_URL = 'https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit'
let loading: Promise<TurnstileApi> | null = null

/** Loads Cloudflare's script once per page, however many forms ask for it. */
function loadTurnstile(): Promise<TurnstileApi> {
  loading ??= new Promise<TurnstileApi>((resolve, reject) => {
    if (window.turnstile) return resolve(window.turnstile)
    const script = document.createElement('script')
    script.src = SCRIPT_URL
    script.async = true
    script.onload = () =>
      window.turnstile ? resolve(window.turnstile) : reject(new Error('Turnstile unavailable'))
    script.onerror = () => {
      loading = null
      reject(new Error('Turnstile script failed to load'))
    }
    document.head.appendChild(script)
  })
  return loading
}

/**
 * Cloudflare Turnstile, the "are you human?" check, for the contact form.
 *
 * Only active when NUXT_PUBLIC_TURNSTILE_SITE_KEY is set. It uses the
 * `interaction-only` appearance: most visitors never see it, and only a
 * suspicious one is shown a checkbox. The token it produces is single-use,
 * so call `reset` after every submission.
 */
export function useTurnstile(container: Readonly<ShallowRef<HTMLElement | null>>) {
  const siteKey = useRuntimeConfig().public.turnstileSiteKey
  const enabled = Boolean(siteKey)
  const token = ref('')
  const { theme } = useTheme()
  let widgetId: string | undefined

  onMounted(async () => {
    if (!enabled || !container.value) return
    try {
      const turnstile = await loadTurnstile()
      widgetId = turnstile.render(container.value, {
        sitekey: siteKey,
        appearance: 'interaction-only',
        theme: theme.value,
        'refresh-expired': 'auto',
        callback: (value: string) => (token.value = value),
        'expired-callback': () => (token.value = ''),
        'error-callback': () => {
          token.value = ''
        },
      })
    } catch (error) {
      // Blocked by an extension or offline: the server will reject the send,
      // and the form tells the visitor to email directly instead.
      console.warn('[contact]', error)
    }
  })

  onBeforeUnmount(() => {
    if (widgetId) window.turnstile?.remove(widgetId)
  })

  const reset = () => {
    token.value = ''
    if (widgetId) window.turnstile?.reset(widgetId)
  }

  return { enabled, token, reset }
}
