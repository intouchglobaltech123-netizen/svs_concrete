import { useState } from 'react'
import { Phone } from 'lucide-react'
import { GoButton } from './GoButton'
import { Picture } from './Picture'
import { company } from '../data/company'
import { useLang, useScrollProgress } from '../lib/hooks'

// "Build your next project" as a concrete frame. The foundation lands first, then each floor is set on top as you scroll.
export function Tower() {
  const { t } = useLang()
  const c = t.confidence
  const [p, setP] = useState(0)
  const ref = useScrollProgress((now) => setP((was) => Math.max(was, now)), 0.9, 1.08) // floors stay once landed
  const [top, middle, base] = c.lines
  const set = (floor) => (p >= floor * 0.2 + 0.02 ? 'is-set' : '')

  return (
    <div ref={ref} className="tower">
      <h2 className="sr-only">{c.title}</h2>
      <div className={`floor slab slab-top ${set(4)}`} aria-hidden="true">{top}</div>
      <div className={`floor storey storey-top ${set(3)}`}>
        {['house', 'commercial', 'infra'].map((name) => (
          <div key={name} className="bay"><Picture name={name} alt="" sizes="30vw" className="absolute inset-0" /></div>
        ))}
      </div>
      <div className={`floor slab slab-middle ${set(2)}`} aria-hidden="true">{middle}</div>
      <div className={`floor storey storey-base ${set(1)}`}>
        <div className="bay bay-open"><p className="max-w-[34ch] text-[clamp(16px,1.25vw,20px)] leading-snug font-medium">{c.text}</p></div>
        <div className="bay bay-lorry"><Picture name="truck" alt="" sizes="30vw" className="absolute inset-0" /></div>
        <div className="bay bay-open">
          <GoButton href="#quote" className="whitespace-nowrap">{t.hero.quote}</GoButton>
          <a href={`tel:${company.contacts[0].tel}`} className="btn btn-dark whitespace-nowrap">
            <Phone className="size-[18px]" aria-hidden="true" />
            {company.contacts[0].phone}
          </a>
        </div>
      </div>
      <div className={`floor slab slab-base ${set(0)}`} aria-hidden="true">{base}</div>
    </div>
  )
}
