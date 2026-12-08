<script setup lang="ts">
import type { ExperienceGroup } from '~/types'

const { group } = defineProps<{ group: ExperienceGroup }>()
const { t } = useLocale()
const { pick, morph } = useProjectMorph()

const single = computed(() => group.items.length === 1 ? group.items[0] : null)
</script>

<template>
  <li class="grid gap-3 border-b border-ink-200 py-8 md:grid-cols-[180px_minmax(0,1fr)] md:gap-12">
    <p class="meta tabular-nums md:pt-1.5">{{ group.period }}</p>

    <div class="grid gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] lg:gap-12">
      <div>
        <h3 class="text-xl font-medium md:text-2xl">{{ group.company }}</h3>
        <p class="mt-1 text-ink-500">{{ group.role }}</p>
        <p v-if="group.summary" class="mt-4 max-w-md text-sm leading-relaxed text-ink-600">
          {{ group.summary }}
        </p>
      </div>

      <!-- One engagement: its summary. Several: an index of the projects. -->
      <div v-if="single && !single.caseStudy" class="text-sm leading-relaxed text-ink-600">
        <p>{{ single.summary }}</p>
        <TagList :items="single.stack" label="Tools used" class="mt-3" />
      </div>

      <div v-else>
        <p v-if="group.items.length > 1" class="meta mb-2">{{ t('experience.projects') }}</p>
        <ul class="divide-y divide-ink-200">
          <li v-for="item in group.items" :key="item.id">
            <NuxtLink
              v-if="item.caseStudy"
              :to="`/projects/${item.id}`"
              class="group flex items-baseline justify-between gap-4 py-2.5"
              @click="pick(item.id, 'experience')"
            >
              <span class="min-w-0">
                <span
                  :style="morph(item.id, 'experience')"
                  class="inline-block text-ink-900 transition-colors duration-200 group-hover:text-brand-600"
                >
                  {{ item.project }}
                </span>
                <span v-if="item.role !== group.role" class="meta block whitespace-nowrap sm:ml-2 sm:inline">{{ item.role }}</span>
                <!-- Phones: dates under the name, so the name keeps the full width. -->
                <span v-if="item.period !== group.period" class="meta block tabular-nums sm:hidden">
                  {{ item.period }}
                </span>
              </span>
              <span class="meta flex shrink-0 items-center gap-2 tabular-nums">
                <span v-if="item.period !== group.period" class="hidden sm:inline">{{ item.period }}</span>
                <Icon
                  name="lucide:arrow-up-right"
                  class="size-3.5 transition-all duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-brand-600"
                  aria-hidden="true"
                />
              </span>
            </NuxtLink>
          </li>
        </ul>
      </div>
    </div>
  </li>
</template>
