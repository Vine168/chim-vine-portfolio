import { email as contactEmail } from '~/data/contact'
import type { MessageKey } from '~/i18n/en'
import type { Ref } from 'vue'
import { CONTACT_LIMITS, EMAIL_PATTERN } from '#shared/contact'

interface ContactFields {
  name: string
  email: string
  message: string
  /** Honeypot: hidden from people, filled in by naive bots. */
  website: string
}

type FieldErrors = Partial<Record<'name' | 'email' | 'message', MessageKey>>

interface ContactFormOptions {
  /** Turnstile token to send along, when the check is enabled. */
  turnstileToken?: Ref<string>
  /** Called after every attempt; Turnstile tokens are single-use. */
  onAttempt?: () => void
}

/**
 * Sends the form to /api/contact (server/api/contact.post.ts), which emails it
 * via Resend. If that endpoint is not configured (503) or unreachable, it falls
 * back to opening the visitor's mail client with the message prefilled, so a
 * message is never silently lost.
 *
 * Spam protection lives mostly on the server; see server/api/contact.post.ts.
 */
export function useContactForm({ turnstileToken, onAttempt }: ContactFormOptions = {}) {
  const fields = reactive<ContactFields>({ name: '', email: '', message: '', website: '' })
  const errors = reactive<FieldErrors>({})
  const status = ref<'idle' | 'sending' | 'sent' | 'mailto' | 'failed' | 'limited' | 'unverified'>(
    'idle',
  )

  // When the form appeared; the server ignores submissions faster than a person.
  let shownAt = 0
  onMounted(() => (shownAt = Date.now()))

  const validate = (): boolean => {
    const name = fields.name.trim()
    const email = fields.email.trim()
    const message = fields.message.trim()

    errors.name = !name
      ? 'form.errorName'
      : name.length > CONTACT_LIMITS.name
        ? 'form.errorTooLong'
        : undefined
    errors.email = !email
      ? 'form.errorEmail'
      : !EMAIL_PATTERN.test(email) || email.length > CONTACT_LIMITS.email
        ? 'form.errorEmailInvalid'
        : undefined
    errors.message = !message
      ? 'form.errorMessage'
      : message.length > CONTACT_LIMITS.message
        ? 'form.errorTooLong'
        : undefined

    return !errors.name && !errors.email && !errors.message
  }

  const openMailClient = () => {
    const subject = `Portfolio enquiry from ${fields.name.trim()}`
    const body = `${fields.message.trim()}\n\n—\n${fields.name.trim()}\n${fields.email.trim()}`
    window.location.href = `mailto:${contactEmail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
    status.value = 'mailto'
  }

  const submit = async () => {
    if (status.value === 'sending') return
    status.value = 'idle'
    if (!validate()) return

    status.value = 'sending'
    try {
      await $fetch('/api/contact', {
        method: 'POST',
        body: {
          name: fields.name.trim(),
          email: fields.email.trim(),
          message: fields.message.trim(),
          website: fields.website,
          elapsed: Date.now() - shownAt,
          turnstileToken: turnstileToken?.value || undefined,
        },
      })
      status.value = 'sent'
      fields.name = ''
      fields.email = ''
      fields.message = ''
    } catch (error) {
      const code = (error as { statusCode?: number }).statusCode
      // 503: no email provider configured; 404/405 or no status: no server at all
      // (e.g. a static-only deploy). Either way the mail client still works.
      if (!code || code === 503 || code === 404 || code === 405) openMailClient()
      else if (code === 429) status.value = 'limited'
      else if (code === 403) status.value = 'unverified'
      else status.value = 'failed'
    } finally {
      onAttempt?.()
    }
  }

  return { fields, errors, status, submit }
}
