<script setup lang="ts">
import type { MessageKey } from '~/i18n/en'
import { navigation } from '~/data/profile'
import { projects } from '~/data/projects'
import { email, socialChannels } from '~/data/contact'

interface Command {
  id: string
  group: 'navigate' | 'projects' | 'actions' | 'links'
  label: string
  /** Secondary text, also searched. */
  detail?: string
  icon: string
  run: () => void
}

const { isOpen, close, toggle, modKey } = useCommandPalette()
const { t, locale, toggleLocale } = useLocale()
const { theme, toggleTheme } = useTheme()
const { show: showToast } = useToast()
const { lock, unlock } = useScrollLock()
const route = useRoute()
const cvUrl = useRuntimeConfig().public.cvUrl

const query = ref('')
const activeIndex = ref(0)
const input = useTemplateRef<HTMLInputElement>('input')
const list = useTemplateRef<HTMLElement>('list')
let previouslyFocused: HTMLElement | null = null

const goToSection = (id: string) => navigateTo({ path: '/', hash: `#${id}` })

const commands = computed<Command[]>(() => [
  {
    id: 'home',
    group: 'navigate',
    label: t('palette.home'),
    icon: 'lucide:house',
    run: () => {
      if (route.path === '/') window.scrollTo({ top: 0, behavior: 'smooth' })
      else navigateTo('/')
    },
  },
  ...navigation.map<Command>((item) => ({
    id: `section-${item.id}`,
    group: 'navigate',
    label: t(item.labelKey),
    icon: 'lucide:hash',
    run: () => goToSection(item.id),
  })),
  ...projects.map<Command>((project) => ({
    id: `project-${project.id}`,
    group: 'projects',
    label: project.project,
    detail: `${project.company} · ${project.stack.join(', ')}`,
    icon: 'lucide:folder-git-2',
    run: () => navigateTo(`/projects/${project.id}`),
  })),
  {
    id: 'theme',
    group: 'actions',
    label: t('palette.toggleTheme'),
    icon: theme.value === 'dark' ? 'lucide:sun' : 'lucide:moon',
    run: toggleTheme,
  },
  {
    id: 'language',
    group: 'actions',
    label: t('palette.switchLanguage'),
    detail: locale.value === 'en' ? 'Khmer' : 'English',
    icon: 'lucide:languages',
    run: toggleLocale,
  },
  {
    id: 'copy-email',
    group: 'actions',
    label: t('palette.copyEmail'),
    detail: email,
    icon: 'lucide:copy',
    run: async () => {
      try {
        await navigator.clipboard.writeText(email)
        showToast(t('toast.emailCopied'))
      } catch {
        window.location.href = `mailto:${email}`
      }
    },
  },
  ...(cvUrl
    ? [
        {
          id: 'cv',
          group: 'actions',
          label: t('cv.download'),
          detail: 'PDF',
          icon: 'lucide:file-down',
          run: () => {
            const link = document.createElement('a')
            link.href = cvUrl
            link.download = 'Chim-Vine-CV.pdf'
            link.click()
          },
        } satisfies Command,
      ]
    : []),
  ...socialChannels.map<Command>((channel) => ({
    id: `link-${channel.label}`,
    group: 'links',
    label: channel.label,
    detail: channel.value,
    icon: channel.icon,
    run: () => window.open(channel.href, '_blank', 'noopener,noreferrer'),
  })),
])

const groupLabels: Record<Command['group'], MessageKey> = {
  navigate: 'palette.navigate',
  projects: 'palette.projects',
  actions: 'palette.actions',
  links: 'palette.links',
}

const results = computed(() => {
  const terms = query.value.toLowerCase().trim().split(/\s+/).filter(Boolean)
  if (!terms.length) return commands.value
  return commands.value.filter((command) => {
    const haystack = `${command.label} ${command.detail ?? ''} ${command.group}`.toLowerCase()
    return terms.every((term) => haystack.includes(term))
  })
})

/** Results bucketed by group, keeping each command's index in the flat list. */
const grouped = computed(() => {
  const groups: { group: Command['group']; items: { command: Command; index: number }[] }[] = []
  results.value.forEach((command, index) => {
    let bucket = groups.find((entry) => entry.group === command.group)
    if (!bucket) {
      bucket = { group: command.group, items: [] }
      groups.push(bucket)
    }
    bucket.items.push({ command, index })
  })
  return groups
})

watch(query, () => (activeIndex.value = 0))

const optionId = (index: number) => `command-option-${index}`

const scrollActiveIntoView = () =>
  nextTick(() =>
    list.value
      ?.querySelector(`#${optionId(activeIndex.value)}`)
      ?.scrollIntoView({ block: 'nearest' }),
  )

const run = (command: Command | undefined) => {
  if (!command) return
  close()
  command.run()
}

const onInputKeydown = (event: KeyboardEvent) => {
  const count = results.value.length
  if (event.key === 'ArrowDown' && count) {
    event.preventDefault()
    activeIndex.value = (activeIndex.value + 1) % count
    scrollActiveIntoView()
  } else if (event.key === 'ArrowUp' && count) {
    event.preventDefault()
    activeIndex.value = (activeIndex.value - 1 + count) % count
    scrollActiveIntoView()
  } else if (event.key === 'Enter') {
    event.preventDefault()
    run(results.value[activeIndex.value])
  } else if (event.key === 'Escape') {
    event.preventDefault()
    close()
  } else if (event.key === 'Tab') {
    // The input is the only focus stop; keep focus inside the dialog.
    event.preventDefault()
  }
}

/** ⌘K / Ctrl+K anywhere; "/" when not already typing somewhere. */
const onGlobalKeydown = (event: KeyboardEvent) => {
  if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
    event.preventDefault()
    toggle()
    return
  }
  const target = event.target as HTMLElement | null
  const typing =
    target?.isContentEditable || ['INPUT', 'TEXTAREA', 'SELECT'].includes(target?.tagName ?? '')
  if (event.key === '/' && !typing && !isOpen.value) {
    event.preventDefault()
    isOpen.value = true
  }
}

watch(isOpen, async (open) => {
  if (open) {
    previouslyFocused = document.activeElement as HTMLElement | null
    query.value = ''
    activeIndex.value = 0
    lock()
    await nextTick()
    input.value?.focus()
  } else {
    unlock()
    previouslyFocused?.focus?.()
    previouslyFocused = null
  }
})

onMounted(() => {
  document.addEventListener('keydown', onGlobalKeydown)
  if (!/Mac|iPhone|iPad/i.test(navigator.userAgent)) modKey.value = 'Ctrl'
})
onBeforeUnmount(() => document.removeEventListener('keydown', onGlobalKeydown))
</script>

<template>
  <Teleport to="body">
    <Transition
      enter-active-class="transition duration-200 ease-out"
      enter-from-class="opacity-0"
      leave-active-class="transition duration-150 ease-in"
      leave-to-class="opacity-0"
    >
      <div
        v-if="isOpen"
        class="fixed inset-0 z-50 flex items-start justify-center bg-ink-900/40 px-4 pt-[12vh] backdrop-blur-sm dark:bg-black/60"
      >
        <button
          type="button"
          class="absolute inset-0 h-full w-full cursor-default"
          aria-hidden="true"
          tabindex="-1"
          @click="close"
        />

        <div
          role="dialog"
          aria-modal="true"
          :aria-label="t('palette.label')"
          class="relative flex max-h-[70vh] w-full max-w-xl flex-col overflow-hidden rounded-lg border border-ink-200 bg-surface shadow-2xl"
        >
          <div class="flex items-center gap-3 border-b border-ink-200 px-4">
            <Icon name="lucide:search" class="size-5 shrink-0 text-ink-400" aria-hidden="true" />
            <input
              ref="input"
              v-model="query"
              type="text"
              role="combobox"
              aria-autocomplete="list"
              :aria-expanded="true"
              aria-controls="command-list"
              :aria-activedescendant="results.length ? optionId(activeIndex) : undefined"
              :placeholder="t('palette.placeholder')"
              class="h-14 w-full bg-transparent text-base text-ink-900 placeholder:text-ink-400 focus:outline-none"
              autocomplete="off"
              spellcheck="false"
              @keydown="onInputKeydown"
            />
            <kbd class="kbd shrink-0">esc</kbd>
          </div>

          <div id="command-list" ref="list" role="listbox" class="overflow-y-auto p-2">
            <p v-if="!results.length" class="px-3 py-10 text-center text-sm text-ink-500">
              {{ t('palette.empty', { query }) }}
            </p>

            <div v-for="bucket in grouped" :key="bucket.group" role="group" class="mb-1">
              <p
                class="meta px-3 pt-2 pb-1"
                aria-hidden="true"
              >
                {{ t(groupLabels[bucket.group]) }}
              </p>
              <div
                v-for="{ command, index } in bucket.items"
                :id="optionId(index)"
                :key="command.id"
                role="option"
                :aria-selected="index === activeIndex"
                class="flex cursor-pointer items-center gap-3 rounded-md px-3 py-2.5 text-sm transition-colors duration-100"
                :class="index === activeIndex ? 'bg-ink-100 text-ink-900' : 'text-ink-700'"
                @click="run(command)"
                @mousemove="activeIndex = index"
              >
                <Icon
                  :name="command.icon"
                  class="size-4 shrink-0"
                  :class="index === activeIndex ? 'text-brand-600' : 'text-ink-400'"
                  aria-hidden="true"
                />
                <span class="min-w-0 flex-1">
                  <span class="block truncate font-medium">{{ command.label }}</span>
                  <span v-if="command.detail" class="block truncate text-xs text-ink-500">
                    {{ command.detail }}
                  </span>
                </span>
                <Icon
                  v-if="index === activeIndex"
                  name="lucide:corner-down-left"
                  class="size-4 shrink-0 text-ink-500"
                  aria-hidden="true"
                />
              </div>
            </div>
          </div>

          <div
            class="hidden items-center gap-4 border-t border-ink-200 bg-ink-50 px-4 py-2.5 text-xs text-ink-500 sm:flex"
            aria-hidden="true"
          >
            <span class="flex items-center gap-1.5">
              <kbd class="kbd">↑</kbd><kbd class="kbd">↓</kbd> {{ t('palette.hintNavigate') }}
            </span>
            <span class="flex items-center gap-1.5">
              <kbd class="kbd">↵</kbd> {{ t('palette.hintSelect') }}
            </span>
            <span class="flex items-center gap-1.5">
              <kbd class="kbd">esc</kbd> {{ t('palette.hintClose') }}
            </span>
          </div>
        </div>
      </div>
    </Transition>
  </Teleport>
</template>
