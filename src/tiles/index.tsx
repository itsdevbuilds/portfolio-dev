// Tile faces for the bento grid. Export names are the contract with sections.tsx.
// Faces are previews: every word comes from content.ts, the dialog carries the depth.
import type { Project } from '../content'
import { aboutLede, certifications, education, jobs, profile, skills, stats } from '../content'
import { ExtLink, Eyebrow, Icon, Tags } from '../components/ui'
import { motifs } from './motifs'
import '../styles/tiles.css'

const span = (start: string, end: string) => `${start} – ${end}`

export function MeTile() {
  return (
    <div className="face face--me">
      <div className="me-top">
        <img className="me-avatar" src={profile.photo} alt="" width={56} height={56} />
        <p className="me-status"><span className="dot" aria-hidden="true" />{profile.status}</p>
      </div>
      <div className="me-id">
        <h2 className="me-name">{profile.name}</h2>
        <p className="me-role">{profile.role}</p>
        <p className="me-place">{profile.location}</p>
      </div>
      <ul className="me-actions">
        <li><a href={`mailto:${profile.email}`}><Icon name="mail" />Email</a></li>
        <li><ExtLink href={profile.github}>GitHub</ExtLink></li>
        <li><ExtLink href={profile.linkedin}>LinkedIn</ExtLink></li>
        <li className="me-resume">
          <a href={profile.resume} download><Icon name="download" /><span className="sr-only">Download </span>Resume</a>
        </li>
      </ul>
    </div>
  )
}

export function AboutTile() {
  return (
    <div className="face face--about">
      <h2 className="eyebrow">About</h2>
      <p className="about-lede">{aboutLede}</p>
    </div>
  )
}

export function StatsTile() {
  return (
    <div className="face face--stats">
      <h2 className="eyebrow">Impact</h2>
      <ul className="stats">
        {stats.map((s) => (
          <li key={s.label}>
            <span className="stat-value">{s.value}</span> <span className="stat-label">{s.label}</span>
          </li>
        ))}
      </ul>
    </div>
  )
}

export function ExperienceTile() {
  return (
    <div className="face face--experience">
      <h2 className="eyebrow">Experience</h2>
      <ol className="timeline">
        {jobs.map((j) => (
          <li key={j.title} className={j.end === 'Present' ? 'is-current' : undefined}>
            <p className="tl-when">{span(j.start, j.end)}</p>
            <h3 className="tl-title">{j.title}</h3>
            <p className="tl-org">{j.org}</p>
          </li>
        ))}
      </ol>
    </div>
  )
}

export function ProjectTile({ project: p, featured }: { project: Project; featured?: boolean }) {
  const Motif = motifs[p.id]
  return (
    <div className={`face face--project${featured ? ' face--featured' : ''}`}>
      {Motif && <Motif />}
      {featured && <Eyebrow>Featured project</Eyebrow>}
      <h2 className="project-name">{p.name}</h2>
      <p className="project-summary">{p.blurb ?? p.summary}</p>
      {featured && <Tags items={p.tags} />}
      <p className="project-links">
        <ExtLink href={p.code}><Icon name="code" /><span className="sr-only">{p.name} source </span>Code</ExtLink>
        <ExtLink href={p.live}><Icon name="arrow" /><span className="sr-only">{p.name} </span>Live<span className="sr-only"> site</span></ExtLink>
      </p>
    </div>
  )
}

export function SkillsTile() {
  return (
    <div className="face face--skills">
      <h2 className="eyebrow">Skills</h2>
      <dl className="skill-groups">
        {skills.map((g) => (
          <div key={g.group}>
            <dt>{g.group}</dt>
            <dd>{g.items.join(', ')}</dd>
          </div>
        ))}
      </dl>
    </div>
  )
}

export function EducationTile() {
  return (
    <div className="face face--education">
      <h2 className="eyebrow">Education</h2>
      <p className="edu-degree">{education.degree}</p>
      <p className="edu-school">{education.school}</p>
      <p className="edu-meta">
        <span>{span(education.start, education.end)}</span>
        <span>GPA {education.gpa}</span>
      </p>
    </div>
  )
}

// "All India Rank 9198 in Computer Science" → label, number, remainder.
const [gate, ...otherCerts] = certifications
const [, rankLabel, rank, rankRest] = gate.detail.match(/^(.*?)\s*(\d+)\s*(.*)$/) ?? ['', '', '', gate.detail]

export function CertificationsTile() {
  return (
    <div className="face face--certs">
      <h2 className="eyebrow">Certifications</h2>
      <div className="cert-gate">
        {rank && <p className="cert-rank"><span className="cert-num">{rank}</span> <span>{rankLabel}</span></p>}
        <p className="cert-exam">{gate.title} {rankRest}</p>
      </div>
      <ul className="cert-rest">
        {/* Title only: the detail would not fit one line; the dialog carries it. */}
        {otherCerts.map((c) => <li key={c.title}>{c.title}</li>)}
      </ul>
    </div>
  )
}
