/** Limits shared by the contact form (client) and /api/contact (server). */
export const CONTACT_LIMITS = { name: 100, email: 200, message: 5000 } as const

export const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

/**
 * A person needs at least a few seconds to fill in the form; a submission that
 * arrives faster than this after the form appeared is treated as a bot.
 */
export const MIN_FILL_MS = 3000
