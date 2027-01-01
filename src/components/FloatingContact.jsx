import { useEffect, useState } from 'react'
import { Phone } from 'lucide-react'
import { WhatsAppIcon } from './WhatsAppIcon'
import { company, waLink } from '../data/company'
import { useLang } from '../lib/hooks'

export function FloatingContact({ greeting }) {
  const { t } = useLang()
  const [atFooter, setAtFooter] = useState(false)

  // The footer has its own call and WhatsApp links, so the buttons step aside there.
  useEffect(() => {
    const io = new IntersectionObserver(([e]) => setAtFooter(e.isIntersecting))
    io.observe(document.getElementById('site-footer'))
    return () => io.disconnect()
  }, [])

  return (
    <div inert={atFooter} className={`floating fixed right-3 bottom-3 z-40 grid gap-2 transition-[opacity,transform] duration-300 md:right-6 md:bottom-6 ${atFooter ? 'translate-y-6 opacity-0' : ''}`}>
      <a
        href={`tel:${company.contacts[0].tel}`}
        aria-label={t.floating.call}
        className="mx-auto grid size-11 place-items-center rounded-full bg-white text-navy shadow-lg transition-transform hover:scale-105"
      >
        <Phone className="size-[18px]" aria-hidden="true" />
      </a>
      <a
        href={waLink(greeting)}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={t.floating.whatsapp}
        className="wa-ring relative isolate grid size-12 md:size-14 place-items-center rounded-full text-white transition-transform hover:scale-105"
      >
        <span className="absolute inset-0 rounded-full bg-[#1fa855] shadow-lg" />
        <WhatsAppIcon className="relative size-7 md:size-8" />
      </a>
    </div>
  )
}
