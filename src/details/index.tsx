// Detail views: the full-depth reading view behind each tile. Export names are
// the contract with sections.tsx. Every word comes from content.ts.
import type { ReactNode } from 'react'
import { about, certifications, education, jobs, profile, projects, skills, stats, type Project } from '../content'
import { ExtLink, Icon, Tags } from '../components/ui'
import { motifs } from '../tiles/motifs'
import '../styles/details.css'

const Label = ({ children }: { children: ReactNode }) => <h3 className="eyebrow dx-label">{children}</h3>

const Bullets = ({ items }: { items: string[] }) => (
  <ul className="dx-bullets">
    {items.map((b) => <li key={b}>{b}</li>)}
  </ul>
)

const Status = () => (
  <span className="dx-status"><span className="dx-dot" aria-hidden="true" />{profile.status}</span>
)

const host = (url: string) => url.replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, '')

export function MeDetail() {
  return (
    <div className="dx">
      <div className="dx-id">
        <img className="dx-avatar" src={profile.photo} alt="" width={88} height={88} />
        <div className="dx-id-text">
          <p className="dx-id-role">{profile.role}</p>
          <p className="dx-meta">{profile.location}</p>
          <Status />
        </div>
      </div>

      <p>
        <a className="dx-btn dx-btn--primary dx-btn--lg" href={profile.resume} download>
          <Icon name="download" />Download resume
        </a>
      </p>

      <section className="dx-sec">
        <Label>Contact</Label>
        <ul className="dx-contact">
          <li>
            <a href={`mailto:${profile.email}`}>
              <span className="eyebrow">Email</span>
              <span className="dx-contact-value">{profile.email}</span>
              <Icon name="mail" />
            </a>
          </li>
          {[['GitHub', profile.github], ['LinkedIn', profile.linkedin]].map(([label, href]) => (
            <li key={label}>
              <ExtLink href={href}>
                <span className="eyebrow">{label}</span>
                <span className="dx-contact-value">{host(href)}</span>
                <Icon name="arrow" />
              </ExtLink>
            </li>
          ))}
        </ul>
      </section>
    </div>
  )
}

// Project names in the about text link to their own detail.
const projectByName = new Map(projects.map((p) => [p.name, p]))
const nameRe = new RegExp(`(${projects.map((p) => p.name.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('|')})`)

export function AboutDetail() {
  return (
    <div className="dx">
      <p className="dx-lead">
        {about.split(nameRe).map((part, i) => {
          const p = projectByName.get(part)
          return p ? <a key={i} href={`#${p.id}`}>{part}</a> : part
        })}
      </p>
      <dl className="dx-facts">
        <div><dt className="eyebrow">Role</dt><dd>{profile.role}</dd></div>
        <div><dt className="eyebrow">Location</dt><dd>{profile.location}</dd></div>
        <div><dt className="eyebrow">Status</dt><dd><Status /></dd></div>
      </dl>
    </div>
  )
}

/** Where a stat's evidence sentence lives on the site. */
function sourceOf(text: string) {
  if (text === about) return { href: '#about', label: 'About' }
  const job = jobs.find((j) => j.bullets.includes(text))
  return job ? { href: '#experience', label: `${job.title}, ${job.org}` } : null
}

function highlight(text: string, value: string) {
  const i = text.indexOf(value)
  if (i < 0) return text
  return <>{text.slice(0, i)}<mark>{value}</mark>{text.slice(i + value.length)}</>
}

export function StatsDetail() {
  return (
    <div className="dx">
      <ul className="dx-stats">
        {stats.map((s) => {
          const from = sourceOf(s.source)
          return (
            <li key={s.label} className="dx-stat">
              <h3>
                <span className="dx-stat-value">{s.value}</span>{' '}
                <span className="dx-stat-label">{s.label}</span>
              </h3>
              <blockquote className="dx-quote"><p>{highlight(s.source, s.value)}</p></blockquote>
              {from && <p className="dx-from">From <a href={from.href}>{from.label}</a></p>}
            </li>
          )
        })}
      </ul>
    </div>
  )
}

export function ExperienceDetail() {
  return (
    <div className="dx">
      <ol className="dx-timeline">
        {jobs.map((j) => {
          const current = j.end === 'Present'
          return (
            <li key={j.title} className="dx-job" data-current={current || undefined}>
              <h3 className="dx-job-title">{j.title}</h3>
              <p className="dx-job-when">
                {j.start} – {j.end}
                {current && <span className="dx-badge">Current</span>}
              </p>
              <p className="dx-meta dx-job-org">
                <span className="dx-org">{j.org}</span>
                {j.place && <> · {j.place}</>}
              </p>
              <Bullets items={j.bullets} />
            </li>
          )
        })}
      </ol>
    </div>
  )
}

export function SkillsDetail() {
  return (
    <div className="dx">
      <div className="dx-rows">
        {skills.map((g) => (
          <section key={g.group}>
            <Label>{g.group}</Label>
            <Tags items={g.items} />
          </section>
        ))}
      </div>
    </div>
  )
}

export function EducationDetail() {
  return (
    <div className="dx">
      <div className="dx-edu">
        <div className="dx-edu-text">
          <h3 className="dx-edu-degree">{education.degree}</h3>
          <p className="dx-edu-school">{education.school}</p>
          <p className="dx-meta">{education.place}</p>
          <p className="dx-meta">{education.start} – {education.end}</p>
        </div>
        <p className="dx-figure">
          <span className="dx-figure-value">{education.gpa}</span>{' '}
          <span className="eyebrow">GPA</span>
        </p>
      </div>
    </div>
  )
}

export function CertificationsDetail() {
  return (
    <div className="dx">
      <ul className="dx-entries">
        {certifications.map((c) => (
          <li key={c.title}>
            <h3 className="dx-entry-title">{c.title}</h3>
            <p className="dx-meta">{c.detail}</p>
          </li>
        ))}
      </ul>
    </div>
  )
}

export function ProjectDetail({ project }: { project: Project }) {
  const Motif = motifs[project.id]
  return (
    <div className="dx">
      {Motif && <Motif />}
      <p className="dx-display">{project.summary}</p>
      <p className="dx-actions">
        <ExtLink href={project.live} className="dx-btn dx-btn--primary">Live site<Icon name="arrow" /></ExtLink>
        <ExtLink href={project.code} className="dx-btn"><Icon name="code" />Source code</ExtLink>
      </p>
      {project.bullets && (
        <section className="dx-sec">
          <Label>Highlights</Label>
          <Bullets items={project.bullets} />
        </section>
      )}
      <section className="dx-sec">
        <Label>Stack</Label>
        <Tags items={project.tags} />
      </section>
    </div>
  )
}
