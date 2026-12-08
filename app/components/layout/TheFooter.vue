<script setup lang="ts">
import { socialChannels } from '~/data/contact'
import { profile } from '~/data/profile'

const year = new Date().getFullYear()
const { t } = useLocale()

const scrollToTop = () => window.scrollTo({ top: 0, behavior: 'smooth' })
</script>

<template>
  <footer class="px-6 pb-10 sm:px-8">
    <div
      class="mx-auto flex max-w-6xl flex-col gap-6 border-t border-ink-200 pt-6 md:flex-row md:items-center md:justify-between"
    >
      <p class="meta">© {{ year }} {{ profile.name }} — {{ t('footer.built') }}</p>

      <ul class="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm">
        <li v-for="channel in socialChannels" :key="channel.label">
          <a :href="channel.href" target="_blank" rel="noopener noreferrer" class="link no-underline">
            {{ channel.label }}
          </a>
        </li>
        <li>
          <!-- A button, not #top: case-study pages have no #top anchor. -->
          <button
            type="button"
            class="inline-flex items-center gap-1 text-ink-500 transition-colors duration-200 hover:text-ink-900"
            @click="scrollToTop"
          >
            {{ t('footer.top') }}
            <Icon name="lucide:arrow-up" class="size-3.5" aria-hidden="true" />
          </button>
        </li>
      </ul>
    </div>
  </footer>
</template>
