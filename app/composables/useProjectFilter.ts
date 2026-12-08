/**
 * The technology the project grid is filtered by. Shared so the Skills section
 * can set it ("show projects using NestJS") and scroll the grid into view.
 */
export function useProjectFilter() {
  const tech = useState<string | null>('project-filter', () => null)

  const showProjectsUsing = async (name: string) => {
    tech.value = name
    await nextTick()
    document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })
  }

  return { tech, showProjectsUsing, clear: () => (tech.value = null) }
}
