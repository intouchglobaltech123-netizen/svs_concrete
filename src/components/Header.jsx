import { useEffect, useRef, useState } from 'react'
import { Menu, X } from 'lucide-react'
import { LogoMark } from './Logo'
import { GoButton } from './GoButton'
import { useLang } from '../lib/hooks'

const LINKS = ['about', 'services', 'why', 'gallery', 'contact']

export function Header() {
  const { t, lang, setLang } = useLang()
  const [open, setOpen] = useState(false)
  const [hidden, setHidden] = useState(false)
  const lastY = useRef(0)

  // Tuck the bar away on the way down, bring it back on the way up.
  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY
      if (Math.abs(y - lastY.current) < 8) return
      setHidden(y > lastY.current && y > 240)
      lastY.current = y
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (!open) return
    const onKey = (e) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  const other = lang === 'en' ? 'ta' : 'en'
  return (
    <header className={`nav w-[calc(100vw-20px)] max-w-[420px] md:w-fit md:max-w-none ${hidden && !open ? 'is-hidden' : ''}`}>
      <div className="nav-bar flex h-11 items-center rounded-full pr-1 pl-3 text-[14px] font-semibold whitespace-nowrap">
        <a href="#home" aria-label="SVS Ready Mix Concrete" className="mr-auto flex h-11 items-center gap-2 pr-3">
          <LogoMark id="nav-logo" className="h-7 w-auto" />
          <span className="wordmark text-[9px] whitespace-nowrap text-card-navy md:hidden xl:inline">SVS READY MIX CONCRETE</span>
        </a>
        <nav aria-label={t.menu} className="hidden md:block">
          <ul className="flex">
            {LINKS.map((id) => (
              <li key={id}>
                <a href={`#${id}`} className="flex h-11 items-center px-2.5 transition-colors hover:text-forest hover:underline hover:decoration-2 hover:underline-offset-[6px]">
                  {t.nav[id]}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <button type="button" lang={other} onClick={() => setLang(other)} className="h-11 px-3 hover:text-forest" aria-label={other === 'ta' ? 'தமிழில் பார்க்க' : 'View in English'}>
          {other === 'ta' ? 'தமிழ்' : 'EN'}
        </button>
        <a href="#quote" className="hidden h-9 items-center rounded-full bg-forest px-4 text-white transition-colors hover:bg-navy md:flex">{t.quoteShort}</a>
        <button
          type="button"
          className="grid size-9 place-items-center rounded-full bg-navy text-white md:hidden"
          aria-expanded={open}
          aria-controls="mobile-nav"
          aria-label={open ? t.close : t.menu}
          onClick={() => setOpen(!open)}
        >
          {open ? <X className="size-5" aria-hidden="true" /> : <Menu className="size-5" aria-hidden="true" />}
        </button>
      </div>
      <nav
        id="mobile-nav"
        aria-label={t.menu}
        inert={!open}
        className={`mt-2 origin-top rounded-[26px] bg-white p-5 shadow-2xl transition-[transform,opacity,visibility] duration-300 md:hidden ${open ? 'visible' : 'invisible -translate-y-3 scale-95 opacity-0'}`}
      >
        <ul>
          {LINKS.map((id) => (
            <li key={id}>
              <a href={`#${id}`} onClick={() => setOpen(false)} className="block py-2.5 text-[28px] leading-tight font-semibold tracking-[-0.03em]">
                {t.nav[id]}
              </a>
            </li>
          ))}
        </ul>
        <GoButton href="#quote" onClick={() => setOpen(false)} className="mt-4 w-full justify-between!">{t.hero.quote}</GoButton>
      </nav>
    </header>
  )
}
