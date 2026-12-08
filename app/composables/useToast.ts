// Module scope, so a second show() from any component replaces the first timer.
let timer: ReturnType<typeof setTimeout> | undefined

/** One short-lived status message at a time (e.g. "Email address copied"). */
export function useToast() {
  const message = useState<string | null>('toast-message', () => null)

  const show = (text: string, duration = 2400) => {
    message.value = text
    clearTimeout(timer)
    timer = setTimeout(() => (message.value = null), duration)
  }

  return { message: readonly(message), show }
}
