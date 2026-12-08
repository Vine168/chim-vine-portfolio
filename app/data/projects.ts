import type { Project } from '../types'
import { experienceGroups } from './experience'

/**
 * Projects are the experience items that have a case study — so a project is
 * written once, in experience.ts, and shows up in both places.
 * Featured projects come first; the rest keep timeline order.
 */
const all: Project[] = experienceGroups.flatMap((group) =>
  group.items.flatMap((item) =>
    item.caseStudy ? [{ ...item, company: group.company, caseStudy: item.caseStudy }] : [],
  ),
)

export const projects: Project[] = [
  ...all.filter((project) => project.caseStudy.featured),
  ...all.filter((project) => !project.caseStudy.featured),
]

export const findProject = (id: string) => projects.find((project) => project.id === id)

/** Technologies used across projects, most used first: the filter chips. */
export const projectTechnologies: string[] = (() => {
  const counts = new Map<string, number>()
  for (const project of projects) {
    for (const tech of project.stack) counts.set(tech, (counts.get(tech) ?? 0) + 1)
  }
  return [...counts.entries()]
    .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))
    .map(([tech]) => tech)
})()

export const projectsUsing = (tech: string) =>
  projects.filter((project) => project.stack.includes(tech))
