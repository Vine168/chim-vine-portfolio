import { CONTACT_LIMITS, EMAIL_PATTERN } from '#shared/contact'

interface ContactBody {
  name?: unknown
  email?: unknown
  message?: unknown
  website?: unknown
}

const text = (value: unknown) => (typeof value === 'string' ? value.trim() : '')

/**
 * Contact form → email, via Resend's HTTP API (no SDK dependency).
 *
 * Configure in the deployment environment:
 *   NUXT_RESEND_API_KEY   required; without it this returns 503 and the form
 *                         falls back to opening the visitor's mail client
 *   NUXT_CONTACT_TO       inbox that receives messages (defaults to the site email)
 *   NUXT_CONTACT_FROM     verified sender, e.g. "Portfolio <hello@your-domain.com>".
 *                         Resend's default onboarding@resend.dev only delivers
 *                         to the Resend account's own address.
 */
export default defineEventHandler(async (event) => {
  const body = await readBody<ContactBody>(event)

  // Bots that fill every field get a normal-looking success and no email.
  if (text(body?.website)) return { ok: true }

  const name = text(body?.name)
  const email = text(body?.email)
  const message = text(body?.message)

  if (
    !name ||
    !message ||
    !EMAIL_PATTERN.test(email) ||
    name.length > CONTACT_LIMITS.name ||
    email.length > CONTACT_LIMITS.email ||
    message.length > CONTACT_LIMITS.message
  ) {
    throw createError({ statusCode: 400, statusMessage: 'Invalid contact form submission' })
  }

  const { resendApiKey, contactTo, contactFrom } = useRuntimeConfig(event)
  if (!resendApiKey) {
    throw createError({ statusCode: 503, statusMessage: 'Contact form is not configured' })
  }

  // Strip line breaks so a crafted name cannot inject extra email headers.
  const safeName = name.replace(/[\r\n]+/g, ' ')

  try {
    await $fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: { Authorization: `Bearer ${resendApiKey}` },
      body: {
        from: contactFrom,
        to: [contactTo],
        reply_to: email,
        subject: `Portfolio enquiry from ${safeName}`,
        text: `${message}\n\n—\n${safeName}\n${email}`,
      },
    })
  } catch (error) {
    console.error('[contact] Resend request failed', error)
    throw createError({ statusCode: 502, statusMessage: 'Could not send the message' })
  }

  return { ok: true }
})
