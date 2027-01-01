import { useState } from 'react'
import { CalendarCheck, FileText, MessagesSquare, Send } from 'lucide-react'
import { MiniTruck } from './MiniTruck'
import { useLang, useScrollProgress } from '../lib/hooks'

const ICONS = [Send, MessagesSquare, FileText, CalendarCheck]

export function Steps() {
  const { t } = useLang()
  const [p, setP] = useState(0)
  const road = useScrollProgress(setP, 0.95, 0.72)
  return (
    <section id="how-it-works" className="sky-mint overflow-x-clip py-24 md:py-32">
      <div className="wrap">
        <h2 className="h-lg">{t.steps.title}</h2>
        {/* The lorry drives past each step as the section moves up the screen. */}
        <div ref={road}>
          <div className="relative mt-4 hidden h-24 lg:block" aria-hidden="true">
            <div className="absolute inset-x-0 bottom-0 mr-[190px]">
              <div style={{ transform: `translateX(${p * 100}%)` }}>
                <MiniTruck className="w-[190px]" distance={p * 1900} />
              </div>
            </div>
          </div>
          <ol className="steps mt-8 grid gap-3 sm:grid-cols-2 lg:mt-0 lg:grid-cols-4 lg:gap-4">
            {t.steps.items.map(([title, text], i) => {
              const Icon = ICONS[i]
              const on = p >= i / 4 + 0.05
              return (
                <li key={title} className={`flex min-h-[230px] flex-col justify-between rounded-card p-6 transition-colors duration-500 lg:min-h-[290px] ${on ? 'bg-blue text-white' : 'bg-sky text-navy'}`}>
                  <div className="flex items-start justify-between">
                    <span className="text-[64px] leading-[0.8] font-semibold tracking-[-0.05em]">{i + 1}</span>
                    <Icon className="size-7" strokeWidth={1.5} aria-hidden="true" />
                  </div>
                  <div>
                    <h3 className="text-[25px]">{title}</h3>
                    <p className="mt-2">{text}</p>
                  </div>
                </li>
              )
            })}
          </ol>
        </div>
      </div>
    </section>
  )
}
