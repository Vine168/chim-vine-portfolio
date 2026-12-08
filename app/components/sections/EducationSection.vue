<script setup lang="ts">
import type { Education } from '~/types'
import { educationList } from '~/data/education'

const { t } = useLocale()
const selected = ref<Education | null>(null)
</script>

<template>
  <section id="education" class="section" aria-labelledby="education-title">
    <div class="section-inner">
      <SectionHeader
        id="education-title"
        index="05"
        :eyebrow="t('education.eyebrow')"
        :title="t('education.title')"
        :description="t('education.description')"
      />

      <ol class="border-t border-ink-900">
        <li v-for="(item, index) in educationList" :key="item.id" v-reveal="index * 60">
          <EducationCard :item="item" @select="selected = item" />
        </li>
      </ol>
    </div>

    <EducationDetailModal :item="selected" @close="selected = null" />
  </section>
</template>
