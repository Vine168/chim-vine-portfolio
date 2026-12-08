<script setup lang="ts">
import type { ArchitectureLayer } from '~/types'

defineProps<{ layers: ArchitectureLayer[] }>()
</script>

<template>
  <!-- Layers flow left → right on wide screens, top → bottom on narrow ones. -->
  <ol class="grid gap-px overflow-hidden rounded-sm border border-ink-200 bg-ink-200 lg:auto-cols-fr lg:grid-flow-col">
    <li
      v-for="(layer, index) in layers"
      :key="layer.label"
      v-reveal="index * 80"
      class="relative bg-surface p-5"
    >
      <p class="meta flex items-center justify-between">
        <span><span class="text-ink-900">{{ String(index + 1).padStart(2, '0') }}</span> {{ layer.label }}</span>
        <span v-if="index < layers.length - 1" class="text-ink-400" aria-hidden="true">
          <span class="lg:hidden">↓</span><span class="hidden lg:inline">→</span>
        </span>
      </p>
      <ul class="mt-4 space-y-2">
        <li v-for="node in layer.nodes" :key="node" class="font-mono text-sm text-ink-900">
          {{ node }}
        </li>
      </ul>
    </li>
  </ol>
</template>
