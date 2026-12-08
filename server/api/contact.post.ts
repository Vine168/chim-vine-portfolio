import { CONTACT_LIMITS, EMAIL_PATTERN, MIN_FILL_MS } from '#shared/contact'

interface ContactBody {
  name?: unknown
  email?: unknown
  message?: unknown
  /** Honeypot field; people never see it. */
  website?: unknown
  /** Milliseconds between the form appearing and being submitted. */
  elapsed?: unknown
  /** Cloudflare Turnstile token, when Turnstile is configured. */
  turnstileToken?: unknown
}

const text = (value: unknown) => (typeof value === 'string' ? value.trim() : '')

// Per visitor: 3 messages per 10 minutes. Per instance overall: 20 per hour,
// which keeps a burst from using up Resend's daily free quota.
const perVisitor = createRateLimiter(3, 10 * 60_000)
const overall = createRateLimiter(20, 60 * 60_000)

/** Sends the message as plain text (no parse mode, so nothing to escape). */
async function sendTelegram(token: string, chatId: string, text: string) {
  try {
    await $fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
      method: 'POST',
      body: { chat_id: chatId, text, disable_web_page_preview: true },
    })
  } catch (error) {
    // Rethrow without the request URL: it contains the bot token, and this
    // error ends up in the deployment logs.
    const { statusCode, data } = error as { statusCode?: number; data?: { description?: string } }
    throw new Error(`Telegram sendMessage failed (${statusCode ?? 'network'}): ${data?.description ?? ''}`)
  }
}

/** Telegram caps a message at 4096 characters; leave room for the header. */
const TELEGRAM_MESSAGE_MAX = 3500

/** Asks Cloudflare whether a Turnstile token is genuine and unused. */
async function verifyTurnstile(token: string, secret: string, ip?: string) {
  if (!token) return false
  try {
    const result = await $fetch<{ success: boolean }>(
      'https://challenges.cloudflare.com/turnstile/v0/siteverify',
      { method: 'POST', body: { secret, response: token, remoteip: ip } },
    )
    return result.success
  } catch (error) {
    console.error('[contact] Turnstile verification failed', error)
    return false
  }
}

/**
 * Contact form → email (Resend) and/or a Telegram notification. Each channel
 * is used when configured; the send succeeds if at least one delivers. With
 * neither configured this returns 503 and the form falls back to opening the
 * visitor's mail client.
 *
 * Email (Resend's HTTP API, no SDK dependency):
 *   NUXT_RESEND_API_KEY   enables email delivery
 *   NUXT_CONTACT_TO       inbox that receives messages (defaults to the site email)
 *   NUXT_CONTACT_FROM     verified sender, e.g. "Portfolio <hello@your-domain.com>".
 *                         Resend's default onboarding@resend.dev only delivers
 *                         to the Resend account's own address.
 *
 * Telegram (a bot that messages you; see README for setup):
 *   NUXT_TELEGRAM_BOT_TOKEN   token from @BotFather
 *   NUXT_TELEGRAM_CHAT_ID     your chat id with the bot
 *
 * Optional spam protection (Cloudflare Turnstile); set both or neither:
 *   NUXT_PUBLIC_TURNSTILE_SITE_KEY   shown to the browser to render the check
 *   NUXT_TURNSTILE_SECRET_KEY        used here to verify the check's token
 *
 * Always on: a honeypot field, a minimum fill time, and rate limits.
 */
export default defineEventHandler(async (event) => {
  const body = await readBody<ContactBody>(event)

  // Bots get a normal-looking success and no email: a filled honeypot, or a
  // form submitted faster than a person could type it. A missing fill time
  // (a script posting directly, or a page loaded before this check existed)
  // is rejected with an error instead, so a real person is never silently lost.
  const elapsed = typeof body?.elapsed === 'number' ? body.elapsed : Number.NaN
  if (text(body?.website) || elapsed < MIN_FILL_MS) return { ok: true }

  const name = text(body?.name)
  const email = text(body?.email)
  const message = text(body?.message)

  if (
    !Number.isFinite(elapsed) ||
    !name ||
    !message ||
    !EMAIL_PATTERN.test(email) ||
    name.length > CONTACT_LIMITS.name ||
    email.length > CONTACT_LIMITS.email ||
    message.length > CONTACT_LIMITS.message
  ) {
    throw createError({ statusCode: 400, statusMessage: 'Invalid contact form submission' })
  }

  const config = useRuntimeConfig(event)
  const emailEnabled = Boolean(config.resendApiKey)
  const telegramEnabled = Boolean(config.telegramBotToken && config.telegramChatId)
  if (!emailEnabled && !telegramEnabled) {
    throw createError({ statusCode: 503, statusMessage: 'Contact form is not configured' })
  }

  const ip = getRequestIP(event, { xForwardedFor: true })
  for (const limited of [perVisitor(ip ?? 'unknown'), overall('all')]) {
    if (!limited.ok) {
      setResponseHeader(event, 'Retry-After', limited.retryAfter)
      throw createError({ statusCode: 429, statusMessage: 'Too many messages' })
    }
  }

  if (config.turnstileSecretKey && config.public.turnstileSiteKey) {
    const human = await verifyTurnstile(text(body?.turnstileToken), config.turnstileSecretKey, ip)
    if (!human) throw createError({ statusCode: 403, statusMessage: 'Verification failed' })
  }

  // Strip line breaks so a crafted name cannot inject extra email headers.
  const safeName = name.replace(/[\r\n]+/g, ' ')

  const deliveries: Promise<unknown>[] = []

  if (emailEnabled) {
    deliveries.push(
      $fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: { Authorization: `Bearer ${config.resendApiKey}` },
        body: {
          from: config.contactFrom,
          to: [config.contactTo],
          reply_to: email,
          subject: `Portfolio enquiry from ${safeName}`,
          text: `${message}\n\n—\n${safeName}\n${email}`,
        },
      }),
    )
  }

  if (telegramEnabled) {
    const preview =
      message.length > TELEGRAM_MESSAGE_MAX
        ? `${message.slice(0, TELEGRAM_MESSAGE_MAX)}… (cut short; full text by email)`
        : message
    deliveries.push(
      sendTelegram(
        config.telegramBotToken,
        config.telegramChatId,
        `📬 New portfolio message\n\nFrom: ${safeName}\nEmail: ${email}\n\n${preview}`,
      ),
    )
  }

  const results = await Promise.allSettled(deliveries)
  const failures = results.filter((result) => result.status === 'rejected')
  for (const failure of failures) console.error('[contact] delivery failed', failure.reason)

  if (failures.length === results.length) {
    throw createError({ statusCode: 502, statusMessage: 'Could not send the message' })
  }

  return { ok: true }
})
