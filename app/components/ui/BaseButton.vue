<script setup lang="ts">
interface Props {
  /** Internal route: renders a NuxtLink. */
  to?: string
  /** External or mailto/tel link: renders an anchor. */
  href?: string
  variant?: 'primary' | 'secondary'
  type?: 'button' | 'submit'
  external?: boolean
  block?: boolean
  disabled?: boolean
}

const {
  to,
  href,
  variant = 'primary',
  type = 'button',
  external = false,
  block = false,
  disabled = false,
} = defineProps<Props>()

const variantClasses: Record<NonNullable<Props['variant']>, string> = {
  primary: 'bg-ink-900 text-surface hover:bg-brand-600 hover:text-white',
  secondary: 'border border-ink-300 text-ink-900 hover:border-ink-900',
}

const NuxtLink = resolveComponent('NuxtLink')
const tag = computed(() => (to ? NuxtLink : href ? 'a' : 'button'))

const attrs = computed(() => {
  if (to) return { to }
  if (href) return { href, ...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {}) }
  return { type, disabled }
})
</script>

<template>
  <component
    :is="tag"
    v-bind="attrs"
    class="group/button inline-flex items-center justify-center gap-2 rounded-full px-5 py-2.5 text-sm font-medium transition-colors duration-200 disabled:cursor-not-allowed disabled:opacity-60"
    :class="[variantClasses[variant], block && 'w-full']"
  >
    <slot />
  </component>
</template>
