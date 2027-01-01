import { useEffect, useRef, useState } from 'react'
import { ChevronLeft, ChevronRight, Maximize2, X } from 'lucide-react'
import { useLang } from '../lib/hooks'
import { Picture } from './Picture'

const SWIPE = 6 // pixels before a press counts as a drag

// Where a picture stands on the curve. 0 is the front; 1, 2 and 3 turn away to each side.
function place(offset) {
  const side = Math.sign(offset)
  const far = Math.abs(offset)
  const near = Math.min(far, 1)
  return {
    transform: `translateX(${side * (near * 63 + Math.max(0, far - 1) * 34)}%) translateZ(${near * -190 - Math.max(0, far - 1) * 150}px) rotateY(${side * near * -38}deg)`,
    zIndex: 20 - Math.round(far * 2),
    opacity: far > 3.2 ? 0 : 1,
    visibility: far > 3.6 ? 'hidden' : 'visible',
    '--shade': Math.min(0.5, far * 0.2),
  }
}

// One screen: the pictures stand on a curve and slide round to the front.
export function Gallery() {
  const { t } = useLang()
  const items = t.gallery.items
  const count = items.length
  const [active, setActive] = useState(0)
  const [drag, setDrag] = useState(0)
  const [index, setIndex] = useState(null)
  const dialog = useRef(null)
  const press = useRef(null)
  const dragged = useRef(false)
  const open = index !== null

  const wrap = (i) => (i + count) % count
  const turn = (d) => setActive((i) => wrap(i + d))
  const move = (d) => setIndex((i) => wrap(i + d))
  // Shortest way round the loop, from -count/2 to count/2.
  const offsetOf = (i) => {
    const d = i - active - drag
    return d - Math.round(d / count) * count
  }

  useEffect(() => {
    const el = dialog.current
    if (open && !el.open) el.showModal()
    if (!open && el.open) el.close()
  }, [open])

  const onPointerDown = (e) => {
    if (e.button !== 0) return
    press.current = { x: e.clientX, width: e.currentTarget.querySelector('.turn-card').offsetWidth }
    dragged.current = false
  }
  const onPointerMove = (e) => {
    if (!press.current) return
    const dx = e.clientX - press.current.x
    if (!dragged.current && Math.abs(dx) < SWIPE) return
    if (!dragged.current) e.currentTarget.setPointerCapture(e.pointerId)
    dragged.current = true
    setDrag(Math.max(-2.4, Math.min(2.4, -dx / (press.current.width * 0.62))))
  }
  const onPointerEnd = () => {
    if (!press.current) return
    press.current = null
    if (!dragged.current) return
    const steps = Math.abs(drag) > 0.18 ? Math.sign(drag) * Math.max(1, Math.round(Math.abs(drag))) : 0
    setActive((i) => wrap(i + steps))
    setDrag(0)
  }

  const arrow = 'grid size-13 flex-none place-items-center rounded-full bg-forest text-white transition-colors hover:bg-blue'

  return (
    <section id="gallery" className="one-screen sky overflow-hidden">
      <div>
        <div className="wrap text-center">
          <h2 className="h-md">{t.gallery.title}</h2>
        </div>

        <div
          className={`turn ${drag ? 'is-dragging' : ''}`}
          role="group"
          aria-roledescription="carousel"
          aria-label={t.gallery.title}
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={onPointerEnd}
          onPointerCancel={onPointerEnd}
          onKeyDown={(e) => {
            if (e.key === 'ArrowRight') turn(1)
            if (e.key === 'ArrowLeft') turn(-1)
          }}
        >
          {items.map(([name, title], i) => {
            const front = i === active
            return (
              <button
                key={name}
                type="button"
                className="turn-card"
                style={place(offsetOf(i))}
                tabIndex={front ? 0 : -1}
                aria-hidden={!front}
                aria-label={`${t.gallery.open}: ${title}`}
                onClick={() => {
                  if (dragged.current) return
                  if (front) setIndex(i)
                  else setActive(i)
                }}
              >
                <Picture name={name} alt="" sizes="(min-width: 768px) 50vw, 78vw" className="absolute inset-0" />
                <span className={`turn-zoom ${front ? '' : 'opacity-0'}`}><Maximize2 className="size-5" aria-hidden="true" /></span>
              </button>
            )
          })}
        </div>

        <div className="wrap">
          <div className="mx-auto flex max-w-[620px] items-center justify-between gap-4">
            <button type="button" className={arrow} aria-label={t.gallery.prev} onClick={() => turn(-1)}><ChevronLeft aria-hidden="true" /></button>
            <div className="min-w-0 text-center" aria-live="polite">
              <p className="text-[clamp(19px,1.5vw,26px)] leading-tight font-semibold tracking-[-0.025em]">{items[active][1]}</p>
              <p className="mt-1 text-[15px] tabular-nums">{active + 1} / {count}</p>
            </div>
            <button type="button" className={arrow} aria-label={t.gallery.next} onClick={() => turn(1)}><ChevronRight aria-hidden="true" /></button>
          </div>
          <p className="mx-auto mt-4 max-w-[78ch] text-center text-[14.5px]">{t.gallery.note}</p>
        </div>
      </div>

      <dialog
        ref={dialog}
        onClose={() => setIndex(null)}
        onClick={(e) => e.target === e.currentTarget && setIndex(null)}
        onKeyDown={(e) => {
          if (e.key === 'ArrowRight') move(1)
          if (e.key === 'ArrowLeft') move(-1)
        }}
        aria-label={t.gallery.title}
        className="m-auto w-[min(1100px,94vw)] max-w-none bg-transparent text-white backdrop:bg-navy/92"
      >
        {open && (
          <figure className="m-0">
            <img src={`./images/${items[index][0]}.webp`} alt={items[index][1]} className="max-h-[76vh] w-full rounded-card object-contain" />
            <figcaption className="mt-4 flex items-center gap-2">
              <span className="mr-auto text-lg font-semibold">{items[index][1]}</span>
              {[[() => move(-1), t.gallery.prev, ChevronLeft], [() => move(1), t.gallery.next, ChevronRight], [() => setIndex(null), t.close, X]].map(([action, label, Icon]) => (
                <button key={label} type="button" onClick={action} aria-label={label} className="grid size-12 place-items-center rounded-full bg-white/15 hover:bg-white/30">
                  <Icon aria-hidden="true" />
                </button>
              ))}
            </figcaption>
          </figure>
        )}
      </dialog>
    </section>
  )
}
