<script setup lang="ts">
import { findProject, projects } from '~/data/projects'
import { profile } from '~/data/profile'

const route = useRoute()
const { t, locale } = useLocale()
const { pick, morph } = useProjectMorph()

const slug = computed(() => String(route.params.slug))
const project = computed(() => findProject(slug.value))

if (!project.value) {
  throw createError({ statusCode: 404, statusMessage: 'Project not found', fatal: true })
}

const index = computed(() => projects.findIndex((item) => item.id === slug.value))
const next = computed(() => projects[(index.value + 1) % projects.length]!)

const siteUrl = useRuntimeConfig().public.siteUrl

useSeoMeta({
  title: () => `${project.value!.project} — Case study · ${profile.name}`,
  description: () => `${project.value!.caseStudy.tagline} ${project.value!.summary}`,
  ogTitle: () => `${project.value!.project} — ${profile.name}`,
  ogDescription: () => project.value!.caseStudy.tagline,
  ogType: 'article',
  ogUrl: () => `${siteUrl}/projects/${slug.value}`,
  // Link-preview card, generated at build time by scripts/og-images.mjs.
  ogImage: () => `${siteUrl}/og/${slug.value}.png`,
  ogImageWidth: 1200,
  ogImageHeight: 630,
  ogImageAlt: () => `${project.value!.project} — case study by ${profile.name}`,
  twitterImage: () => `${siteUrl}/og/${slug.value}.png`,
  twitterCard: 'summary_large_image',
})

useHead({
  link: [{ rel: 'canonical', href: () => `${siteUrl}/projects/${slug.value}` }],
})

const facts = computed(() => [
  { label: t('case.role'), value: project.value!.role },
  { label: t('case.company'), value: project.value!.company },
  { label: t('case.period'), value: project.value!.period },
])

// Shared layout for the labelled rows below the cover.
const row = 'grid gap-4 border-t border-ink-200 py-10 md:grid-cols-[180px_minmax(0,1fr)] md:gap-12 md:py-14'
</script>

<template>
  <article v-if="project" :key="project.id" class="px-6 sm:px-8">
    <div class="mx-auto max-w-6xl pt-28 md:pt-36">
      <NuxtLink
        to="/#projects"
        class="meta group inline-flex items-center gap-1.5 transition-colors duration-200 hover:text-ink-900"
      >
        <Icon
          name="lucide:arrow-left"
          class="size-3.5 transition-transform duration-200 group-hover:-translate-x-0.5"
          aria-hidden="true"
        />
        {{ t('case.back') }}
      </NuxtLink>

      <header class="mt-10 md:mt-14">
        <p v-reveal class="meta">
          <span class="text-ink-900">{{ String(index + 1).padStart(2, '0') }}</span>
          — {{ t('projects.caseStudy') }}
        </p>
        <!-- No v-reveal: the title arrives by morphing from the clicked link. -->
        <h1
          :style="morph(project.id, 'case')"
          class="mt-4 w-fit max-w-4xl text-5xl leading-[1.02] font-medium md:text-7xl"
        >
          {{ project.project }}
        </h1>
        <p v-reveal="120" class="mt-6 max-w-2xl text-xl leading-snug text-ink-500 md:text-2xl">
          {{ project.caseStudy.tagline }}
        </p>

        <dl
          v-reveal="180"
          class="mt-12 grid grid-cols-2 gap-x-8 gap-y-6 border-t border-ink-900 pt-5 md:grid-cols-4"
        >
          <div v-for="fact in facts" :key="fact.label">
            <dt class="meta">{{ fact.label }}</dt>
            <dd class="mt-1.5 text-sm text-ink-900">{{ fact.value }}</dd>
          </div>
          <div class="col-span-2 md:col-span-1">
            <dt class="meta">{{ t('case.stack') }}</dt>
            <dd class="mt-1.5"><TagList :items="project.stack" label="Technologies used" /></dd>
          </div>
        </dl>
      </header>

      <ProjectCover
        v-reveal="120"
        :cover="project.cover"
        :alt="`${project.project} — ${project.company}`"
        eager
        class="mt-14 aspect-[16/10] rounded-sm md:aspect-[21/9]"
      />

      <p
        v-if="locale === 'km'"
        class="meta mt-10 border-l-2 border-brand-600 pl-4"
      >
        {{ t('case.englishOnly') }}
      </p>

      <div class="mt-10 md:mt-16">
        <section v-reveal :class="row" aria-labelledby="case-overview">
          <h2 id="case-overview" class="meta text-ink-900">{{ t('case.overview') }}</h2>
          <p class="max-w-3xl text-xl leading-relaxed text-ink-900 md:text-2xl md:leading-snug">
            {{ project.caseStudy.context }}
          </p>
        </section>

        <section v-reveal :class="row" aria-labelledby="case-built">
          <h2 id="case-built" class="meta text-ink-900">{{ t('case.built') }}</h2>
          <ol class="max-w-3xl divide-y divide-ink-200">
            <li
              v-for="(highlight, i) in project.highlights"
              :key="highlight"
              class="grid grid-cols-[2.5rem_minmax(0,1fr)] py-3 first:pt-0"
            >
              <span class="meta pt-1">{{ String(i + 1).padStart(2, '0') }}</span>
              <span class="leading-relaxed text-ink-700 md:text-lg">{{ highlight }}</span>
            </li>
          </ol>
        </section>

        <section v-reveal :class="row" aria-labelledby="case-architecture">
          <div>
            <h2 id="case-architecture" class="meta text-ink-900">{{ t('case.architecture') }}</h2>
            <p class="mt-2 text-sm leading-relaxed text-ink-500">{{ t('case.architectureNote') }}</p>
          </div>
          <ArchitectureDiagram :layers="project.caseStudy.architecture" />
        </section>

        <section
          v-if="project.caseStudy.screenshots?.length"
          v-reveal
          :class="row"
          aria-labelledby="case-shots"
        >
          <h2 id="case-shots" class="meta text-ink-900">{{ t('case.screenshots') }}</h2>
          <div class="grid gap-6 sm:grid-cols-2">
            <figure v-for="shot in project.caseStudy.screenshots" :key="shot.src">
              <NuxtImg
                :src="shot.src"
                :alt="shot.alt"
                width="800"
                height="500"
                sizes="100vw sm:50vw lg:480px"
                format="webp"
                loading="lazy"
                class="w-full rounded-sm border border-ink-200 object-cover"
              />
              <figcaption v-if="shot.caption" class="meta mt-2">{{ shot.caption }}</figcaption>
            </figure>
          </div>
        </section>

        <section
          v-if="project.caseStudy.links?.length"
          v-reveal
          :class="row"
          aria-labelledby="case-links"
        >
          <h2 id="case-links" class="meta text-ink-900">{{ t('case.links') }}</h2>
          <ul class="flex flex-wrap gap-x-8 gap-y-2">
            <li v-for="link in project.caseStudy.links" :key="link.href">
              <a :href="link.href" target="_blank" rel="noopener noreferrer" class="link">
                {{ link.label }}
              </a>
            </li>
          </ul>
        </section>
      </div>

      <!-- Next project: a big, single invitation to keep going. -->
      <NuxtLink
        :to="`/projects/${next.id}`"
        class="group mt-6 block border-t border-ink-900 py-10 md:py-16"
        @click="pick(next.id, 'next')"
      >
        <span class="meta">{{ t('case.next') }}</span>
        <span class="mt-4 flex items-center justify-between gap-6">
          <span
            :style="morph(next.id, 'next')"
            class="text-4xl leading-[1.05] font-medium tracking-tight text-ink-900 transition-colors duration-300 group-hover:text-brand-600 md:text-7xl"
          >
            {{ next.project }}
          </span>
          <Icon
            name="lucide:arrow-right"
            class="size-8 shrink-0 text-ink-400 transition-all duration-300 group-hover:translate-x-2 group-hover:text-brand-600 md:size-12"
            aria-hidden="true"
          />
        </span>
      </NuxtLink>

      <p class="border-t border-ink-200 py-10 text-ink-600 md:py-14">
        {{ t('case.ctaTitle') }}
        <NuxtLink to="/#contact" class="link ml-1">{{ t('hero.ctaContact') }} →</NuxtLink>
      </p>
    </div>
  </article>
</template>
