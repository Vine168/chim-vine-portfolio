<script setup lang="ts">
import type { MessageKey } from '~/i18n/en'
import { profile } from '~/data/profile'

const { t } = useLocale()
const time = usePhnomPenhTime()

interface Fact {
  label: MessageKey
  value: string
  to?: string
  href?: string
}

const facts = computed<Fact[]>(() => [
  { label: 'about.based', value: t('profile.location') },
  { label: 'about.localTime', value: time.value ? `${time.value} (UTC+7)` : '—' },
  { label: 'about.studying', value: `${t('about.studyingValue')}, CADT` },
  { label: 'about.building', value: 'Nites', to: '/projects/nites-app' },
  { label: 'about.teaching', value: t('about.teachingValue') },
  { label: 'about.languages', value: t('about.languagesValue') },
  { label: 'about.code', value: 'github.com/Vine168', href: profile.github },
])
</script>

<template>
  <section id="about" class="section" aria-labelledby="about-title">
    <div class="section-inner">
      <SectionHeader
        id="about-title"
        index="01"
        :eyebrow="t('about.eyebrow')"
        :title="t('about.title')"
      />

      <div class="grid gap-12 md:grid-cols-[180px_minmax(0,1fr)] md:gap-12">
        <div v-reveal class="max-w-48 md:max-w-none">
          <NuxtImg
            :src="profile.heroPortrait"
            :alt="`Portrait of ${profile.name}`"
            width="360"
            height="360"
            sizes="192px md:180px"
            format="webp"
            loading="lazy"
            class="aspect-square w-full rounded-sm object-cover grayscale transition-[filter] duration-500 hover:grayscale-0"
          />
        </div>

        <div class="grid gap-12 lg:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)] lg:gap-16">
          <div v-reveal="80" class="space-y-5">
            <p class="text-xl leading-relaxed text-ink-900 md:text-2xl md:leading-snug">
              {{ t('profile.summary.0') }}
            </p>
            <p class="prose-body">{{ t('profile.summary.1') }}</p>
          </div>

          <dl v-reveal="160" class="divide-y divide-ink-200 border-y border-ink-200 self-start">
            <div v-for="fact in facts" :key="fact.label" class="grid grid-cols-[110px_minmax(0,1fr)] gap-4 py-3">
              <dt class="meta pt-0.5">{{ t(fact.label) }}</dt>
              <dd class="text-sm text-ink-900">
                <NuxtLink v-if="fact.to" :to="fact.to" class="link">{{ fact.value }}</NuxtLink>
                <a v-else-if="fact.href" :href="fact.href" target="_blank" rel="noopener noreferrer" class="link">
                  {{ fact.value }}
                </a>
                <span v-else class="tabular-nums">{{ fact.value }}</span>
              </dd>
            </div>
          </dl>
        </div>
      </div>
    </div>
  </section>
</template>
