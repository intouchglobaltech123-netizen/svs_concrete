import { useId } from 'react'
import { LOGO_NAVY, LOGO_PATHS, LOGO_RED } from './Logo'

// Small drawn lorry, after the one on the visiting card. Wheels turn with `distance`, or all the time with `rolling`.
// tone="light" lifts the chassis and wheels so they show on a dark background.
export function MiniTruck({ className = '', distance = 0, rolling = false, tone = 'dark' }) {
  const id = useId()
  const steel = tone === 'light' ? '#8d98b3' : '#101B35'
  const tyre = tone === 'light' ? '#05080f' : '#101B35'
  const wheel = (x) => (
    <g key={x} transform={`translate(${x} 76) rotate(${distance})`}>
      <g className={rolling ? 'wheel-roll' : undefined}>
        <circle r="11.5" fill={tyre} stroke={steel} strokeWidth={tone === 'light' ? 1.8 : 0} />
        <circle r="5.5" fill="#dfe4ea" />
        <path d="M-5 0H5M0-5V5" stroke={tyre} strokeWidth="1.6" />
      </g>
    </g>
  )
  const drum = 'M30 24 Q52 13 68 13 Q92 15 112 31 L110 57 Q88 61 66 59 Q46 55 30 45Z'
  return (
    <svg viewBox="0 0 190 90" className={className} aria-hidden="true">
      <clipPath id={id}>
        <path d={drum} />
      </clipPath>
      <path d="M14 12H32L28 24H20Z M16 24H20V66H16Z" fill={steel} />
      <path d="M8 58L26 42L30 46L11 63Z" fill="#f0a017" />
      <path d="M16 62H172V68H16Z" fill={steel} />
      <g clipPath={`url(#${id})`}>
        <rect x="24" y="8" width="92" height="56" fill="#07583F" />
        <g className="drum-stripes" stroke="#0d7a58" strokeWidth="5" fill="none">
          {Array.from({ length: 8 }, (_, i) => (
            <path key={i} d={`M20 ${i * 24 - 60}L120 ${i * 24 - 20}`} />
          ))}
        </g>
        <path d="M58 8H84V64H58Z" fill="#fff" />
      </g>
      <g transform="translate(59.5 25) scale(0.0185)">
        <g fill={LOGO_RED}>{[...LOGO_PATHS.arcs, ...LOGO_PATHS.v].map((d) => <path key={d} d={d} />)}</g>
        <g fill={LOGO_NAVY}>{LOGO_PATHS.s.map((d) => <path key={d} d={d} />)}</g>
      </g>
      <path d="M112 34H126V62H112Z" fill="#dfe3e7" />
      <circle cx="120" cy="28" r="8" fill="#fff" stroke="#c4cad0" />
      <path d="M130 22Q130 18 134 18H164Q168 18 169 22L173 48V70H130Z" fill="#fff" stroke="#c4cad0" />
      <path d="M148 24H164L167 42H148Z M135 24H144V38H135Z" fill="#101B35" />
      <path d="M166 54H175V72H166Z" fill="#f0a017" />
      {[36, 62, 148].map(wheel)}
    </svg>
  )
}
