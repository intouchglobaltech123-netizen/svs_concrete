import { useState } from 'react'
import { Phone } from 'lucide-react'
import { GoButton } from './GoButton'
import { company } from '../data/company'
import { useLang, useScrollProgress } from '../lib/hooks'

// "Build your next project": a wide banner. The lorry drives in from the right as you scroll to it.
export function NextProject() {
  const { t } = useLang()
  const c = t.confidence
  const [p, setP] = useState(0)
  const ref = useScrollProgress((now) => setP((was) => Math.max(was, now)), 1, 1.02) // it stays once it has arrived
  const arrive = 1 - (1 - p) ** 3

  return (
    <div ref={ref} className="next">
      <div className="next-panel" aria-hidden="true" />
      <div className="next-copy">
        <h2 className="next-title">{c.title}</h2>
        <p className="mt-5 max-w-[34ch] text-[clamp(17px,1.15vw,21px)] leading-relaxed text-white/95">{c.text}</p>
        <div className="pair mt-7 flex flex-wrap gap-2.5">
          <GoButton href="#quote">{t.hero.quote}</GoButton>
          <a href={`tel:${company.contacts[0].tel}`} className="btn btn-glass">
            <Phone className="size-[18px]" aria-hidden="true" />
            {company.contacts[0].phone}
          </a>
        </div>
      </div>
      <div className="next-lorry">
        <img
          src="./images/lorry-cutout.webp"
          srcSet="./images/lorry-cutout-sm.webp 900w, ./images/lorry-cutout.webp 1748w"
          sizes="(min-width: 1180px) 56vw, 96vw"
          width="1748"
          height="814"
          loading="lazy"
          alt={c.lorryAlt}
          style={{ transform: `translateX(${(1 - arrive) * 62}%)` }}
        />
      </div>
    </div>
  )
}
