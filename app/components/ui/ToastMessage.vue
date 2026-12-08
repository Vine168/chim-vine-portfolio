<script setup lang="ts">
const { message } = useToast()
</script>

<template>
  <div class="pointer-events-none fixed inset-x-0 bottom-6 z-[60] flex justify-center px-4" aria-live="polite">
    <Transition
      enter-active-class="transition duration-200 ease-out"
      enter-from-class="translate-y-2 opacity-0"
      leave-active-class="transition duration-150 ease-in"
      leave-to-class="translate-y-2 opacity-0"
    >
      <p
        v-if="message"
        class="flex items-center gap-2 rounded-full bg-ink-900 px-4 py-2 text-sm font-medium text-surface shadow-lg"
      >
        <Icon name="lucide:check" class="size-4 text-brand-400" aria-hidden="true" />
        {{ message }}
      </p>
    </Transition>
  </div>
</template>
