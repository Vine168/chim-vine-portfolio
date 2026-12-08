<script setup lang="ts">
defineProps<{
  /** Matches the aria-labelledby on the owning <section>. */
  id: string
  /** Two-digit section number, e.g. "01". */
  index: string
  eyebrow: string
  title: string
  description?: string
}>()
</script>

<template>
  <!-- Editorial header: a hairline rule, the section number and label on the
       left, the statement on the right. -->
  <header
    v-reveal
    class="mb-14 grid gap-6 border-t border-ink-200 pt-6 md:mb-20 md:grid-cols-[180px_minmax(0,1fr)] md:gap-12"
  >
    <p class="meta flex gap-3">
      <span class="text-ink-900">{{ index }}</span>
      <span>{{ eyebrow }}</span>
    </p>
    <div class="max-w-3xl">
      <h2 :id="id" class="text-3xl leading-[1.1] font-medium md:text-5xl">
        {{ title }}
      </h2>
      <p v-if="description" class="prose-body mt-5 max-w-2xl">
        {{ description }}
      </p>
    </div>
  </header>
</template>
