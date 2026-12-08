<script setup lang="ts">
import type { Project } from '~/types'
import { projects, projectTechnologies, projectsUsing } from '~/data/projects'

const { t } = useLocale()
const { pick, morph } = useProjectMorph()
const { tech: activeTech, clear } = useProjectFilter()

// Chips for technologies shared by 2+ projects keep the row short; a one-off
// technology picked from the Skills section is added while it is active.
const chips = computed(() => {
  const shared = projectTechnologies.filter((tech) => projectsUsing(tech).length > 1)
  const active = activeTech.value
  return active && !shared.includes(active) ? [...shared, active] : shared
})

const visible = computed(() => (activeTech.value ? projectsUsing(activeTech.value) : projects))

const toggle = (tech: string) => {
  activeTech.value = activeTech.value === tech ? null : tech
}

const chipClass = (active: boolean) =>
  active
    ? 'border-ink-900 bg-ink-900 text-surface'
    : 'border-ink-300 text-ink-600 hover:border-ink-900 hover:text-ink-900'

/*
 * Hover preview (desktop, fine pointer only): the hovered project's cover
 * follows the cursor, eased toward it each frame so it trails slightly.
 */
const hovered = ref<Project | null>(null)
const previewEnabled = ref(false)
const preview = useTemplateRef<HTMLElement>('preview')
const target = { x: 0, y: 0 }
const current = { x: 0, y: 0 }
let frame = 0

const tick = () => {
  current.x += (target.x - current.x) * 0.18
  current.y += (target.y - current.y) * 0.18
  if (preview.value) {
    // Sit to the right of the pointer, but never past the viewport edges.
    const { offsetWidth: w, offsetHeight: h } = preview.value
    const x = Math.min(current.x + 28, window.innerWidth - w - 16)
    const y = Math.min(Math.max(current.y - h / 2, 16), window.innerHeight - h - 16)
    preview.value.style.transform = `translate3d(${x}px, ${y}px, 0)`
  }
  frame = requestAnimationFrame(tick)
}

const onPointerMove = (event: PointerEvent) => {
  target.x = event.clientX
  target.y = event.clientY
}

const enter = (project: Project, event: PointerEvent) => {
  if (!previewEnabled.value) return
  if (!hovered.value) {
    // Start where the pointer is, rather than sliding in from the corner.
    current.x = target.x = event.clientX
    current.y = target.y = event.clientY
  }
  hovered.value = project
  if (!frame) frame = requestAnimationFrame(tick)
}

const leave = () => {
  hovered.value = null
  cancelAnimationFrame(frame)
  frame = 0
}

onMounted(() => {
  previewEnabled.value = window.matchMedia(
    '(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)',
  ).matches
})
onBeforeUnmount(() => cancelAnimationFrame(frame))
</script>

<template>
  <section id="projects" class="section" aria-labelledby="projects-title">
    <div class="section-inner">
      <SectionHeader
        id="projects-title"
        index="02"
        :eyebrow="t('projects.eyebrow')"
        :title="t('projects.title')"
        :description="t('projects.description')"
      />

      <div v-reveal class="mb-6 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <ul class="flex flex-wrap gap-2" :aria-label="t('projects.filterLabel')">
          <li>
            <button
              type="button"
              class="rounded-full border px-3 py-1 text-sm transition-colors duration-200"
              :class="chipClass(!activeTech)"
              :aria-pressed="!activeTech"
              @click="clear"
            >
              {{ t('projects.all') }} <sup class="font-mono text-[10px]">{{ projects.length }}</sup>
            </button>
          </li>
          <li v-for="tech in chips" :key="tech">
            <button
              type="button"
              class="rounded-full border px-3 py-1 text-sm transition-colors duration-200"
              :class="chipClass(activeTech === tech)"
              :aria-pressed="activeTech === tech"
              @click="toggle(tech)"
            >
              {{ tech }} <sup class="font-mono text-[10px]">{{ projectsUsing(tech).length }}</sup>
            </button>
          </li>
        </ul>

        <p class="meta min-h-5" aria-live="polite">
          <template v-if="activeTech">
            {{ t('projects.showing', { count: visible.length, total: projects.length, tech: activeTech }) }}
            ·
            <button type="button" class="underline underline-offset-4 hover:text-ink-900" @click="clear">
              {{ t('projects.clear') }}
            </button>
          </template>
        </p>
      </div>

      <!-- The index. -->
      <TransitionGroup
        tag="ol"
        class="border-t border-ink-900"
        move-class="transition-transform duration-500 ease-out"
        enter-active-class="transition duration-300 ease-out"
        enter-from-class="opacity-0"
        leave-active-class="transition duration-150 ease-in"
        leave-to-class="opacity-0"
        @pointermove="onPointerMove"
        @pointerleave="leave"
      >
        <li v-for="(project, index) in visible" :key="project.id" class="border-b border-ink-200">
          <NuxtLink
            :to="`/projects/${project.id}`"
            class="group grid gap-4 py-6 md:grid-cols-[48px_minmax(0,1.15fr)_minmax(0,1fr)_150px] md:items-baseline md:gap-8 md:py-8"
            @pointerenter="enter(project, $event)"
            @click="pick(project.id, 'list')"
          >
            <ProjectCover
              :cover="project.cover"
              :alt="`${project.project} — ${project.company}`"
              class="aspect-[16/9] rounded-sm md:hidden"
            />

            <span class="meta hidden md:block">{{ String(index + 1).padStart(2, '0') }}</span>

            <h3
              :style="morph(project.id, 'list')"
              class="w-fit text-2xl font-medium transition-[color,translate] duration-300 ease-[var(--ease-out-expo)] group-hover:text-brand-600 md:text-3xl md:group-hover:translate-x-2"
            >
              {{ project.project }}
            </h3>

            <div class="space-y-3">
              <p class="text-ink-600">{{ project.caseStudy.tagline }}</p>
              <TagList :items="project.stack" :highlight="activeTech" label="Technologies used" />
            </div>

            <p class="meta flex items-center justify-between gap-3 md:flex-col md:items-end md:gap-2 md:text-right">
              <span>{{ project.company }}</span>
              <span class="tabular-nums">{{ project.period }}</span>
            </p>
          </NuxtLink>
        </li>
      </TransitionGroup>
    </div>

    <!-- Cursor-following preview; decorative, the row link carries the name. -->
    <ClientOnly>
      <div
        v-if="previewEnabled"
        ref="preview"
        class="pointer-events-none fixed top-0 left-0 z-30 w-80 transition-[opacity,scale] duration-300 ease-[var(--ease-out-expo)]"
        :class="hovered ? 'scale-100 opacity-100' : 'scale-90 opacity-0'"
        aria-hidden="true"
      >
        <div class="relative aspect-[16/10] overflow-hidden rounded-sm shadow-2xl">
          <!-- Each cover sits in its own absolute layer: ProjectCover sets
               `relative` itself, which would beat an `absolute` passed in. -->
          <div
            v-for="project in projects"
            :key="project.id"
            class="absolute inset-0 transition-opacity duration-300"
            :class="hovered?.id === project.id ? 'opacity-100' : 'opacity-0'"
          >
            <ProjectCover :cover="project.cover" alt="" class="h-full w-full" />
          </div>
        </div>
      </div>
    </ClientOnly>
  </section>
</template>
