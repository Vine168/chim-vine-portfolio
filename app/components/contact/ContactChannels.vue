<script setup lang="ts">
import { contactChannels } from '~/data/contact'

const { t } = useLocale()

// The email already has its own headline above; list everything else.
const channels = contactChannels.filter((channel) => channel.labelKey !== 'contact.email')
</script>

<template>
  <dl class="divide-y divide-ink-200 border-y border-ink-200">
    <div
      v-for="channel in channels"
      :key="channel.label"
      class="grid grid-cols-[96px_minmax(0,1fr)] items-baseline gap-4 py-3"
    >
      <dt class="meta">{{ t(channel.labelKey) }}</dt>
      <dd class="min-w-0 text-sm">
        <a
          v-if="channel.href"
          :href="channel.href"
          :target="channel.external ? '_blank' : undefined"
          :rel="channel.external ? 'noopener noreferrer' : undefined"
          class="group inline-flex items-center gap-1.5 text-ink-900 transition-colors duration-200 hover:text-brand-600"
        >
          {{ channel.value }}
          <Icon
            v-if="channel.external"
            name="lucide:arrow-up-right"
            class="size-3.5 text-ink-400 transition-all duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-brand-600"
            aria-hidden="true"
          />
        </a>
        <span v-else class="text-ink-900">{{ channel.value }}</span>
      </dd>
    </div>
  </dl>
</template>
