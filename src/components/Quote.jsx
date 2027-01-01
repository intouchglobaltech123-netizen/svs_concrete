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
    <section id="quote" className="one-screen mint-sky">
      <div className="wrap">
        <div className="flex flex-col justify-between gap-x-12 gap-y-3 md:flex-row md:items-end">
          <h2 className="h-md md:flex-none">{q.title}</h2>
          <p className="max-w-[40ch] text-[15px]">{q.text}</p>
        </div>
        <div className="mt-5 grid gap-3 lg:grid-cols-[minmax(0,2.2fr)_minmax(0,1fr)]">
          <div className="rounded-card bg-sky p-5 md:p-[clamp(22px,3.2svh,36px)]">
            {message ? (
              <WhatsAppReady message={message} onEdit={() => setMessage(null)} />
            ) : (
              <form onSubmit={submit} noValidate className="compact roomy grid gap-x-4 sm:grid-cols-6">
                <Field id="q-name" label={q.name} error={err('name')} className="sm:col-span-2">
                  {(p) => <input {...p} type="text" autoComplete="name" value={values.name} onChange={set('name')} />}
                </Field>
                <Field id="q-phone" label={q.phone} error={err('phone')} className="sm:col-span-2">
                  {(p) => <input {...p} type="tel" inputMode="tel" autoComplete="tel" value={values.phone} onChange={set('phone')} />}
                </Field>
                <Field id="q-date" label={q.date} error={err('date')} className="sm:col-span-2">
                  {(p) => <input {...p} type="date" min={todayLocal()} value={values.date} onChange={set('date')} />}
                </Field>
                <Chips id="q-project" label={q.project} error={err('project')} options={Object.entries(q.projects)} value={values.project} onChange={set('project')} className="sm:col-span-4" />
                <Field id="q-qty" label={q.qty} error={err('qty')} className="sm:col-span-2">
                  {(p) => <input {...p} type="number" inputMode="decimal" min="0" step="any" value={values.qty} onChange={set('qty')} />}
                </Field>
                <Chips id="q-grade" label={q.grade} error={err('grade')} options={[...GRADES.map((g) => [g, g]), [UNSURE, q.unsure]]} value={values.grade} onChange={set('grade')} className="sm:col-span-6" />
                <Field id="q-location" label={q.location} error={err('location')} className="sm:col-span-3">
                  {(p) => (
                    <>
                      <input {...p} type="text" list="q-towns" autoComplete="off" value={values.location} onChange={set('location')} />
                      <datalist id="q-towns">{content.en.area.towns.map((town) => <option key={town} value={town} />)}</datalist>
                    </>
                  )}
                </Field>
                <Field id="q-notes" label={q.notes} hint={q.optional} className="sm:col-span-3">
                  {(p) => <input {...p} type="text" value={values.notes} onChange={set('notes')} />}
                </Field>
                <button type="submit" className="btn btn-red sm:col-span-6 sm:justify-self-start">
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
    </section>
  )
}
