import { useCallback, useEffect, useRef, useState } from 'react'
import { MiniTruck } from '../MiniTruck'
import { PouringLogo } from './PouringLogo'
import { usePour } from './usePour'
import { loadFilm } from '../../lib/film'
import { useLang } from '../../lib/hooks'

const SET_MS = 720
const LEAVE_MS = 1050
const EASE = 'cubic-bezier(0.76, 0, 0.18, 1)'

// Stages: pour (the mould fills) -> set (concrete turns into the brand colours) -> leave (logo flies to the menu).
export function LoadingScreen({ onOpen, onDone }) {
  const { t } = useLang()
  const [stage, setStage] = useState('pour')
  const screen = useRef(null)
  const logo = useRef(null)
  const percent = useRef(null)
  const truck = useRef(null)
  const line = useRef(null)
  const progress = useRef(0)
  const skipped = useRef(false)

  useEffect(() => {
    loadFilm((p) => (progress.current = p))
  }, [])

  usePour({
    progress,
    skipped,
    onFrame: useCallback((frame) => {
      logo.current.draw(frame)
      const p = Math.min(1, frame.level)
      percent.current.textContent = Math.round(p * 100)
      truck.current.style.transform = `translateX(${p * 100}%)`
      line.current.style.transform = `scaleX(${p})`
    }, []),
    onFull: useCallback(() => setStage('set'), []),
  })

  useEffect(() => {
    if (stage !== 'set') return
    const timer = setTimeout(() => setStage('leave'), skipped.current ? 120 : SET_MS)
    return () => clearTimeout(timer)
  }, [stage])

  // The logo travels to its place in the menu while the navy sheet lifts.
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
            <div className="loader-truck"><div ref={truck}><MiniTruck rolling tone="light" className="w-[104px] md:w-[140px]" /></div></div>
            <div className="loader-track"><div ref={line} /></div>
          </div>
        </div>
      </div>
      <div className="loader-stage">
        <PouringLogo ref={logo} set={stage !== 'pour'} className="loader-logo" />
        <p className="loader-name wordmark" aria-hidden="true">SVS READY MIX CONCRETE</p>
      </div>
    </div>
  )
}
