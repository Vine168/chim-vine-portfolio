<script setup lang="ts">
import type { Education } from '~/types'

defineProps<{ item: Education | null }>()
const emit = defineEmits<{ close: [] }>()
const { t } = useLocale()
</script>

<template>
  <BaseModal :open="Boolean(item)" labelled-by="education-modal-title" @close="emit('close')">
    <div v-if="item">
      <div class="relative">
        <NuxtImg
          :src="item.image"
          :alt="`${item.school} campus`"
          width="672"
          height="240"
          sizes="xs:100vw sm:672px"
          format="webp"
          loading="lazy"
          class="h-40 w-full bg-ink-100 object-cover sm:h-56"
        />
        <button
          type="button"
          class="absolute top-3 right-3 inline-flex size-9 items-center justify-center rounded-full bg-surface text-ink-900 transition-transform duration-200 hover:rotate-90"
          @click="emit('close')"
        >
          <span class="sr-only">{{ t('education.close') }}</span>
          <Icon name="lucide:x" class="size-4" aria-hidden="true" />
        </button>
      </div>

      <div class="p-6 sm:p-8">
        <p class="meta tabular-nums">{{ item.period }}</p>
        <h2 id="education-modal-title" class="mt-3 text-2xl font-medium md:text-3xl">
          {{ item.school }}
        </h2>
        <p class="mt-1 text-ink-500">{{ item.degree }}</p>

        <p class="prose-body mt-6 text-base">{{ item.detail || item.summary }}</p>

        <div class="mt-8 grid gap-8 border-t border-ink-200 pt-6 sm:grid-cols-2">
          <section>
            <h3 class="meta text-ink-900">{{ t('education.courses') }}</h3>
            <ul class="mt-3 space-y-1.5 text-sm text-ink-700">
              <li v-for="course in item.courses" :key="course">{{ course }}</li>
            </ul>
          </section>

          <section>
            <h3 class="meta text-ink-900">{{ t('education.achievements') }}</h3>
            <ul class="mt-3 space-y-1.5 text-sm text-ink-700">
              <li v-for="achievement in item.achievements" :key="achievement" class="flex gap-2">
                <span class="text-brand-600" aria-hidden="true">—</span>
                <span>{{ achievement }}</span>
              </li>
            </ul>
          </section>
        </div>
      </div>
    </div>
  </BaseModal>
</template>
