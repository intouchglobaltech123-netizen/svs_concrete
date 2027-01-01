import { BadgeCheck, CalendarClock, Handshake, House, MapPinned, PhoneCall } from 'lucide-react'
import { Picture } from './Picture'
import { useLang } from '../lib/hooks'

const ICONS = [BadgeCheck, CalendarClock, PhoneCall, MapPinned, House, Handshake]

export function Why() {
  const { t } = useLang()
  return (
    <section id="why" className="px-2.5">
      <div className="rounded-[36px] bg-forest py-16 text-white md:py-24">
        <div className="wrap grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] lg:gap-16">
          <div>
            <div className="lg:sticky lg:top-20">
              <h2 className="h-lg">{t.why.title}</h2>
              <Picture name="drum" alt={t.why.imageAlt} sizes="(min-width: 1024px) 45vw, 100vw" className="zoom mt-8 aspect-3/2 rounded-card" />
            </div>
          </div>
          <ul className="lg:pt-2">
            {t.why.items.map(([title, text], i) => {
              const Icon = ICONS[i]
              return (
                <li key={title} className="group grid grid-cols-[minmax(0,1fr)_44px] items-start gap-5 border-b border-white/25 py-6 first:border-t md:py-8">
                  <div>
                    <h3 className="text-[clamp(23px,2.5vw,38px)] transition-transform duration-500 group-hover:translate-x-2">{title}</h3>
                    <p className="mt-2 text-white/90">{text}</p>
                  </div>
                  <Icon className="mt-1 size-9 justify-self-end transition-transform duration-500 group-hover:scale-125" strokeWidth={1.4} aria-hidden="true" />
                </li>
              )
            })}
          </ul>
        </div>
      </div>
    </section>
  )
}
