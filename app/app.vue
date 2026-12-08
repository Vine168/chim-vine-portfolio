<script setup lang="ts">
const { locale } = useLocale()

// Kept in sync with the language switch, so screen readers and the browser
// pick the right voice, hyphenation and Khmer font.
useHead({ htmlAttrs: { lang: locale } })
</script>

<template>
  <NuxtLayout>
    <NuxtPage />
  </NuxtLayout>
</template>
