import { useId, useImperativeHandle, useRef } from 'react'
import concrete from '../../assets/wet-concrete.webp'
import { LOGO_NAVY, LOGO_PATHS, LOGO_RED, LOGO_VIEWBOX } from '../Logo'
import { COLUMNS } from './usePour'

const [X, Y, W, H] = LOGO_VIEWBOX
const ALL = [...LOGO_PATHS.arcs, ...LOGO_PATHS.s, ...LOGO_PATHS.v]
const TOP = Y - 2400 // far above the screen; the visible stream starts at the chute's lip
const RIM = 132 // where the stream drops behind the top arc

const surfacePath = (heights, time) => {
  let d = ''
  for (let i = 0; i < COLUMNS; i++) {
    const x = X + (i / (COLUMNS - 1)) * W
    const y = Y + H - Math.min(1.08, heights[i]) * H + Math.sin(i * 0.42 + time * 3.4) * 1.6
    d += `${i ? 'L' : 'M'}${x.toFixed(1)} ${y.toFixed(1)}`
  }
  return d
}

// The stream curves off the chute's lip at `top` and falls to `bottom`.
const streamPath = (time, flow, nozzleAt, top, bottom) => {
  const end = top + (bottom - top) * flow
  const left = []
  const right = []
  for (let k = 0; k <= 70; k++) {
    const u = k / 70
    const y = top + (end - top) * u
    const fall = (y - top) / (bottom - top)
    const bend = Math.max(0, 1 - (y - top) / 90) ** 2
    const x = X + nozzleAt(time - fall * 0.16) * W + Math.sin(y * 0.0062 - time * 10) * 5 * (1 - bend) - bend * 46
    const r = 46 - 15 * fall + 4.5 * Math.sin(y * 0.021 - time * 21) + 2.6 * Math.sin(y * 0.057 - time * 34)
    const tip = flow < 1 ? Math.min(1, (1 - u) * 9 + 0.12) : 1
    left.push(`${(x - r * tip).toFixed(1)} ${y.toFixed(1)}`)
    right.push(`${(x + r * tip).toFixed(1)} ${y.toFixed(1)}`)
  }
  return `M${left.join('L')}L${right.reverse().join('L')}Z`
}

// The SVS mark as a steel mould. `ref.current.draw(frame)` moves the concrete; React draws everything else.
export function PouringLogo({ ref, set, className }) {
  const id = useId()
  const svg = useRef(null)
  const body = useRef(null)
  const tone = useRef(null)
  const shine = useRef(null)
  const stream = useRef([])
  const texture = useRef(null)

  useImperativeHandle(ref, () => ({
    element: () => svg.current,
    draw({ time, heights, nozzleAt, flow, top }) {
      const line = surfacePath(heights, time)
      const mass = `${line}V${Y + H + 40}H${X}Z`
      body.current.setAttribute('d', mass)
      tone.current.setAttribute('d', mass)
      shine.current.setAttribute('d', line)
      const level = heights[Math.round(nozzleAt(time) * (COLUMNS - 1))]
      const d = flow > 0 ? streamPath(time, flow, nozzleAt, top, Y + H - Math.min(1, level) * H + 8) : ''
      stream.current.forEach((el) => el?.setAttribute('d', d))
      texture.current.setAttribute('patternTransform', `translate(0 ${(time * 2300) % 300})`)
    },
  }))

  const logo = (red, letters) => (
    <>
      <g fill={red}>{[...LOGO_PATHS.arcs, ...LOGO_PATHS.v].map((d) => <path key={d} d={d} />)}</g>
      <g fill={letters} className="loader-letters">{LOGO_PATHS.s.map((d) => <path key={d} d={d} />)}</g>
    </>
  )
  const poured = (clip, n) => (
    <g clipPath={`url(#${id}${clip})`}>
      <path ref={(el) => (stream.current[n] = el)} fill={`url(#${id}falling)`} />
      <path ref={(el) => (stream.current[n + 1] = el)} fill={`url(#${id}round)`} />
    </g>
  )

  return (
    <svg ref={svg} viewBox={LOGO_VIEWBOX.join(' ')} className={className} data-set={set} aria-hidden="true">
      <defs>
        <clipPath id={`${id}mould`}>{ALL.map((d) => <path key={d} d={d} />)}</clipPath>
        <clipPath id={`${id}above`}><path d={`M${X - 500} ${TOP}H${X + W + 500}V330Q900 ${RIM} 600 ${RIM - 2}Q330 ${RIM} ${X - 500} 330Z`} /></clipPath>
        <pattern id={`${id}still`} width="300" height="300" patternUnits="userSpaceOnUse">
          <image href={concrete} width="300" height="300" />
        </pattern>
        <pattern ref={texture} id={`${id}falling`} width="300" height="300" patternUnits="userSpaceOnUse">
          <image href={concrete} width="300" height="300" preserveAspectRatio="none" />
        </pattern>
        <linearGradient id={`${id}round`}>
          <stop offset="0" stopColor="#101b35" stopOpacity=".5" />
          <stop offset=".3" stopColor="#fff" stopOpacity=".34" />
          <stop offset=".55" stopColor="#fff" stopOpacity="0" />
          <stop offset="1" stopColor="#101b35" stopOpacity=".72" />
        </linearGradient>
        <linearGradient id={`${id}depth`} gradientUnits="userSpaceOnUse" x1="0" y1={Y} x2="0" y2={Y + H}>
          <stop offset="0" stopColor="#fff" stopOpacity=".1" />
          <stop offset="1" stopColor="#101b35" stopOpacity=".34" />
        </linearGradient>
      </defs>

      {/* Falling concrete, seen above the mould */}
      {poured('above', 0)}

      {/* Empty mould: a pressed recess with a lit lower edge */}
      <g className="loader-mould">
        <g transform="translate(0 5)" fill="#f4fbff">{ALL.map((d) => <path key={d} d={d} />)}</g>
        <g fill="#8db4cc">{ALL.map((d) => <path key={d} d={d} />)}</g>
      </g>

      {/* Concrete inside the mould */}
      <g clipPath={`url(#${id}mould)`} className="loader-wet">
        {poured('mould', 2)}
        <path ref={body} fill={`url(#${id}still)`} />
        <path ref={tone} fill={`url(#${id}depth)`} />
        <path ref={shine} fill="none" stroke="#fff" strokeOpacity=".55" strokeWidth="6" strokeLinejoin="round" />
        <g fill="none" stroke="#0a1226" strokeOpacity=".38" strokeWidth="9">{ALL.map((d) => <path key={d} d={d} />)}</g>
      </g>

      {/* The concrete sets into the brand colours */}
      <g className="loader-brand">{logo(LOGO_RED, LOGO_NAVY)}</g>
    </svg>
  )
}
