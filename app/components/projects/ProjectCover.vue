<script setup lang="ts">
import type { Cover } from '~/types'

const { cover, alt, eager = false } = defineProps<{
  cover?: Cover
  alt: string
  /** Above-the-fold use (case-study header): load immediately. */
  eager?: boolean
}>()
</script>

<template>
  <div
    class="relative flex items-center justify-center overflow-hidden"
    :style="{ background: cover?.background ?? 'var(--color-ink-100)' }"
  >
    <NuxtImg
      v-if="cover?.src && cover.fit === 'cover'"
      :src="cover.src"
      :alt="alt"
      width="800"
      height="450"
      sizes="100vw sm:50vw lg:600px"
      format="webp"
      :loading="eager ? 'eager' : 'lazy'"
      class="absolute inset-0 size-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
    />
    <!-- Logos are shown whole; fit="inside" stops the optimiser cropping them. -->
    <NuxtImg
      v-else-if="cover?.src"
      :src="cover.src"
      :alt="alt"
      width="480"
      height="270"
      fit="inside"
      sizes="320px sm:480px"
      format="webp"
      :loading="eager ? 'eager' : 'lazy'"
      class="object-contain transition-transform duration-500 group-hover:scale-[1.06]"
      :class="
        cover.compact
          ? 'size-20 rounded-2xl shadow-lg sm:size-24'
          : cover.wide
            ? 'w-full'
            : 'max-h-[72%] max-w-[78%]'
      "
    />
    <Icon
      v-else
      :name="cover?.icon ?? 'lucide:folder'"
      class="size-16 text-white/90 transition-transform duration-500 group-hover:scale-110"
      aria-hidden="true"
    />
  </div>
</template>
