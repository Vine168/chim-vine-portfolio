<script setup lang="ts">
import { profile } from '~/data/profile'
import { projects } from '~/data/projects'

const { t, locale } = useLocale()
const { pick, morph } = useProjectMorph()
const { open: openPalette, modKey } = useCommandPalette()
const time = usePhnomPenhTime()
const cvUrl = useRuntimeConfig().public.cvUrl

// "or press {key} to explore", split around the key so it can render as <kbd>s.
const exploreHint = computed(() => t('hero.explore', { key: '\u0000' }).split('\u0000'))

// Featured first (see data/projects.ts); four is enough to invite a click.
const selected = projects.slice(0, 4)
</script>

<template>
  <section id="top" class="px-6 sm:px-8" aria-labelledby="hero-title">
    <div class="mx-auto flex min-h-[100svh] max-w-6xl flex-col justify-between pt-28 pb-8 md:pt-32">
      <div>
        <!-- One line of facts, set like a byline. -->
        <p v-reveal class="meta flex flex-wrap items-center gap-x-5 gap-y-2">
          <span class="text-ink-900">{{ profile.name }}</span>
          <span>{{ t('profile.role') }}</span>
          <span>{{ t('profile.location') }}</span>
          <span class="tabular-nums">{{ time || '--:--' }} ICT</span>
          <span class="inline-flex items-center gap-2 text-ink-900">
            <span class="size-1.5 rounded-full bg-brand-600" aria-hidden="true" />
            {{ t('profile.availability') }}
          </span>
        </p>

        <!-- No v-reveal: this is the page's largest paint, so it shows at once. -->
        <h1
          id="hero-title"
          class="mt-8 max-w-[18ch] font-medium md:mt-10"
          :class="
            locale === 'km'
              ? 'text-4xl leading-[1.45] md:text-6xl'
              : 'text-[2.75rem] leading-[1.02] sm:text-6xl md:text-7xl lg:text-[4.75rem]'
          "
        >
          {{ t('hero.titleLead') }}
          <span class="text-ink-400">{{ t('hero.titleRest') }}</span>
        </h1>

        <div
          v-reveal="160"
          class="mt-10 flex flex-col gap-8 md:flex-row md:items-end md:justify-between"
        >
          <p class="prose-body max-w-md">{{ t('hero.intro') }}</p>

          <div class="flex flex-wrap items-center gap-3">
            <BaseButton to="/#projects">
              {{ t('hero.ctaProjects') }}
              <Icon
                name="lucide:arrow-down"
                class="size-4 transition-transform duration-200 group-hover/button:translate-y-0.5"
                aria-hidden="true"
              />
            </BaseButton>
            <BaseButton to="/#contact" variant="secondary">{{ t('hero.ctaContact') }}</BaseButton>
            <a
              v-if="cvUrl"
              :href="cvUrl"
              download="Chim-Vine-CV.pdf"
              class="link ml-2 inline-flex items-center gap-1.5 text-sm"
            >
              <Icon name="lucide:file-down" class="size-4" aria-hidden="true" />
              {{ t('cv.download') }}
            </a>
          </div>
        </div>
      </div>

      <!-- Selected work: an index to jump straight into a case study. -->
      <div v-reveal="240" class="mt-14 border-t border-ink-200 pt-5">
        <div class="flex flex-col gap-4 md:flex-row md:items-baseline md:justify-between">
          <p class="meta">{{ t('hero.selected') }}</p>
          <button
            type="button"
            class="meta hidden items-center gap-1.5 transition-colors duration-200 hover:text-ink-900 md:inline-flex"
            @click="openPalette"
          >
            {{ exploreHint[0] }}
            <span class="flex gap-0.5"><kbd class="kbd">{{ modKey }}</kbd><kbd class="kbd">K</kbd></span>
            {{ exploreHint[1] }}
          </button>
        </div>
        <ul class="mt-4 grid gap-x-8 gap-y-3 sm:grid-cols-2 lg:grid-cols-4">
          <li v-for="project in selected" :key="project.id">
            <NuxtLink
              :to="`/projects/${project.id}`"
              class="group flex items-baseline justify-between gap-3 text-ink-900"
              @click="pick(project.id, 'hero')"
            >
              <span
                :style="morph(project.id, 'hero')"
                class="inline-block transition-colors duration-200 group-hover:text-brand-600"
              >
                {{ project.project }}
              </span>
              <Icon
                name="lucide:arrow-up-right"
                class="size-4 shrink-0 self-center text-ink-400 transition-all duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-brand-600"
                aria-hidden="true"
              />
            </NuxtLink>
          </li>
        </ul>
      </div>
    </div>
  </section>
</template>
