<script setup lang="ts">
import { experienceGroups } from '~/data/experience'

const { t } = useLocale()
</script>

<template>
  <section id="experience" class="section" aria-labelledby="experience-title">
    <div class="section-inner">
      <SectionHeader
        id="experience-title"
        index="03"
        :eyebrow="t('experience.eyebrow')"
        :title="t('experience.title')"
        :description="t('experience.description')"
      />

      <ol class="border-t border-ink-900">
        <ExperienceGroupItem
          v-for="(group, index) in experienceGroups"
          :key="group.id"
          v-reveal="index * 60"
          :group="group"
        />
      </ol>
    </div>
  </section>
</template>
