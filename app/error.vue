<script setup lang="ts">
import type { NuxtError } from '#app'

const { error } = defineProps<{ error: NuxtError }>()
const { t } = useLocale()

const notFound = computed(() => error.statusCode === 404)

useSeoMeta({ title: () => `${error.statusCode} — ${t('error.notFoundTitle')}`, robots: 'noindex' })
</script>

<template>
  <div class="flex min-h-screen flex-col justify-center px-6 sm:px-8">
    <div class="mx-auto w-full max-w-6xl">
      <p class="meta">{{ t('error.label', { code: error.statusCode ?? 500 }) }}</p>
      <h1 class="mt-4 max-w-3xl text-5xl leading-[1.02] font-medium md:text-7xl">
        {{ notFound ? t('error.notFoundTitle') : t('error.genericTitle') }}
      </h1>
      <p class="prose-body mt-6 max-w-md">
        {{ notFound ? t('error.notFoundBody') : t('error.genericBody') }}
      </p>
      <BaseButton class="mt-10" @click="clearError({ redirect: '/' })">
        <Icon name="lucide:arrow-left" class="size-4" aria-hidden="true" />
        {{ t('error.back') }}
      </BaseButton>
    </div>
  </div>
</template>
