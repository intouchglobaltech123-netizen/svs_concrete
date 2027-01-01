import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { Menu, X } from 'lucide-react'
import { LogoMark } from './Logo'
import { GoButton } from './GoButton'
import { useLang } from '../lib/hooks'

const LINKS = ['home', 'about', 'services', 'why', 'gallery', 'contact']

// Follows the section that is crossing the middle of the screen.
function useActiveSection() {
  const [active, setActive] = useState('home')
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: '-45% 0px -54% 0px' },
    )
    ;[...LINKS, 'how-it-works', 'quote', 'projects'].forEach((id) => {
      const el = document.getElementById(id)
      if (el) io.observe(el)
    })
    return () => io.disconnect()
  }, [])
  return active
}

export function Header() {
  const { t, lang, setLang } = useLang()
  const [open, setOpen] = useState(false)
  const active = useActiveSection()
  const list = useRef(null)
  const marker = useRef(null)

  // Slide the highlight behind the current link.
  useLayoutEffect(() => {
    const place = () => {
      const link = list.current?.querySelector(`[data-id="${active}"]`)
      if (!marker.current) return
      marker.current.style.opacity = link ? 1 : 0
      if (!link) return
      marker.current.style.width = `${link.offsetWidth}px`
      marker.current.style.transform = `translateX(${link.offsetLeft}px)`
    }
    place()
    document.fonts?.ready.then(place)
    window.addEventListener('resize', place)
    return () => window.removeEventListener('resize', place)
  }, [active, lang])

  useEffect(() => {
    if (!open) return
    const onKey = (e) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  const language = (
    <div className="nav-lang" role="group" aria-label="Language / மொழி">
      {[['en', 'EN', 'English'], ['ta', 'த', 'தமிழ்']].map(([id, label, name]) => (
        <button key={id} type="button" lang={id} aria-label={name} aria-pressed={lang === id} onClick={() => setLang(id)}>
          {label}
        </button>
      ))}
    </div>
  )

  return (
    <header className="nav">
      <div className="nav-bar">
        <a href="#home" aria-label="SVS Ready Mix Concrete" className="flex items-center gap-3">
          <LogoMark id="nav-logo" tone="light" className="h-9 w-auto" />
          <span className="nav-name wordmark">
            SVS READY MIX
            <br />
            CONCRETE
          </span>
        </a>
        <nav aria-label={t.menu} className="hidden lg:block">
          <ul ref={list} className="relative flex">
            <li ref={marker} className="nav-marker" aria-hidden="true" />
            {LINKS.map((id) => (
              <li key={id}>
                <a href={`#${id}`} data-id={id} aria-current={active === id ? 'true' : undefined} className="nav-link">
                  {t.nav[id]}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <div className="flex items-center gap-2">
          {language}
          <a href="#quote" className="nav-quote">{t.quoteShort}</a>
          <button
            type="button"
            className="grid size-11 place-items-center rounded-full bg-white text-navy lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? t.close : t.menu}
            onClick={() => setOpen(!open)}
          >
            {open ? <X className="size-5" aria-hidden="true" /> : <Menu className="size-5" aria-hidden="true" />}
          </button>
        </div>
      </div>
      <nav
        id="mobile-nav"
        aria-label={t.menu}
        inert={!open}
        className={`mt-2 origin-top rounded-[26px] bg-forest p-6 text-white shadow-2xl transition-[transform,opacity,visibility] duration-300 lg:hidden ${open ? 'visible' : 'invisible -translate-y-3 scale-95 opacity-0'}`}
      >
        <ul>
          {LINKS.map((id) => (
            <li key={id} className="border-b border-white/20">
              <a href={`#${id}`} onClick={() => setOpen(false)} className="block py-3 text-[26px] leading-tight font-semibold tracking-[-0.03em]">
                {t.nav[id]}
              </a>
            </li>
          ))}
        </ul>
        <GoButton href="#quote" onClick={() => setOpen(false)} className="mt-5 w-full justify-between!">{t.hero.quote}</GoButton>
      </nav>
    </header>
  )
}
