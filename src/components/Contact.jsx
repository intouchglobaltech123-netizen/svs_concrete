import { useState } from 'react'
import { Mail, MapPin, Navigation, Phone } from 'lucide-react'
import { Field } from './Field'
import { LogoMark } from './Logo'
import { WhatsAppIcon } from './WhatsAppIcon'
import { WhatsAppReady } from './WhatsAppReady'
import { company, mapsDirections, mapsEmbed, waLink } from '../data/company'
import { isIndianMobile, useDraft, useLang } from '../lib/hooks'

// The Google map is on by default. A preview host that blocks embedded sites can build with VITE_MAP_EMBED=off.
const SHOW_MAP = import.meta.env.VITE_MAP_EMBED !== 'off'

function ContactForm() {
  const { t } = useLang()
  const [v, setV] = useDraft('svs-contact', { name: '', phone: '', message: '' })
  const [errors, setErrors] = useState({})
  const [message, setMessage] = useState(null)
  const set = (k) => (e) => {
    setV({ ...v, [k]: e.target.value })
    setErrors({ ...errors, [k]: undefined })
  }
  const submit = (e) => {
    e.preventDefault()
    const found = {}
    if (v.name.trim().length < 2) found.name = true
    if (!isIndianMobile(v.phone)) found.phone = true
    if (v.message.trim().length < 3) found.message = true
    setErrors(found)
    const first = Object.keys(found)[0]
    if (first) {
      document.getElementById(`c-${first}`)?.focus()
      return
    }
    const text = `Hello SVS Ready Mix Concrete.\n\n${v.message.trim()}\n\nName: ${v.name.trim()}\nMobile: ${v.phone.trim()}`
    window.open(waLink(text), '_blank', 'noopener')
    setMessage(text)
  }
  if (message) return <WhatsAppReady message={message} onEdit={() => setMessage(null)} />
  return (
    <form onSubmit={submit} noValidate className="grid gap-5 sm:grid-cols-2">
      <h3 className="text-[34px] sm:col-span-2">{t.contact.formTitle}</h3>
      <Field id="c-name" label={t.quote.name} error={errors.name && t.quote.errors.name}>
        {(p) => <input {...p} type="text" autoComplete="name" value={v.name} onChange={set('name')} />}
      </Field>
      <Field id="c-phone" label={t.quote.phone} error={errors.phone && t.quote.errors.phone}>
        {(p) => <input {...p} type="tel" inputMode="tel" autoComplete="tel" value={v.phone} onChange={set('phone')} />}
      </Field>
      <Field id="c-message" label={t.contact.message} error={errors.message && t.quote.errors.message} className="sm:col-span-2">
        {(p) => <textarea {...p} rows="4" value={v.message} onChange={set('message')} />}
      </Field>
      <button type="submit" className="btn btn-dark min-h-14! sm:col-span-2 sm:justify-self-start">
        <WhatsAppIcon />
        {t.contact.submit}
      </button>
    </form>
  )
}

function Location() {
  const { t } = useLang()
  const directions = (
    <a href={mapsDirections} target="_blank" rel="noopener noreferrer" className="btn btn-red">
      <Navigation className="size-5" aria-hidden="true" />
      {t.contact.directions}
    </a>
  )
  return (
    <div className="px-2.5 pb-2.5">
      <div className="relative min-h-[300px] overflow-hidden rounded-[36px] bg-concrete md:min-h-[420px]">
        {SHOW_MAP ? (
          <iframe src={mapsEmbed} title={t.contact.mapTitle} loading="lazy" referrerPolicy="no-referrer-when-downgrade" className="absolute inset-0 size-full border-0" />
        ) : (
          <LogoMark className="absolute -right-[4%] -bottom-[18%] h-[120%] w-auto opacity-15" />
        )}
        <div className="absolute bottom-3 left-3 max-w-[340px] rounded-card bg-white p-6 shadow-lg md:bottom-6 md:left-6">
          <p className="mb-5 text-[23px] leading-tight font-semibold tracking-[-0.03em]">{t.contact.mapNear}</p>
          {directions}
        </div>
      </div>
    </div>
  )
}

export function Contact() {
  const { t, lang } = useLang()
  return (
    <section id="contact" className="bg-white pt-20 md:pt-32">
      <div className="wrap pb-16 md:pb-24">
        <h2 className="h-lg">{t.contact.title}</h2>
        <ul className="mt-8 md:mt-12">
          {company.contacts.map((c) => (
            <li key={c.tel} className="flex flex-wrap items-center gap-x-8 gap-y-3 border-t border-navy/25 py-5 md:py-7">
              <p className="w-full text-lg font-semibold md:w-32">{lang === 'ta' ? c.nameTa : c.name}</p>
              <a href={`tel:${c.tel}`} className="mr-auto text-[clamp(31px,6.6vw,104px)] leading-none font-semibold tracking-[-0.05em] whitespace-nowrap transition-colors hover:text-forest">{c.phone}</a>
              <span className="flex gap-2">
                <a href={`tel:${c.tel}`} aria-label={`${t.contact.call} ${c.name}`} className="grid size-14 place-items-center rounded-full bg-navy text-white transition-colors hover:bg-forest">
                  <Phone className="size-5" aria-hidden="true" />
                </a>
                <a href={`https://wa.me/${c.tel.slice(1)}`} target="_blank" rel="noopener noreferrer" aria-label={`WhatsApp ${c.name}`} className="grid size-14 place-items-center rounded-full bg-[#128040] text-white transition-colors hover:bg-[#0e6a35]">
                  <WhatsAppIcon className="size-6" />
                </a>
              </span>
            </li>
          ))}
        </ul>
        <div className="grid gap-10 border-t border-navy/25 pt-10 lg:grid-cols-2 lg:gap-16">
          <div className="grid content-start gap-7 text-lg">
            <a href={`mailto:${company.email}`} className="flex gap-4 font-semibold break-all underline-offset-4 hover:text-forest hover:underline">
              <Mail className="mt-0.5 size-6 flex-none" strokeWidth={1.6} aria-hidden="true" />
              {company.email}
            </a>
            <address className="flex gap-4 not-italic">
              <MapPin className="mt-0.5 size-6 flex-none" strokeWidth={1.6} aria-hidden="true" />
              <span>
                <strong className="font-semibold">{company.name}</strong>
                {company.address.map((line) => <span key={line} className="block">{line}</span>)}
              </span>
            </address>
            <p className="pl-10"><span className="font-semibold">GSTIN:</span> {company.gstin}</p>
          </div>
          <div className="rounded-card bg-white p-0"><ContactForm /></div>
        </div>
      </div>
      <Location />
    </section>
  )
}
