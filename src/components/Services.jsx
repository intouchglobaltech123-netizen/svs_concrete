import { GoButton } from './GoButton'
import { Picture } from './Picture'
import { useLang } from '../lib/hooks'

const TONES = [
  { card: 'bg-forest text-white', button: 'btn-white' },
  { card: 'bg-concrete text-navy', button: 'btn-dark' },
  { card: 'bg-navy text-white', button: 'btn-red' },
  { card: 'bg-[#cfe0d8] text-navy', button: 'btn-dark' },
]

export function Services({ onEnquire }) {
  const { t } = useLang()
  return (
    <section id="services" className="bg-white pb-20 md:pb-32">
      <div className="wrap">
        <div className="flex flex-wrap items-end justify-between gap-5">
          <h2 className="h-lg max-w-[11ch]">{t.services.title}</h2>
          <p className="max-w-[34ch] text-lg">{t.services.text}</p>
        </div>
        <div className="mt-10 grid gap-4 md:mt-14">
          {t.services.items.map((item, i) => (
            <article
              key={item.id}
              style={{ '--i': i }}
              className={`stack-card zoom grid overflow-hidden rounded-card p-2.5 md:min-h-[min(560px,76vh)] md:grid-cols-2 ${TONES[i].card}`}
            >
              <div className="order-2 flex flex-col justify-between gap-6 p-4 pt-6 md:order-1 md:p-8">
                <h3 className="max-w-[10ch] text-[clamp(32px,4.4vw,68px)]">{item.title}</h3>
                <div>
                  <p className="mb-6 max-w-[38ch] text-lg">{item.text}</p>
                  <GoButton href="#quote" tone={TONES[i].button} onClick={() => onEnquire(item.project)} aria-label={`${t.services.enquire}: ${item.title}`}>
                    {t.services.enquire}
                  </GoButton>
                </div>
              </div>
              <Picture name={item.image} alt={item.alt} sizes="(min-width: 768px) 50vw, 100vw" className="order-1 aspect-4/3 rounded-[20px] md:order-2 md:aspect-auto" />
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
