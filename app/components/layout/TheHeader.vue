<script setup lang="ts">
import { navigation, profile } from '~/data/profile'

const { t, locale, toggleLocale } = useLocale()
const { theme, toggleTheme } = useTheme()
const { open: openPalette, modKey } = useCommandPalette()

const isMenuOpen = ref(false)
const isScrolled = ref(false)
const { activeId } = useActiveSection(navigation.map((item) => item.id))
const { lock, unlock } = useScrollLock()

// Section links only highlight on the home page; elsewhere they lead back to it.
const route = useRoute()
const isActive = (id: string) => route.path === '/' && activeId.value === id

const closeMenu = () => {
  isMenuOpen.value = false
}

watch(isMenuOpen, (open) => (open ? lock() : unlock()))
watch(() => route.fullPath, closeMenu)

// Close the mobile menu on Escape, wherever focus happens to be.
const onKeydown = (event: KeyboardEvent) => {
  if (event.key === 'Escape') closeMenu()
}

const onScroll = () => {
  isScrolled.value = window.scrollY > 8
}

onMounted(() => {
  document.addEventListener('keydown', onKeydown)
  window.addEventListener('scroll', onScroll, { passive: true })
  onScroll()
})
onBeforeUnmount(() => {
  document.removeEventListener('keydown', onKeydown)
  window.removeEventListener('scroll', onScroll)
})

const control =
  'inline-flex h-10 min-w-10 items-center justify-center rounded-full px-2.5 text-ink-600 transition-colors duration-200 hover:text-ink-900 sm:h-8 sm:min-w-0'
</script>

<template>
  <header
    class="fixed inset-x-0 top-0 z-40 border-b transition-colors duration-300 [view-transition-name:site-header]"
    :class="
      isScrolled || isMenuOpen
        ? 'border-ink-200 bg-surface/85 backdrop-blur-md'
        : 'border-transparent bg-transparent'
    "
  >
    <div class="mx-auto flex h-16 max-w-6xl items-center justify-between gap-6 px-6 sm:px-8">
      <NuxtLink
        to="/"
        class="-my-2 py-2 text-[15px] font-semibold tracking-tight text-ink-900"
        @click="closeMenu"
      >
        {{ profile.name }}
      </NuxtLink>

      <nav class="hidden lg:block" aria-label="Sections">
        <ul class="flex items-center gap-7">
          <li v-for="item in navigation" :key="item.id">
            <NuxtLink
              :to="`/#${item.id}`"
              class="text-sm transition-colors duration-200"
              :class="isActive(item.id) ? 'text-ink-900' : 'text-ink-500 hover:text-ink-900'"
              :aria-current="isActive(item.id) ? 'true' : undefined"
            >
              {{ t(item.labelKey) }}
            </NuxtLink>
          </li>
        </ul>
      </nav>

      <div class="-mr-2.5 flex items-center">
        <button type="button" :class="[control, 'gap-1.5']" @click="openPalette">
          <span class="sr-only">{{ t('nav.search') }}</span>
          <Icon name="lucide:search" class="size-4 sm:hidden" aria-hidden="true" />
          <span class="hidden gap-0.5 sm:flex" aria-hidden="true">
            <kbd class="kbd">{{ modKey }}</kbd><kbd class="kbd">K</kbd>
          </span>
        </button>

        <button
          type="button"
          :class="[control, 'text-xs font-medium']"
          :aria-label="t('nav.language')"
          @click="toggleLocale"
        >
          {{ locale === 'en' ? 'ខ្មែរ' : 'EN' }}
        </button>

        <button type="button" :class="control" @click="toggleTheme">
          <span class="sr-only">
            {{ theme === 'dark' ? t('nav.themeToLight') : t('nav.themeToDark') }}
          </span>
          <!-- Both icons render; the .dark class picks one, so the right icon
               shows before hydration and never depends on a runtime swap. -->
          <Icon name="lucide:moon" class="size-4 dark:hidden" aria-hidden="true" />
          <Icon name="lucide:sun" class="hidden size-4 dark:block" aria-hidden="true" />
        </button>

        <button
          type="button"
          :class="[control, 'lg:hidden']"
          :aria-expanded="isMenuOpen"
          aria-controls="mobile-nav"
          @click="isMenuOpen = !isMenuOpen"
        >
          <span class="sr-only">{{ isMenuOpen ? t('nav.closeMenu') : t('nav.openMenu') }}</span>
          <!-- Separate icons (not one with a swapped name): a hydrated <Icon>
               does not redraw when its name changes at runtime. -->
          <Icon v-if="isMenuOpen" name="lucide:x" class="size-5" aria-hidden="true" />
          <Icon v-else name="lucide:menu" class="size-5" aria-hidden="true" />
        </button>
      </div>
    </div>

    <nav
      v-show="isMenuOpen"
      id="mobile-nav"
      class="h-[calc(100dvh-4rem)] bg-surface lg:hidden"
      aria-label="Sections"
    >
      <ol class="px-6 pt-6 sm:px-8">
        <li v-for="(item, index) in navigation" :key="item.id" class="border-b border-ink-200">
          <NuxtLink
            :to="`/#${item.id}`"
            class="flex items-baseline gap-4 py-4 text-3xl font-medium tracking-tight text-ink-900"
            :aria-current="isActive(item.id) ? 'true' : undefined"
            @click="closeMenu"
          >
            <span class="meta">{{ String(index + 1).padStart(2, '0') }}</span>
            {{ t(item.labelKey) }}
          </NuxtLink>
        </li>
      </ol>
    </nav>
  </header>
</template>
