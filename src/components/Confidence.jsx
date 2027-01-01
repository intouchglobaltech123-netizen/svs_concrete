import { Download, Phone } from 'lucide-react'
import { GoButton } from './GoButton'
import { Picture } from './Picture'
import { WhatsAppIcon } from './WhatsAppIcon'
import { company, waLink } from '../data/company'
import { useLang } from '../lib/hooks'

export function Confidence() {
  const { t } = useLang()
  const c = t.confidence
  const wa = (message, label, tone = 'btn-dark') => (
    <a href={waLink(message)} target="_blank" rel="noopener noreferrer" className={`btn ${tone}`}>
      <WhatsAppIcon />
      {label}
    </a>
  )
  return (
    <section id="projects" className="sky pb-24 md:pb-32">
      <div>
        <div className="relative grid min-h-[min(760px,92svh)] items-end overflow-hidden text-white">
          <Picture name="foundation" alt="" className="absolute inset-0" />
          <div className="absolute inset-0 bg-linear-to-t from-navy via-navy/60 to-navy/0" />
          <div className="wrap relative pt-60 pb-10 md:pb-14">
            <h2 className="h-xl max-w-[12ch]">{c.title}</h2>
            <div className="mt-7 flex flex-wrap items-end justify-between gap-6">
              <p className="max-w-[44ch] text-lg">{c.text}</p>
              <div className="flex flex-wrap gap-2.5">
                <GoButton href="#quote">{t.hero.quote}</GoButton>
                <a href={`tel:${company.contacts[0].tel}`} className="btn btn-glass">
                  <Phone className="size-[18px]" aria-hidden="true" />
                  {company.contacts[0].phone}
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
      {company.testimonials.length > 0 && (
        <div className="wrap grid gap-8 pt-14 md:grid-cols-2">
          {company.testimonials.map((item) => (
            <blockquote key={item.name + item.project} className="m-0 text-xl">
              <p>{item.quote}</p>
              <footer className="mt-3 text-base font-semibold">{item.name}, {item.project}</footer>
            </blockquote>
          ))}
        </div>
      )}
      <div className="wrap grid gap-4 pt-16 md:pt-24 md:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)]">
        <div className="flex flex-col items-start justify-between gap-8 rounded-card bg-sky p-6 md:min-h-[300px] md:p-9">
          <div>
            <h3 className="text-[clamp(28px,3.2vw,48px)]">{c.photoTitle}</h3>
            <p className="mt-3 max-w-[48ch] text-lg">{c.photoText}</p>
          </div>
          {wa(c.photoMessage, c.photoButton)}
        </div>
        <div className="flex flex-col items-start justify-between gap-8 rounded-card bg-forest text-white p-6 md:p-9">
          <div>
            <h3 className="text-[clamp(28px,3.2vw,48px)]">{c.profileTitle}</h3>
            <p className="mt-3 text-lg">{c.profileText}</p>
          </div>
          {company.profilePdf ? (
            <a href={company.profilePdf} download className="btn btn-white">
              <Download className="size-5" aria-hidden="true" />
              {c.profileDownload}
            </a>
          ) : (
            wa(c.profileMessage, c.profileAsk, 'btn-white')
          )}
        </div>
      </div>
    </section>
  )
}
