/**
 * Shared-element page transition for project titles: the clicked title glides
 * into the case-study heading (and back again).
 *
 * The browser cancels a view transition outright if two elements share a
 * `view-transition-name`, and a project title can appear in several places on
 * the home page (hero, project list, experience). So only one element is
 * named at a time: the title that was clicked, and on arrival the case-study
 * heading. See plugins/project-morph.client.ts for the reset after navigation.
 */
export type MorphSource = 'hero' | 'list' | 'experience' | 'next'

interface MorphState {
  /** Project last clicked, or the case study last shown. */
  id: string | null
  /** Where that click came from; null once the navigation has landed. */
  source: MorphSource | null
}

const NAME = 'project-title'

export function useProjectMorph() {
  const state = useState<MorphState>('project-morph', () => ({ id: null, source: null }))

  /** Remember the clicked title so it, and only it, is named before the snapshot. */
  const pick = (id: string, source: MorphSource) => {
    state.value = { id, source }
  }

  /** Style binding for a project title shown in `source`. */
  const morph = (id: string, source: MorphSource | 'case') => {
    const { id: current, source: from } = state.value
    const named =
      source === 'case'
        ? // The case-study heading, except while its "next project" link is the one leaving.
          from !== 'next'
        : current === id &&
          // Landing back on the home page: morph into the project list row.
          (from === source || (from === null && source === 'list'))
    return named ? { viewTransitionName: NAME } : undefined
  }

  return { pick, morph }
}
