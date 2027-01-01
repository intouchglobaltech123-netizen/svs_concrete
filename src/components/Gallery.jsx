import { useEffect, useRef, useState } from 'react'
import { ChevronLeft, ChevronRight, X } from 'lucide-react'
import { Picture } from './Picture'
import { reducedMotion, useLang } from '../lib/hooks'

// Alternating widths give the rail its rhythm.
const WIDTHS = ['md:w-[62vw]', 'md:w-[34vw]', 'md:w-[48vw]', 'md:w-[34vw]', 'md:w-[34vw]', 'md:w-[48vw]', 'md:w-[48vw]', 'md:w-[62vw]']

export function Gallery() {
  const { t } = useLang()
  const [index, setIndex] = useState(null)
  const dialog = useRef(null)
  const rail = useRef(null)
  const items = t.gallery.items
  const open = index !== null
  const move = (d) => setIndex((i) => (i + d + items.length) % items.length)

  const slide = (d) => {
    const el = rail.current
    const edge = parseFloat(getComputedStyle(el).scrollPaddingLeft) || 0
    const starts = [...el.children].map((c) => c.offsetLeft - edge)
    const now = el.scrollLeft
    const next = d > 0 ? starts.find((s) => s > now + 8) : starts.findLast((s) => s < now - 8)
    el.scrollTo({ left: next ?? (d > 0 ? 0 : el.scrollWidth), behavior: reducedMotion() ? 'auto' : 'smooth' })
  }

  useEffect(() => {
    const el = dialog.current
    if (open && !el.open) el.showModal()
    if (!open && el.open) el.close()
  }, [open])

  const round = 'grid size-12 place-items-center rounded-full transition-colors'
  return (
    <section id="gallery" className="overflow-hidden bg-white py-20 md:py-32">
      <div className="wrap flex flex-wrap items-end justify-between gap-6">
        <h2 className="h-lg max-w-[12ch]">{t.gallery.title}</h2>
        <div className="max-w-[44ch]">
          <p>{t.gallery.note}</p>
          <div className="mt-4 flex gap-2">
            {[[-1, t.gallery.prev, ChevronLeft], [1, t.gallery.next, ChevronRight]].map(([d, label, Icon]) => (
              <button key={d} type="button" onClick={() => slide(d)} aria-label={label} className={`${round} bg-concrete hover:bg-navy hover:text-white`}>
                <Icon aria-hidden="true" />
              </button>
            ))}
          </div>
        </div>
      </div>
      <div
        ref={rail}
        tabIndex={0}
        role="group"
        aria-label={t.gallery.title}
        onKeyDown={(e) => {
          if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
            e.preventDefault()
            slide(e.key === 'ArrowRight' ? 1 : -1)
          }
        }}
        className="rail relative mt-10 flex snap-x snap-mandatory gap-3 overflow-x-auto scroll-px-[clamp(16px,3.2vw,48px)] px-[clamp(16px,3.2vw,48px)] md:mt-14 md:gap-4"
      >
        {items.map(([name, title], i) => (
          <button
            key={name}
            type="button"
            onClick={() => setIndex(i)}
            aria-label={`${t.gallery.open}: ${title}`}
            className={`zoom relative h-[62vw] max-h-[620px] w-[82vw] flex-none snap-start overflow-hidden rounded-card text-left md:h-[42vw] ${WIDTHS[i]}`}
          >
            <Picture name={name} alt="" sizes="(min-width: 768px) 60vw, 82vw" className="absolute inset-0" />
            <span className="absolute bottom-3 left-3 rounded-full bg-white px-4 py-2 text-[15px] font-semibold">{title}</span>
          </button>
        ))}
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
                <button key={label} type="button" onClick={action} aria-label={label} className={`${round} bg-white/15 hover:bg-white/30`}>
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
