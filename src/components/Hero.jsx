import { useEffect, useRef } from 'react'
import { Phone } from 'lucide-react'
import { GoButton } from './GoButton'
import { company } from '../data/company'
import { drawFrame, film, loadFilm, nearestLoaded } from '../lib/film'
import { reducedMotion, useLang } from '../lib/hooks'

const ARRIVE_FPS = 17
const LOOP_FPS = 18
// Phones: the film plays by itself, like a video, in place of following the scroll.
const PHONE = '(max-width: 767px)'
const POUR_FPS = 16
const HOLD = 1.4 // seconds on the finished pour
const BLEND = 0.7 // seconds to fade back to the start
const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v))
const ease = (a, b, v) => {
  const x = clamp((v - a) / (b - a))
  return x * x * (3 - 2 * x)
}
const keyed = (keys, u) => {
  for (let i = 1; i < keys.length; i++) {
    if (u <= keys[i][0]) {
      const [a, va] = keys[i - 1]
      const [b, vb] = keys[i]
      return va + (vb - va) * ease(a, b, u)
    }
  }
  return keys.at(-1)[1]
}

// Horizontal point of the picture (0-1280) to keep in view when the screen is narrower than the film.
const FOCUS_WIDE = [[0, 1010], [0.25, 700], [0.5, 640], [1, 640]]
const FOCUS_PHONE = [[0, 950], [0.14, 930], [0.3, 740], [0.5, 560], [1, 560]]
const FOCUS_TALL = [[0, 910], [0.14, 960], [0.3, 760], [0.5, 560], [1, 560]]

export function Hero({ playing }) {
  const { t } = useLang()
  const section = useRef(null)
  const canvasRef = useRef(null)
  const panel = useRef(null)
  const mix = useRef(null)
  const pour = useRef(null)
  const cue = useRef(null)
  const rail = useRef(null)
  const playRef = useRef(playing)
  playRef.current = playing

  useEffect(() => {
    loadFilm()
    const canvas = canvasRef.current
    const ctx = canvas.getContext('2d')
    const still = reducedMotion()
    let W, H, dpr, tall
    let shown = 0 // smoothed scroll progress
    let startedAt = 0
    let loop = 0
    let mode = 'arrive'
    let lastKey = ''
    let last = performance.now()
    let raf
    let phone = false
    let clock = 0 // seconds into the phone film

    const resize = () => {
      W = canvas.clientWidth
      H = canvas.clientHeight
      dpr = Math.min(window.devicePixelRatio || 1, 1.75)
      canvas.width = W * dpr
      canvas.height = H * dpr
      ctx.imageSmoothingQuality = 'high'
      tall = W < 768 || W / H < 1.25
      phone = window.matchMedia(PHONE).matches
      lastKey = ''
    }
    resize()
    const ro = new ResizeObserver(resize)
    ro.observe(canvas)

    const view = (u) => {
      const cover = Math.max(W / (film.w - 6), H / (film.h - 6))
      // At rest the picture is lifted so the headline sits on the dark ground below the lorry.
      const rest = phone ? 1 : 1 - ease(0, 0.06, u)
      let s = cover
      if (tall) {
        const part = Math.max(((phone ? 0.545 : 0.57) * H) / film.h, W / (film.w - 6))
        s = cover + (part - cover) * rest
      }
      const vis = W / s
      const x = clamp(keyed(phone ? FOCUS_PHONE : tall ? FOCUS_TALL : FOCUS_WIDE, u) - vis / 2, 3, film.w - vis - 3)
      const extra = film.h * s - H
      const y = tall ? -3 * s - (extra - 6 * s) * (1 - rest) - H * (phone ? 0.03 : 0.07) * rest : -3 * s - (extra - 6 * s) * 0.62 - H * 0.15 * rest
      return { s, x: -x * s, y }
    }
    const paint = (frames, v) => {
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      ctx.fillStyle = '#101b35'
      ctx.fillRect(0, 0, W, H)
      for (const f of frames) {
        if (f?.img) drawFrame(ctx, f, v.x, v.y, v.s)
      }
    }
    // One pass of the phone film: arrive, turn the drum, pour, hold, fade back to the start.
    const phoneFrame = (dt) => {
      const arrive = film.arrive.length / ARRIVE_FPS
      const turn = arrive + film.loop.length / LOOP_FPS
      const pourEnd = turn + film.scroll.length / POUR_FPS
      clock += dt
      const ready = film.scroll.every((f) => f.img)
      if (clock >= turn && clock - dt < turn && !ready) clock = arrive // keep the drum turning until the pour has loaded
      if (clock >= pourEnd + HOLD + BLEND) clock = 0
      if (clock < arrive) {
        const a = Math.floor(clock * ARRIVE_FPS)
        return { frames: [film.plate, film.arrive[a]], key: `pa${a}`, u: 0 }
      }
      if (clock < turn) {
        const i = Math.min(film.loop.length - 1, Math.floor((clock - arrive) * LOOP_FPS))
        return { frames: [film.plate, film.arrive.at(-1), film.loop[i]], key: `pl${i}`, u: 0 }
      }
      const u = clamp((clock - turn) / (pourEnd - turn))
      const n = Math.round(u * (film.scroll.length - 1))
      const back = clamp((clock - pourEnd - HOLD) / BLEND)
      return { frames: [film.scroll[n]], key: `ps${n}|${back.toFixed(2)}`, u, back }
    }
    const place = (u) => {
      if (cue.current) cue.current.style.opacity = 1 - ease(0, 0.03, u)
      if (rail.current) {
        rail.current.style.setProperty('--p', u)
        ;[...rail.current.querySelectorAll('li')].forEach((li, i) => li.classList.toggle('is-on', u >= [0, 0.14, 0.5][i]))
      }
      // The words leave first, then the shade, so the lorry is never behind half-faded text.
      const words = ease(0, 0.045, u)
      const shade = ease(0.05, 0.13, u)
      if (panel.current) {
        const [dark, copy] = panel.current.children
        dark.style.opacity = 1 - shade
        copy.style.opacity = 1 - words
        copy.style.transform = `translateY(${-words * 50}px)`
        copy.style.visibility = words === 1 ? 'hidden' : 'visible'
      }
      const fade = (el, a, b, c, d) => {
        if (!el) return
        const o = ease(a, b, u) * (1 - ease(c, d, u))
        el.style.opacity = o
        el.firstElementChild.style.transform = `translateY(${(1 - o) * 18}px)`
      }
      fade(mix.current, 0.14, 0.2, 0.38, 0.45)
      fade(pour.current, 0.5, 0.57, 0.76, 0.84)
    }

    const tick = (now) => {
      raf = requestAnimationFrame(tick)
      const dt = Math.min(0.05, (now - last) / 1000)
      last = now
      const box = section.current.getBoundingClientRect()
      if (box.bottom < 0) return
      if (phone && !still && playRef.current) {
        const now = phoneFrame(dt)
        const full = `${now.key}|${now.u.toFixed(4)}|${W}x${H}`
        if (full === lastKey) return
        lastKey = full
        paint(now.frames, view(now.u))
        if (now.back) {
          const start = view(0)
          ctx.globalAlpha = now.back
          drawFrame(ctx, film.plate, start.x, start.y, start.s)
          ctx.globalAlpha = 1
        }
        place(0)
        return
      }
      const range = box.height - H
      const goal = still || range < 50 ? 0 : clamp(-box.top / range)
      shown += (goal - shown) * (1 - Math.exp(-dt * 9))
      if (Math.abs(goal - shown) < 0.0004) shown = goal

      let frames
      let key
      if (!playRef.current && !still) {
        frames = [film.plate]
        key = `plate${Boolean(film.plate.img)}`
      } else if (still) {
        frames = [film.plate, film.arrive.at(-1)]
        key = `still${Boolean(film.plate.img)}${Boolean(film.arrive.at(-1).img)}`
      } else {
        if (!startedAt) startedAt = now
        const a = Math.floor(((now - startedAt) / 1000) * ARRIVE_FPS)
        const moving = shown > 0.004
        if (mode === 'arrive') {
          if (a >= film.arrive.length || shown > 0.05) mode = 'loop'
          else {
            frames = [film.plate, film.arrive[a]]
            key = `a${a}`
          }
        }
        if (mode === 'loop') {
          const before = Math.floor(loop)
          loop += dt * LOOP_FPS * (moving ? 5 : 1)
          const wrapped = Math.floor(loop / film.loop.length) > Math.floor(before / film.loop.length)
          if (moving && (wrapped || shown > 0.05)) mode = 'scroll'
          else {
            const i = Math.floor(loop) % film.loop.length
            frames = [film.plate, film.arrive.at(-1), film.loop[i]]
            key = `l${i}`
          }
        }
        if (mode === 'scroll') {
          if (shown <= 0.002) {
            mode = 'loop'
            loop = 0
          }
          const n = Math.round(shown * (film.scroll.length - 1))
          const f = nearestLoaded(film.scroll, n)
          frames = f ? [f] : [film.plate, film.arrive.at(-1)]
          key = `s${f?.id}`
        }
      }
      const full = `${key}|${shown.toFixed(4)}|${W}x${H}`
      if (full !== lastKey) {
        lastKey = full
        if (frames) paint(frames, view(shown))
        place(shown)
      }
    }
    raf = requestAnimationFrame(tick)
    return () => {
      cancelAnimationFrame(raf)
      ro.disconnect()
    }
  }, [])

  return (
    <section id="home" ref={section} className="hero relative" aria-label={company.shortName}>
      <div className="hero-stage">
        <canvas ref={canvasRef} className="absolute inset-0 size-full" role="img" aria-label={t.hero.filmLabel} />

        {[[mix, t.hero.mixTitle, t.hero.mixText], [pour, t.hero.pourTitle, t.hero.pourText]].map(([ref, title, text]) => (
          <div key={title} ref={ref} className="caption" aria-hidden="true">
            <div className="wrap grid items-end gap-4 wide:grid-cols-[minmax(0,1.7fr)_minmax(0,1fr)]">
              <h2 className="h-xl">{title}</h2>
              <p className="max-w-[36ch] text-lg wide:pb-3">{text}</p>
            </div>
          </div>
        ))}

        {/* Side rail: shows that the film moves with the scroll, and how far it has gone. */}
        <div ref={rail} className="hero-rail" aria-hidden="true">
          <ol>{t.hero.stages.map((name) => <li key={name}>{name}</li>)}</ol>
        </div>

        <div ref={panel} className="absolute inset-0">
          <div className="hero-shade" />
          <div className="hero-copy">
            <div className="wrap grid items-end gap-x-10 gap-y-5 wide:grid-cols-[minmax(0,1fr)_auto]">
              <div>
                <h1>
                  {t.hero.title.split(/(?<=\.) /).map((line) => <span key={line}>{line} </span>)}
                </h1>
                <p className="mt-3 max-w-[52ch] text-[17px] text-white/95">{t.hero.text}</p>
              </div>
              <div className="wide:justify-self-end">
                <div className="pair flex flex-wrap gap-2 wide:flex-nowrap">
                  <GoButton href="#quote" className="pl-5!">{t.hero.quote}</GoButton>
                  <a href={`tel:${company.contacts[0].tel}`} className="btn btn-glass px-4.5!">
                    <Phone className="size-[18px]" aria-hidden="true" />
                    {t.hero.call}
                  </a>
                </div>
                <p className="mt-3 max-w-[40ch] text-[15px] font-medium text-white/90">{t.hero.trust}</p>
              </div>
            </div>
          </div>
        </div>
        <a ref={cue} href="#pour-film" className="scroll-cue">
          <span className="mouse" aria-hidden="true"><i /></span>
          {t.hero.scroll}
        </a>
      </div>
      <span id="pour-film" className="absolute top-[150vh]" aria-hidden="true" />
    </section>
  )
}
