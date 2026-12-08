import { email as contactEmail } from '~/data/contact'
import type { MessageKey } from '~/i18n/en'
import { CONTACT_LIMITS, EMAIL_PATTERN } from '#shared/contact'

interface ContactFields {
  name: string
  email: string
  message: string
  /** Honeypot: hidden from people, filled in by naive bots. */
  website: string
}

type FieldErrors = Partial<Record<'name' | 'email' | 'message', MessageKey>>

/**
 * Sends the form to /api/contact (server/api/contact.post.ts), which emails it
 * via Resend. If that endpoint is not configured (503) or unreachable, it falls
 * back to opening the visitor's mail client with the message prefilled, so a
 * message is never silently lost.
 */
export function useContactForm() {
  const fields = reactive<ContactFields>({ name: '', email: '', message: '', website: '' })
  const errors = reactive<FieldErrors>({})
  const status = ref<'idle' | 'sending' | 'sent' | 'mailto' | 'failed'>('idle')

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
      else status.value = 'failed'
    }
  }

  return { fields, errors, status, submit }
}
