/** Limits shared by the contact form (client) and /api/contact (server). */
export const CONTACT_LIMITS = { name: 100, email: 200, message: 5000 } as const

export const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
