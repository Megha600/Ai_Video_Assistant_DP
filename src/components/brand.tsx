import type { CSSProperties } from 'react'

// Heights (in %) of the 32 bars. The "hot" bars are the moment someone
// says something important, and they match the highlighted sentence.
const HEIGHTS = [
  22, 38, 30, 52, 44, 68, 40, 58, 76, 48, 34, 62, 86, 54, 42, 70, 92, 60, 46,
  80, 64, 36, 56, 72, 44, 30, 50, 38, 26, 42, 32, 24,
]
const HOT = new Set([15, 16, 17, 18])

export function Waveform({ still = false }: { still?: boolean }) {
  return (
    <div
      className={`waveform${still ? ' waveform--still' : ''}`}
      aria-hidden="true"
    >
      {HEIGHTS.map((h, i) => (
        <span
          key={i}
          className={`bar${HOT.has(i) ? ' bar--hot' : ''}`}
          style={{ '--h': `${h}%`, '--i': i } as CSSProperties}
        />
      ))}
    </div>
  )
}

export function Logo({ tone = 'dark' }: { tone?: 'light' | 'dark' }) {
  return (
    <div className={`logo logo--${tone}`}>
      <span className="logo-mark" aria-hidden="true">
        <i />
        <i />
        <i />
      </span>
      <span>AI Meeting Assistant</span>
    </div>
  )
}
