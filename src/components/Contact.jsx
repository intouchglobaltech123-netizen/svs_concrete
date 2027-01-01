import { useState } from 'react'
import { Mail, MapPin, Navigation, Phone, SendHorizontal } from 'lucide-react'
import { Field } from './Field'
import { LogoMark } from './Logo'
import { WhatsAppIcon } from './WhatsAppIcon'
import { WhatsAppReady } from './WhatsAppReady'
import { company, mapsDirections, mapsEmbed, waLink } from '../data/company'
import { isIndianMobile, useDraft, useLang } from '../lib/hooks'

// The Google map is on by default. A preview host that blocks embedded sites can build with VITE_MAP_EMBED=off.
const SHOW_MAP = import.meta.env.VITE_MAP_EMBED !== 'off'

// The message form, laid out like the chat it opens.
function Chat() {
  const { t } = useLang()
  const c = t.contact
  const [v, setV] = useDraft('svs-contact', { name: '', phone: '', message: '' })
  const [errors, setErrors] = useState({})
  const [message, setMessage] = useState(null)

  const put = (k, value) => {
    setV((old) => ({ ...old, [k]: value }))
    setErrors((old) => ({ ...old, [k]: undefined }))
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

  return (
    <div className="chat">
      <div className="chat-head">
        <span className="grid size-12 place-items-center rounded-full bg-white"><LogoMark className="h-7 w-auto" /></span>
        <div>
          <p className="font-semibold">{company.shortName}</p>
          <p className="text-[14px] text-white/85">{c.chatNote}</p>
        </div>
        <WhatsAppIcon className="ml-auto size-7" />
      </div>
      {message ? (
        <div className="chat-ready"><WhatsAppReady message={message} onEdit={() => setMessage(null)} /></div>
      ) : (
        <>
          <div className="chat-body">
            <p className="bubble">{c.hello}</p>
            <div className="topics flex flex-wrap gap-2">
              {c.topics.map((topic) => (
                <button key={topic} type="button" className="topic" onClick={() => put('message', topic)}>{topic}</button>
              ))}
            </div>
            <p className="bubble max-md:hidden">{c.ask}</p>
            <p className={`bubble mine ${v.message.trim() ? '' : 'opacity-70 max-md:hidden'}`} aria-live="off">{v.message.trim() || c.draft}</p>
          </div>
          <form onSubmit={submit} noValidate className="chat-form compact">
            <Field id="c-name" label={t.quote.name} error={errors.name && t.quote.errors.name}>
              {(p) => <input {...p} type="text" autoComplete="name" value={v.name} onChange={(e) => put('name', e.target.value)} />}
            </Field>
            <Field id="c-phone" label={t.quote.phone} error={errors.phone && t.quote.errors.phone}>
              {(p) => <input {...p} type="tel" inputMode="tel" autoComplete="tel" value={v.phone} onChange={(e) => put('phone', e.target.value)} />}
            </Field>
            <Field id="c-message" label={c.message} error={errors.message && t.quote.errors.message} className="sm:col-span-2">
              {(p) => (
                <div className="flex gap-2">
                  <input {...p} type="text" value={v.message} onChange={(e) => put('message', e.target.value)} />
                  <button type="submit" aria-label={c.submit} title={c.submit} className="grid size-[46px] flex-none place-items-center rounded-full bg-[#d3363d] text-white transition-colors hover:bg-[#b92a31]">
                    <SendHorizontal className="size-5" aria-hidden="true" />
                  </button>
                </div>
              )}
            </Field>
          </form>
        </>
      )}
    </div>
  )
}

export function Contact() {
  const { t, lang } = useLang()
  const c = t.contact
  return (
    <section id="contact" className="contact text-white">
      <div className="contact-grid wrap grid gap-10 pt-26 pb-16 md:pt-26 md:pb-14 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.12fr)] lg:gap-12 xl:gap-16">
        <div className="flex flex-col">
          <h2 className="h-lg">{c.title}</h2>
          <ul className="people mt-6 grid gap-3">
            {company.contacts.map((person) => {
              const name = lang === 'ta' ? person.nameTa : person.name
              return (
                <li key={person.tel} className="person">
                  <a href={`tel:${person.tel}`} className="min-w-0 flex-1" aria-label={`${c.call} ${name}, ${person.phone}`}>
                    <span className="block text-[15px] text-white/85">{name}</span>
                    <span className="person-number block leading-tight font-semibold tracking-[-0.035em] whitespace-nowrap">{person.phone}</span>
                  </a>
                  <a href={`tel:${person.tel}`} aria-label={`${c.call} ${name}`} className="round bg-white text-navy hover:bg-sky"><Phone className="size-5" aria-hidden="true" /></a>
                  <a href={`https://wa.me/${person.tel.slice(1)}`} target="_blank" rel="noopener noreferrer" aria-label={`WhatsApp ${name}`} className="round bg-[#128040] text-white hover:bg-[#0e6a35]"><WhatsAppIcon className="size-6" /></a>
                </li>
              )
            })}
          </ul>
          <div className="mt-3 flex flex-1 flex-col overflow-hidden rounded-card bg-white/10">
            <div className="relative min-h-[170px] flex-1 bg-forest-deep">
              {SHOW_MAP ? (
                <iframe src={mapsEmbed} title={c.mapTitle} loading="lazy" referrerPolicy="no-referrer-when-downgrade" className="absolute inset-0 size-full border-0" />
              ) : (
                <LogoMark tone="light" className="absolute inset-0 m-auto h-20 w-auto opacity-40" />
              )}
            </div>
            <div className="place p-5 text-[15px]">
              <address className="flex gap-3 not-italic">
                <MapPin className="mt-0.5 size-5 flex-none" aria-hidden="true" />
                <span>{company.address.join(' ')}</span>
              </address>
              <a href={mapsDirections} target="_blank" rel="noopener noreferrer" className="btn btn-white mt-4 min-h-11! px-5! text-[15px]!">
                <Navigation className="size-4" aria-hidden="true" />
                {c.directions}
              </a>
            </div>
          </div>
          <p className="contact-ids mt-5 flex flex-wrap gap-x-8 gap-y-2 text-[15px]">
            <a href={`mailto:${company.email}`} className="flex items-center gap-2 font-semibold break-all underline-offset-4 hover:underline">
              <Mail className="size-5 flex-none" aria-hidden="true" />
              {company.email}
            </a>
            <span>GSTIN: {company.gstin}</span>
          </p>
        </div>
        <Chat />
      </div>
    </section>
  )
}
