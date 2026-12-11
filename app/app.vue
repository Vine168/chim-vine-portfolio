<script setup lang="ts">
const { locale } = useLocale()

// Kept in sync with the language switch, so screen readers and the browser
// pick the right voice, hyphenation and Khmer font.
useHead({ htmlAttrs: { lang: locale } })

// The name Google and link previews show for the site; without it Google
// labels results with the host's name ("Vercel").
useSeoMeta({ ogSiteName: 'Chim Vine' })
</script>

<template>
  <NuxtLayout>
    <NuxtPage />
  </NuxtLayout>
</template>
