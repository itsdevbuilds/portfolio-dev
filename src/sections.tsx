import type { ComponentType } from 'react'
import { projects } from './content'
import * as T from './tiles'
import * as D from './details'

export type Section = {
  /** URL hash and CSS grid-area name. */
  id: string
  /** Dialog heading and tile link name. */
  title: string
  tone?: 'navy' | 'accent'
  Tile: ComponentType
  Detail: ComponentType
}

const project = (id: string) => projects.find((p) => p.id === id)!

const projectSection = (id: string, featured = false): Section => {
  const p = project(id)
  return {
    id,
    title: p.name,
    Tile: () => <T.ProjectTile project={p} featured={featured} />,
    Detail: () => <D.ProjectDetail project={p} />,
  }
}

// Reading order. Visual placement lives in styles/base.css (.bento areas).
// Projects stay contiguous: App.tsx wraps them in one group, a single box on phones.
export const sections: Section[] = [
  { id: 'me', title: 'Dev Kumar', tone: 'navy', Tile: T.MeTile, Detail: D.MeDetail },
  { id: 'about', title: 'About', Tile: T.AboutTile, Detail: D.AboutDetail },
  { id: 'stats', title: 'Impact', tone: 'accent', Tile: T.StatsTile, Detail: D.StatsDetail },
  { id: 'experience', title: 'Experience', Tile: T.ExperienceTile, Detail: D.ExperienceDetail },
  projectSection('chessblunderai', true),
  projectSection('lifegrid'),
  projectSection('salvo'),
  projectSection('wordtyping'),
  projectSection('reactris'),
  { id: 'skills', title: 'Skills', Tile: T.SkillsTile, Detail: D.SkillsDetail },
  { id: 'education', title: 'Education', Tile: T.EducationTile, Detail: D.EducationDetail },
  { id: 'certifications', title: 'Certifications & Awards', Tile: T.CertificationsTile, Detail: D.CertificationsDetail },
]
