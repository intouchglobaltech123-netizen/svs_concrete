import { useEffect, useRef, useState } from 'react'
import { WhatsAppIcon } from './WhatsAppIcon'
import { waLink } from '../data/company'
import { useLang } from '../lib/hooks'

// Shown after a form is checked. It never claims the enquiry was sent: only WhatsApp can send it.
export function WhatsAppReady({ message, onEdit }) {
  const { t } = useLang()
  const heading = useRef(null)
  const [copied, setCopied] = useState(false)

  useEffect(() => heading.current?.focus(), [])

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(message)
      setCopied(true)
    } catch {
      setCopied(false)
    }
  }

  return (
    <div>
      <h3 ref={heading} tabIndex={-1} className="text-[28px] outline-none">{t.quote.ready}</h3>
      <p className="mt-2">{t.quote.readyText}</p>
      <pre className="mt-5 max-h-56 overflow-auto rounded-[20px] bg-white/70 p-5 font-sans text-[16px] leading-relaxed whitespace-pre-wrap">{message}</pre>
      <div className="mt-5 flex flex-wrap gap-3">
        <a href={waLink(message)} target="_blank" rel="noopener noreferrer" className="btn btn-dark">
          <WhatsAppIcon />
          {t.quote.open}
        </a>
        <button type="button" onClick={copy} className="btn bg-white/70 text-navy hover:bg-white">
          {copied ? t.quote.copied : t.quote.copy}
        </button>
        <button type="button" onClick={onEdit} className="min-h-12 px-3 font-semibold underline underline-offset-4">
          {t.quote.edit}
        </button>
      </div>
    </div>
  )
}
