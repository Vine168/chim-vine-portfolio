<script setup lang="ts">
import type { Education } from '~/types'

defineProps<{ item: Education }>()
const emit = defineEmits<{ select: [] }>()
const { t } = useLocale()
</script>

<template>
  <!-- A row: the whole row opens the detail dialog. -->
  <button
    type="button"
    class="group grid w-full gap-3 border-b border-ink-200 py-7 text-left md:grid-cols-[180px_minmax(0,1fr)_auto] md:items-baseline md:gap-12"
    @click="emit('select')"
  >
    <span class="meta tabular-nums">{{ item.period }}</span>
    <span class="min-w-0">
      <span class="block text-xl font-medium text-ink-900 transition-colors duration-200 group-hover:text-brand-600 md:text-2xl">
        {{ item.school }}
      </span>
      <span class="mt-1 block text-ink-500">{{ item.degree }}</span>
      <span class="mt-3 block max-w-2xl text-sm leading-relaxed text-ink-600">{{ item.summary }}</span>
    </span>
    <span class="meta inline-flex items-center gap-1.5 group-hover:text-ink-900">
      {{ t('education.details') }}
      <span class="sr-only">{{ t('education.detailsAbout', { school: item.school }) }}</span>
      <Icon
        name="lucide:plus"
        class="size-3.5 transition-transform duration-300 group-hover:rotate-90"
        aria-hidden="true"
      />
    </span>
  </button>
</template>
