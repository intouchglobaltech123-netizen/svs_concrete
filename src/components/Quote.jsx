import { useState } from 'react'
import { Chips, Field } from './Field'
import { SlabCalculator } from './SlabCalculator'
import { WhatsAppIcon } from './WhatsAppIcon'
import { WhatsAppReady } from './WhatsAppReady'
import { waLink } from '../data/company'
import { GRADES, content } from '../data/content'
import { isIndianMobile, todayLocal, useLang } from '../lib/hooks'

export const EMPTY_QUOTE = { name: '', phone: '', project: '', grade: '', qty: '', location: '', date: '', notes: '' }

const niceDate = (iso) => iso.split('-').reverse().join('-')

function buildMessage(v) {
  const lines = [
    'Hello SVS Ready Mix Concrete, I would like a quotation.',
    '',
    `Name: ${v.name.trim()}`,
    `Mobile: ${v.phone.trim()}`,
    `Project type: ${v.project}`,
    `Concrete grade: ${v.grade}`,
    `Approx. quantity: ${v.qty} m³`,
    `Site location: ${v.location.trim()}`,
    `Delivery date: ${niceDate(v.date)}`,
  ]
  if (v.notes.trim()) lines.push(`Additional requirements: ${v.notes.trim()}`)
  return lines.join('\n')
}

const UNSURE = 'Not sure, please advise'

export function Quote({ values, setValues }) {
  const { t } = useLang()
  const q = t.quote
  const [errors, setErrors] = useState({})
  const [message, setMessage] = useState(null)

  const set = (k) => (e) => {
    setValues((v) => ({ ...v, [k]: e.target.value }))
    if (errors[k]) setErrors({ ...errors, [k]: undefined })
  }

  const pickTown = (location) => {
    setValues((v) => ({ ...v, location }))
    setErrors((e) => ({ ...e, location: undefined }))
  }

  const submit = (e) => {
    e.preventDefault()
    const found = {}
    if (values.name.trim().length < 2) found.name = 'name'
    if (!isIndianMobile(values.phone)) found.phone = 'phone'
    if (!values.project) found.project = 'project'
    if (!values.grade) found.grade = 'grade'
    if (!(parseFloat(values.qty) > 0)) found.qty = 'qty'
    if (values.location.trim().length < 3) found.location = 'location'
    if (!values.date || values.date < todayLocal()) found.date = 'date'
    setErrors(found)
    const first = Object.keys(found)[0]
    if (first) {
      document.getElementById(`q-${first}`)?.focus()
      return
    }
    const text = buildMessage(values)
    window.open(waLink(text), '_blank', 'noopener')
    setMessage(text)
  }

  const err = (k) => errors[k] && q.errors[errors[k]]

  return (
    <section id="quote" className="px-2.5">
      <div className="rounded-[36px] bg-navy py-16 md:py-24">
        <div className="wrap">
          <div className="flex flex-wrap items-end justify-between gap-5 text-white">
            <h2 className="h-lg max-w-[11ch]">{q.title}</h2>
            <p className="max-w-[38ch] text-lg">{q.text}</p>
          </div>
          <div className="mt-10 grid gap-4 md:mt-14 lg:grid-cols-[minmax(0,1.75fr)_minmax(0,1fr)]">
            <div className="rounded-card bg-white p-5 sm:p-8">
              {message ? (
                <WhatsAppReady message={message} onEdit={() => setMessage(null)} />
              ) : (
                <form onSubmit={submit} noValidate className="grid gap-x-4 gap-y-6 sm:grid-cols-2">
                  <Field id="q-name" label={q.name} error={err('name')}>
                    {(p) => <input {...p} type="text" autoComplete="name" value={values.name} onChange={set('name')} />}
                  </Field>
                  <Field id="q-phone" label={q.phone} error={err('phone')}>
                    {(p) => <input {...p} type="tel" inputMode="tel" autoComplete="tel" value={values.phone} onChange={set('phone')} />}
                  </Field>
                  <Chips id="q-project" label={q.project} error={err('project')} options={Object.entries(q.projects)} value={values.project} onChange={set('project')} className="sm:col-span-2" />
                  <Chips id="q-grade" label={q.grade} error={err('grade')} options={[...GRADES.map((g) => [g, g]), [UNSURE, q.unsure]]} value={values.grade} onChange={set('grade')} className="sm:col-span-2" />
                  <Field id="q-qty" label={q.qty} error={err('qty')}>
                    {(p) => <input {...p} type="number" inputMode="decimal" min="0" step="any" value={values.qty} onChange={set('qty')} />}
                  </Field>
                  <Field id="q-date" label={q.date} error={err('date')}>
                    {(p) => <input {...p} type="date" min={todayLocal()} value={values.date} onChange={set('date')} />}
                  </Field>
                  <div className="sm:col-span-2">
                    <Field id="q-location" label={q.location} error={err('location')}>
                      {(p) => <input {...p} type="text" autoComplete="street-address" value={values.location} onChange={set('location')} />}
                    </Field>
                    <div className="mt-2.5 flex flex-wrap gap-2">
                      {t.area.towns.map((town, i) => (
                        <button key={town} type="button" onClick={() => pickTown(content.en.area.towns[i])} className="min-h-11 rounded-full bg-concrete px-4 text-[15px] font-semibold transition-colors hover:bg-forest hover:text-white">
                          {town}
                        </button>
                      ))}
                    </div>
                    <p className="mt-2.5 text-[15px]">{t.area.text}</p>
                  </div>
                  <Field id="q-notes" label={q.notes} hint={q.optional} className="sm:col-span-2">
                    {(p) => <textarea {...p} rows="3" value={values.notes} onChange={set('notes')} />}
                  </Field>
                  <button type="submit" className="btn btn-red min-h-14! sm:col-span-2 sm:justify-self-start sm:px-8!">
                    <WhatsAppIcon />
                    {q.submit}
                  </button>
                </form>
              )}
            </div>
            <SlabCalculator
              onUse={(qty) => {
                setValues((v) => ({ ...v, qty }))
                setErrors((e) => ({ ...e, qty: undefined }))
                setMessage(null)
              }}
            />
          </div>
        </div>
      </div>
    </section>
  )
}
