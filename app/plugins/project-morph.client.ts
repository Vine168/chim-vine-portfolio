/**
 * After each navigation, clear where the last click came from (see
 * composables/useProjectMorph.ts), and remember which case study is showing
 * so that going back morphs its heading into the matching list row.
 */
export default defineNuxtPlugin(() => {
  const state = useState<{ id: string | null; source: string | null }>('project-morph', () => ({
    id: null,
    source: null,
  }))

  useRouter().afterEach((to) => {
    const slug = to.path.match(/^\/projects\/([^/]+)/)?.[1]
    state.value = { id: slug ?? state.value.id, source: null }
  })
})
