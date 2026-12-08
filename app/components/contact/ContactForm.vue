<script setup lang="ts">
import { CONTACT_LIMITS } from '#shared/contact'
import { email } from '~/data/contact'

const { t } = useLocale()
const turnstileContainer = useTemplateRef<HTMLElement>('turnstileBox')
const turnstile = useTurnstile(turnstileContainer)
const { fields, errors, status, submit } = useContactForm({
  turnstileToken: turnstile.token,
  onAttempt: turnstile.reset,
})

const problem = computed(() =>
  status.value === 'limited'
    ? t('form.limited', { email })
    : status.value === 'unverified'
      ? t('form.unverified', { email })
      : status.value === 'failed'
        ? t('form.failed', { email })
        : '',
)

// Underline-only fields: they read as part of the page, not a boxed widget.
const inputClass =
  'w-full border-0 border-b border-ink-300 bg-transparent px-0 py-2.5 text-base text-ink-900 transition-colors duration-200 placeholder:text-ink-400 hover:border-ink-500 focus:border-brand-600 focus:ring-0 focus:outline-none'

const errorText = (field: 'name' | 'email' | 'message') => {
  const key = errors[field]
  return key ? t(key, { max: CONTACT_LIMITS[field] }) : ''
}
</script>

<template>
  <form class="space-y-5" novalidate @submit.prevent="submit">
    <div class="grid gap-5 sm:grid-cols-2">
      <div>
        <label for="contact-name" class="meta block">
          {{ t('form.name') }}
        </label>
        <input
          id="contact-name"
          v-model="fields.name"
          type="text"
          autocomplete="name"
          :maxlength="CONTACT_LIMITS.name"
          :class="[inputClass, errors.name && 'border-red-500']"
          :aria-invalid="Boolean(errors.name)"
          :aria-describedby="errors.name ? 'contact-name-error' : undefined"
        />
        <p v-if="errors.name" id="contact-name-error" class="mt-1.5 text-sm text-red-600 dark:text-red-400">
          {{ errorText('name') }}
        </p>
      </div>

      <div>
        <label for="contact-email" class="meta block">
          {{ t('form.email') }}
        </label>
        <input
          id="contact-email"
          v-model="fields.email"
          type="email"
          autocomplete="email"
          :maxlength="CONTACT_LIMITS.email"
          :class="[inputClass, errors.email && 'border-red-500']"
          :aria-invalid="Boolean(errors.email)"
          :aria-describedby="errors.email ? 'contact-email-error' : undefined"
        />
        <p v-if="errors.email" id="contact-email-error" class="mt-1.5 text-sm text-red-600 dark:text-red-400">
          {{ errorText('email') }}
        </p>
      </div>
    </div>

    <div>
      <label for="contact-message" class="meta block">
        {{ t('form.message') }}
      </label>
      <textarea
        id="contact-message"
        v-model="fields.message"
        rows="5"
        :maxlength="CONTACT_LIMITS.message"
        :class="[inputClass, 'resize-y', errors.message && 'border-red-500']"
        :aria-invalid="Boolean(errors.message)"
        :aria-describedby="errors.message ? 'contact-message-error' : undefined"
      />
      <p
        v-if="errors.message"
        id="contact-message-error"
        class="mt-1.5 text-sm text-red-600 dark:text-red-400"
      >
        {{ errorText('message') }}
      </p>
    </div>

    <!-- Honeypot: invisible to people and screen readers, tempting to bots. -->
    <div class="absolute -left-[9999px]" aria-hidden="true">
      <label for="contact-website">Website</label>
      <input id="contact-website" v-model="fields.website" type="text" tabindex="-1" autocomplete="off" />
    </div>

    <!-- Turnstile check; empty unless a visitor looks suspicious. -->
    <div v-if="turnstile.enabled" ref="turnstileBox" />

    <BaseButton type="submit" :disabled="status === 'sending'">
      <Icon
        v-if="status === 'sending'"
        name="lucide:loader-circle"
        class="size-4 animate-spin"
        aria-hidden="true"
      />
      <Icon v-else name="lucide:send" class="size-4" aria-hidden="true" />
      {{ status === 'sending' ? t('form.sending') : t('form.send') }}
    </BaseButton>

    <p class="meta">{{ t('form.privacy') }}</p>

    <p
      v-if="status === 'sent' || status === 'mailto'"
      role="status"
      class="flex items-start gap-2 border-l-2 border-brand-600 pl-4 text-sm text-ink-900"
    >
      <Icon name="lucide:circle-check" class="mt-0.5 size-4 shrink-0" aria-hidden="true" />
      {{ status === 'sent' ? t('form.sent') : t('form.mailto') }}
    </p>
    <p
      v-else-if="problem"
      role="alert"
      class="border-l-2 border-red-600 pl-4 text-sm text-red-700 dark:text-red-400"
    >
      {{ problem }}
    </p>
  </form>
</template>
