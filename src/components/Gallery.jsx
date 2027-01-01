import { useEffect, useRef, useState } from 'react'
import { ChevronLeft, ChevronRight, Maximize2, X } from 'lucide-react'
import { useLang } from '../lib/hooks'
import { Picture } from './Picture'

// One screen: a row of upright panels. The chosen one opens wide, the rest wait as slim strips.
// On phones the same pictures become a swipe row.
export function Gallery() {
  const { t } = useLang()
  const [active, setActive] = useState(0)
  const [index, setIndex] = useState(null)
  const dialog = useRef(null)
  const items = t.gallery.items
  const open = index !== null
  const move = (d) => setIndex((i) => (i + d + items.length) % items.length)

  useEffect(() => {
    const el = dialog.current
    if (open && !el.open) el.showModal()
    if (!open && el.open) el.close()
  }, [open])

  return (
    <section id="gallery" className="one-screen sky">
      <div className="wrap">
        <div className="flex flex-col justify-between gap-x-12 gap-y-4 md:flex-row md:items-end">
          <h2 className="h-md max-w-[16ch] md:flex-none">{t.gallery.title}</h2>
          <p className="max-w-[38ch] text-[15px]">{t.gallery.note}</p>
        </div>
        <div className="panels" role="group" aria-label={t.gallery.title}>
          {items.map(([name, title], i) => (
            <button
              key={name}
              type="button"
              className={`panel text-white ${active === i ? 'is-active' : ''}`}
              aria-label={`${t.gallery.open}: ${title}`}
              onPointerEnter={(e) => e.pointerType === 'mouse' && setActive(i)}
              onFocus={() => setActive(i)}
              onClick={() => setIndex(i)}
            >
              <Picture name={name} alt="" sizes="(min-width: 768px) 50vw, 78vw" className="absolute inset-0" />
              <span className="panel-strip">{title}</span>
              <span className="panel-title">
                {title}
                <Maximize2 className="size-5" aria-hidden="true" />
              </span>
            </button>
          ))}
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
