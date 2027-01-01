import { useCallback, useEffect, useRef, useState } from 'react'
import { LOGO_VIEWBOX } from '../Logo'
import { MiniTruck } from '../MiniTruck'
import { PouringLogo } from './PouringLogo'
import { usePour } from './usePour'
import { loadFilm } from '../../lib/film'
import { useLang } from '../../lib/hooks'

const SET_MS = 720
const LEAVE_MS = 1050
const EASE = 'cubic-bezier(0.76, 0, 0.18, 1)'

// The end of the lorry's chute, with wet concrete running down it.
function Chute({ ref }) {
  return (
    <svg ref={ref} viewBox="0 0 220 130" className="loader-chute" aria-hidden="true">
      <path d="M-10 -8L182 84Q196 92 190 106L176 126Q168 130 158 124L-10 40Z" fill="#c9800c" />
      <path d="M-10 -8L182 84Q196 92 190 106L-10 10Z" fill="#f6b132" />
      <path d="M-10 2L176 91Q186 97 181 107L-10 16Z" fill="#a7a8a3" />
      <path d="M40 24L58 78M104 55L120 108" stroke="#9a5f06" strokeWidth="6" />
    </svg>
  )
}

// Stages: pour (the mould fills) -> set (concrete turns into the brand colours) -> leave (logo flies to the menu).
export function LoadingScreen({ onOpen, onDone }) {
  const { t } = useLang()
  const [stage, setStage] = useState('pour')
  const screen = useRef(null)
  const logo = useRef(null)
  const percent = useRef(null)
  const truck = useRef(null)
  const line = useRef(null)
  const status = useRef(null)
  const chute = useRef(null)
  const progress = useRef(0)
  const skipped = useRef(false)

  useEffect(() => {
    loadFilm((p) => (progress.current = p))
  }, [])

  usePour({
    progress,
    skipped,
    onFrame: useCallback((frame) => {
      // The chute sways with the stream, which leaves from its lip (41% of the chute's width from the top of the screen).
      const box = logo.current.element().getBoundingClientRect()
      const unit = LOGO_VIEWBOX[2] / box.width
      chute.current.style.setProperty('--sway', `${((frame.nozzleAt(frame.time) - 0.5) * box.width).toFixed(1)}px`)
      logo.current.draw({ ...frame, top: LOGO_VIEWBOX[1] + (chute.current.clientWidth * 0.38 - box.top) * unit })
      const p = Math.min(1, frame.level)
      percent.current.textContent = Math.round(p * 100)
      truck.current.style.transform = `translateX(${p * 100}%)`
      line.current.style.transform = `scaleX(${p})`
      const step = p < 0.12 ? 0 : p < 1 ? 1 : 2
      ;[...status.current.children].forEach((el, i) => el.classList.toggle('is-on', i === step))
    }, []),
    onFull: useCallback(() => setStage('set'), []),
  })

  useEffect(() => {
    if (stage !== 'set') return
    const timer = setTimeout(() => setStage('leave'), skipped.current ? 120 : SET_MS)
    return () => clearTimeout(timer)
  }, [stage])

  // The logo travels to its place in the menu while the pastel sheet lifts.
  useEffect(() => {
    if (stage !== 'leave') return
    onOpen()
    const from = logo.current.element()
    const a = from.getBoundingClientRect()
    const b = document.querySelector('#nav-logo').getBoundingClientRect()
    const scale = b.width / a.width
    const x = b.left + b.width / 2 - (a.left + a.width / 2)
    const y = b.top + b.height / 2 - (a.top + a.height / 2)
    const options = { duration: LEAVE_MS, easing: EASE, fill: 'forwards' }
    const flight = from.animate([{ transform: 'none' }, { transform: `translate(${x}px, ${y}px) scale(${scale})` }], options)
    screen.current.animate([{ clipPath: 'inset(0 0 0% 0 round 0 0 0px 0px)' }, { clipPath: 'inset(0 0 100% 0 round 0 0 60px 60px)' }], options)
    flight.onfinish = onDone
    return () => flight.cancel()
  }, [stage, onOpen, onDone])

  return (
    <div className="loader" data-stage={stage} role="status" aria-label={t.loading}>
      <div ref={screen} className="loader-screen">
        <button type="button" className="loader-skip" onClick={() => (skipped.current = true)}>{t.skip}</button>
        <div className="loader-foot wrap" aria-hidden="true">
          <p className="loader-percent">
            <span ref={percent}>0</span>
            <small>%</small>
          </p>
          <div className="loader-road">
            <div className="loader-truck"><div ref={truck}><MiniTruck rolling className="w-[104px] md:w-[140px]" /></div></div>
            <div className="loader-track"><div ref={line} /></div>
          </div>
        </div>
      </div>
      <div className="loader-stage">
        <PouringLogo ref={logo} set={stage !== 'pour'} className="loader-logo" />
        <p className="loader-name wordmark" aria-hidden="true">SVS READY MIX CONCRETE</p>
        <p ref={status} className="loader-status" aria-hidden="true">
          {t.loadingSteps.map((word, i) => <span key={word} className={i ? '' : 'is-on'}>{word}</span>)}
        </p>
      </div>
      <Chute ref={chute} />
    </div>
  )
}
