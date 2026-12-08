<script setup lang="ts">
import { email } from '~/data/contact'

const { t } = useLocale()
const { show: showToast } = useToast()
const cvUrl = useRuntimeConfig().public.cvUrl

const copyEmail = async () => {
  try {
    await navigator.clipboard.writeText(email)
    showToast(t('toast.emailCopied'))
  } catch {
    window.location.href = `mailto:${email}`
  }
}
</script>

<template>
  <section id="contact" class="section" aria-labelledby="contact-title">
    <div class="section-inner">
      <SectionHeader
        id="contact-title"
        index="07"
        :eyebrow="t('contact.eyebrow')"
        :title="t('contact.title')"
        :description="t('contact.description')"
      />

      <!-- The email, big: the fastest route in. -->
      <div v-reveal class="mb-16 flex flex-wrap items-center gap-x-4 gap-y-3 md:ml-[calc(180px+3rem)]">
        <a
          :href="`mailto:${email}`"
          class="text-[clamp(1.3rem,6.4vw,3.5rem)] md:text-[clamp(2rem,4.2vw,3.5rem)] leading-none font-medium tracking-tight text-ink-900 underline decoration-ink-300 decoration-2 underline-offset-[0.18em] transition-colors duration-200 hover:text-brand-600 hover:decoration-brand-600"
        >
          {{ email }}
        </a>
        <button
          type="button"
          class="inline-flex size-10 items-center justify-center rounded-full border border-ink-300 text-ink-600 transition-colors duration-200 hover:border-ink-900 hover:text-ink-900"
          @click="copyEmail"
        >
          <span class="sr-only">{{ t('contact.copy') }}</span>
          <Icon name="lucide:copy" class="size-4" aria-hidden="true" />
        </button>
        <a
          v-if="cvUrl"
          :href="cvUrl"
          download="Chim-Vine-CV.pdf"
          class="inline-flex h-10 items-center gap-2 rounded-full border border-ink-300 px-4 text-sm text-ink-700 transition-colors duration-200 hover:border-ink-900 hover:text-ink-900"
        >
          <Icon name="lucide:file-down" class="size-4" aria-hidden="true" />
          {{ t('cv.download') }}
        </a>
      </div>

      <div class="grid gap-14 border-t border-ink-900 pt-10 md:grid-cols-[180px_minmax(0,1fr)] md:gap-12">
        <p class="meta">{{ t('contact.direct') }}</p>

        <div class="grid gap-14 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1fr)] lg:gap-16">
          <div v-reveal>
            <h3 class="sr-only">{{ t('contact.details') }}</h3>
            <ContactChannels />
          </div>
          <div v-reveal="100">
            <ContactForm />
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
