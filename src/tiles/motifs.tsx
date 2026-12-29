// Decorative project motifs for tile faces. Pure CSS/SVG, aria-hidden,
// generic shapes only. Styled in styles/tiles.css (.motif--*).
import type { ComponentType } from 'react'

/** Corner of a chessboard with a highlighted move and an analysis arrow. */
const Board = () => (
  <div className="motif motif--board" aria-hidden="true">
    <svg viewBox="0 0 8 8" preserveAspectRatio="none">
      <rect x="2" y="6" width="1" height="1" className="from" />
      <rect x="5" y="3" width="1" height="1" className="to" />
      <path d="M2.5 6.5 5.2 3.8" className="ray" />
      <path d="M4.55 3.75h.75v.75" className="ray" />
    </svg>
  </div>
)

// One day, hour by hour: 0 empty, 1–3 increasingly logged.
const day = [0, 0, 0, 0, 0, 0, 1, 2, 3, 3, 2, 1, 3, 3, 2, 1, 2, 3, 2, 1, 1, 0, 0, 0]
const Hours = () => (
  <div className="motif motif--hours" aria-hidden="true">
    {day.map((l, i) => <i key={i} className={`l${l}`} />)}
  </div>
)

const grid = [10, 20, 30, 40, 50].map((n) => `M0 ${n}H60M${n} 0V60`).join('')
const Sonar = () => (
  <svg className="motif motif--sonar" viewBox="0 0 60 60" aria-hidden="true">
    <path d={grid} className="grid" />
    <circle cx="25" cy="35" r="14" className="ring" />
    <circle cx="25" cy="35" r="24" className="ring ring--far" />
    <rect x="11" y="31" width="28" height="8" rx="4" className="ship" />
    <path d="M13 33l4 4m0-4-4 4M23 33l4 4m0-4-4 4" className="hit" />
    <circle cx="45" cy="15" r="1.6" className="miss" />
    <circle cx="5" cy="15" r="1.6" className="miss" />
    <circle cx="45" cy="55" r="1.6" className="miss" />
  </svg>
)

// Words lifted from the project's own summary; the first is half typed.
const Words = () => (
  <div className="motif motif--words" aria-hidden="true">
    <span><b>ene</b>mies</span>
    <span>word</span>
    <span>defend</span>
  </div>
)

// A settled stack of generic four-cell blocks.
const stack = ['.T...I', '.TT..I', 'JT.OOI', 'JJJOOI']
const Blocks = () => (
  <div className="motif motif--blocks" aria-hidden="true">
    {stack.join('').split('').map((c, i) => <i key={i} className={c === '.' ? undefined : `b${c}`} />)}
  </div>
)

export const motifs: Record<string, ComponentType> = {
  chessblunderai: Board,
  lifegrid: Hours,
  salvo: Sonar,
  wordtyping: Words,
  reactris: Blocks,
}
