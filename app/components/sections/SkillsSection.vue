<script setup lang="ts">
import { skillGroups } from '~/data/skills'
import { projectsUsing } from '~/data/projects'

const { t, tOr } = useLocale()
const { showProjectsUsing } = useProjectFilter()
</script>

<template>
  <section id="skills" class="section" aria-labelledby="skills-title">
    <div class="section-inner">
      <SectionHeader
        id="skills-title"
        index="04"
        :eyebrow="t('skills.eyebrow')"
        :title="t('skills.title')"
        :description="t('skills.description')"
      />

      <div class="grid gap-x-8 gap-y-12 border-t border-ink-900 pt-8 sm:grid-cols-2 lg:grid-cols-5">
        <section
          v-for="(group, index) in skillGroups"
          :key="group.id"
          v-reveal="index * 60"
          :aria-labelledby="`skills-${group.id}`"
        >
          <h3 :id="`skills-${group.id}`" class="meta text-ink-900">
            {{ tOr(`skills.group.${group.id}.title`, group.title) }}
          </h3>
          <p class="mt-2 text-sm leading-relaxed text-ink-500">
            {{ tOr(`skills.group.${group.id}.description`, group.description) }}
          </p>

          <!-- Phones: skills flow side by side; wider screens: one per line. -->
          <ul class="mt-5 flex flex-wrap gap-x-5 gap-y-2 sm:block sm:space-y-1.5">
            <li v-for="skill in group.skills" :key="skill.name">
              <!-- Skills used in a project filter the project index. -->
              <button
                v-if="projectsUsing(skill.name).length"
                type="button"
                class="group text-left text-lg text-ink-900 transition-colors duration-200 hover:text-brand-600"
                :title="t('skills.usedIn', { count: projectsUsing(skill.name).length, tech: skill.name })"
                @click="showProjectsUsing(skill.name)"
              >
                <span class="underline decoration-ink-300 decoration-1 underline-offset-4 group-hover:decoration-brand-600">
                  {{ skill.name }}
                </span>
                <sup class="ml-0.5 font-mono text-[10px] text-ink-500 group-hover:text-brand-600">
                  {{ projectsUsing(skill.name).length }}
                </sup>
              </button>
              <span v-else class="text-lg text-ink-500">{{ skill.name }}</span>
            </li>
          </ul>
        </section>
      </div>
    </div>
  </section>
</template>
