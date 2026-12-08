<script setup lang="ts">
defineProps<{
  items: string[]
  label?: string
  /** A tag to emphasise, e.g. the technology the list is filtered by. */
  highlight?: string | null
}>()
</script>

<template>
  <!-- Stack as a plain comma-free run of monospace words, not pill chips. -->
  <ul class="flex flex-wrap gap-x-3 gap-y-1" :aria-label="label">
    <li
      v-for="item in items"
      :key="item"
      class="font-mono text-xs transition-colors duration-200"
      :class="item === highlight ? 'text-brand-600' : 'text-ink-500'"
    >
      {{ item }}
    </li>
  </ul>
</template>
