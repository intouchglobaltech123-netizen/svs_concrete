import { Building2, HardHat, MapPin, Truck } from 'lucide-react'
import { Picture } from './Picture'
import { useLang, useScrollProgress } from '../lib/hooks'

const TILES = [
  { icon: Truck, tone: 'bg-forest text-white' },
  { icon: HardHat, tone: 'bg-sky text-navy' },
  { icon: Building2, tone: 'bg-blue text-white' },
  { icon: MapPin, tone: 'bg-[#d3363d] text-white' },
]

// The introduction darkens word by word as it is scrolled through.
function ReadingText({ text }) {
  const words = text.split(' ')
  const ref = useScrollProgress((p) => {
    const spans = ref.current.children
    for (let i = 0; i < spans.length; i++) {
      spans[i].style.opacity = 0.28 + 0.72 * Math.max(0, Math.min(1, p * (words.length + 6) - i))
    }
  }, 0.85, 0.72)
  return (
    <p ref={ref} className="reading text-[clamp(18px,1.35vw,23px)] leading-[1.65] font-medium tracking-[-0.012em]">
      {words.map((w, i) => <span key={`${w}${i}`}>{w} </span>)}
    </p>
  )
}

export function About() {
  const { t } = useLang()
  return (
    <section id="about" className="sky-mint py-24 md:py-40">
      <div className="wrap">
        <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.25fr)] lg:items-center lg:gap-24">
          <h2 className="h-lg">{t.about.title}</h2>
          <ReadingText key={t.about.text} text={t.about.text} />
        </div>
        <div className="mt-14 grid grid-cols-2 gap-3 md:mt-28 md:gap-4 lg:grid-cols-4 lg:grid-rows-2">
          <Picture name="plant" alt={t.about.imageAlt} sizes="(min-width: 1024px) 50vw, 100vw" className="zoom col-span-2 aspect-4/3 rounded-card lg:row-span-2 lg:aspect-auto lg:min-h-[500px]" />
          {t.about.points.map((point, i) => {
            const { icon: Icon, tone } = TILES[i]
            return (
              <div key={point} className={`flex min-h-[180px] flex-col justify-between rounded-card p-5 md:p-7 ${tone}`}>
                <Icon className="size-9 md:size-11" strokeWidth={1.5} aria-hidden="true" />
                <h3 className="text-[clamp(19px,1.9vw,28px)]">{point}</h3>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
