<script setup lang="ts">
import { references } from '~/data/references'

const { t } = useLocale()

// Only promise "on request" while no referee's details are published.
const description = computed(() =>
  references.some((person) => person.phone || person.email)
    ? undefined
    : t('references.description'),
)
</script>

<template>
  <section id="references" class="section" aria-labelledby="references-title">
    <div class="section-inner">
      <SectionHeader
        id="references-title"
        index="06"
        :eyebrow="t('references.eyebrow')"
        :title="t('references.title')"
        :description="description"
      />

      <ul class="grid border-t border-ink-900 md:grid-cols-2">
        <li
          v-for="(person, index) in references"
          :key="person.name"
          v-reveal="index * 80"
          class="border-b border-ink-200 py-7 md:pr-12 md:even:border-l md:even:pl-12"
        >
          <h3 class="text-xl font-medium md:text-2xl">{{ person.name }}</h3>
          <p class="mt-1 text-ink-600">{{ person.title }}</p>
          <p class="meta mt-3">{{ person.organization }}</p>

          <ul v-if="person.phone || person.email" class="mt-4 space-y-1 text-sm">
            <li v-if="person.phone">
              <a :href="`tel:${person.phone.replace(/\s/g, '')}`" class="link">{{ person.phone }}</a>
            </li>
            <li v-if="person.email">
              <a :href="`mailto:${person.email}`" class="link">{{ person.email }}</a>
            </li>
          </ul>
        </li>
      </ul>
    </div>
  </section>
</template>
