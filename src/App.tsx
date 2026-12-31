import { useEffect, useLayoutEffect, useRef, useState, type CSSProperties } from 'react'
import { flushSync } from 'react-dom'
import { sections, type Section } from './sections'
import { profile, projects } from './content'
import { Icon } from './components/ui'

const byId = new Map(sections.map((s) => [s.id, s]))
// The project tiles' run in `sections` (contiguous by design), wrapped in .bento-group.
const firstProject = sections.findIndex((s) => projects.some((p) => p.id === s.id))
const endProject = firstProject + projects.length
const readHash = () => {
  let id = ''
  try { id = decodeURIComponent(location.hash.slice(1)) } catch { /* malformed hash: treat as none */ }
  return byId.has(id) ? id : null
}

export default function App() {
  const [openId, setOpenId] = useState(readHash)
  const openRef = useRef(openId)
  // The tile morphing into or out of the dialog: the only tile that gets a
  // view-transition-name, so the rest stay under the dialog backdrop.
  const [morphId, setMorphId] = useState<string | null>(null)
  // True when the open dialog was reached from the grid, so closing can step
  // back in history instead of leaving a dead "#" entry behind.
  const fromGrid = useRef(false)

  // Uses only refs and state setters, so the hashchange listener below can keep the first render's copy.
  const show = (next: string | null) => {
    const prev = openRef.current
    openRef.current = next
    if (!document.startViewTransition || matchMedia('(prefers-reduced-motion: reduce)').matches) return setOpenId(next)
    // Opening or closing morphs that tile; switching between details only reshapes the panel.
    const tile = prev && next ? null : (next ?? prev)
    flushSync(() => setMorphId(tile))
    const t = document.startViewTransition(() => flushSync(() => setOpenId(next)))
    t.finished.finally(() => setMorphId((m) => (m === tile ? null : m)))
  }

  useEffect(() => {
    const onHash = () => {
      const next = readHash()
      if (next === openRef.current) return
      fromGrid.current = openRef.current === null
      show(next)
    }
    addEventListener('hashchange', onHash)
    return () => removeEventListener('hashchange', onHash)
  }, [])

  const close = () => {
    if (fromGrid.current) return history.back()
    history.replaceState(null, '', location.pathname + location.search)
    show(null)
  }

  const tiles = sections.map((s, i) => (
    <article
      key={s.id}
      className="tile"
      data-id={s.id}
      data-tone={s.tone}
      style={{ gridArea: s.id, '--i': i, viewTransitionName: s.id === morphId && s.id !== openId ? 'detail' : undefined } as CSSProperties}
    >
      <a className="tile-link" href={`#${s.id}`}>
        <span className="sr-only">Open {s.title}</span>
      </a>
      <s.Tile />
      <span className="tile-arrow" aria-hidden="true"><Icon name="arrow" /></span>
    </article>
  ))

  return (
    <>
      <main className="page">
        <h1 className="sr-only">{profile.name} · {profile.role}</h1>
        <div className="bento">
          {tiles.slice(0, firstProject)}
          {/* One box on phones; elsewhere display: contents, so the tiles stay grid items. */}
          <section className="bento-group" style={{ '--i': firstProject } as CSSProperties}>
            <h2 className="eyebrow">Projects</h2>
            {tiles.slice(firstProject, endProject)}
          </section>
          {tiles.slice(endProject)}
        </div>
      </main>
      <DetailDialog section={openId ? byId.get(openId)! : null} onClose={close} />
    </>
  )
}

function DetailDialog({ section, onClose }: { section: Section | null; onClose: () => void }) {
  const ref = useRef<HTMLDialogElement>(null)

  const lastId = useRef<string | null>(null)

  // Layout effect so showModal/close land inside the view transition's update.
  useLayoutEffect(() => {
    const d = ref.current!
    if (!section) {
      if (!d.open) return
      d.close()
      // Return focus to the tile; Safari/Firefox don't focus links on click, and deep links had no tile.
      d.ownerDocument.querySelector<HTMLElement>(`.tile[data-id="${lastId.current}"] .tile-link`)?.focus()
      return
    }
    lastId.current = section.id
    if (!d.open) d.showModal()
    // New section (opened or swapped via an in-dialog link): start at the top, focus on Close.
    d.querySelector('.detail-panel')!.scrollTop = 0
    d.querySelector<HTMLElement>('.detail-close')!.focus()
  }, [section])

  return (
    <dialog
      ref={ref}
      className="detail"
      aria-labelledby="detail-title"
      onCancel={(e) => { e.preventDefault(); onClose() }}
      onClick={(e) => { if (e.target === e.currentTarget) onClose() }}
    >
      {section && (
        <div className="detail-panel" data-id={section.id}
          style={{ viewTransitionName: 'detail' }}>
          <header className="detail-head">
            <h2 id="detail-title">{section.title}</h2>
            <button type="button" className="detail-close" onClick={onClose}>
              <Icon name="close" /><span className="sr-only">Close</span>
            </button>
          </header>
          <div className="detail-body">
            <section.Detail />
          </div>
        </div>
      )}
    </dialog>
  )
}
