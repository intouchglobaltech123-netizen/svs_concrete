import { Mail, MapPin, Phone } from 'lucide-react'
import { MiniTruck } from './MiniTruck'
import { WhatsAppIcon } from './WhatsAppIcon'
import { company, mapsDirections, waLink } from '../data/company'
import { useLang } from '../lib/hooks'

// The page ends at the roadside: links above, and the lorry driving off along the road.
export function Footer({ greeting }) {
  const { t, lang } = useLang()
  const text = 'inline-flex min-h-8 items-center gap-2 underline-offset-4 hover:underline'
  return (
    <footer id="site-footer" className="footer">
      <div className="wrap foot-grid">
        <p className="foot-line">
          {t.footer.tagline.split(/(?<=\.) /).map((line) => <span key={line} className="block">{line} </span>)}
        </p>
        <div>
          <nav aria-label={t.footer.explore}>
            <ul className="foot-pages flex flex-wrap gap-1.5">
              {Object.entries(t.nav).map(([id, label]) => <li key={id}><a className="foot-link" href={`#${id}`}>{label}</a></li>)}
            </ul>
          </nav>
          <nav aria-label={t.footer.services} className="mt-3 text-[15px]">
            <ul className="foot-services flex flex-wrap gap-x-5">
              {t.services.items.map((s) => <li key={s.id}><a className={text} href="#services">{s.title}</a></li>)}
            </ul>
          </nav>
        </div>
        <ul className="foot-contact grid text-[15px] font-semibold">
          {company.contacts.map((c) => (
            <li key={c.tel}><a className={text} href={`tel:${c.tel}`}><Phone className="size-4" aria-hidden="true" /><span><span className="max-md:block">{lang === 'ta' ? c.nameTa : c.name}<span className="max-md:hidden">: </span></span>{c.phone}</span></a></li>
          ))}
          <li><a className={`${text} break-all`} href={`mailto:${company.email}`}><Mail className="size-4 flex-none" aria-hidden="true" />{company.email}</a></li>
          <li className="flex flex-wrap gap-x-5">
            <a className={text} href={waLink(greeting)} target="_blank" rel="noopener noreferrer"><WhatsAppIcon className="size-4" />WhatsApp</a>
            <a className={text} href={mapsDirections} target="_blank" rel="noopener noreferrer"><MapPin className="size-4" aria-hidden="true" />{t.contact.directions}</a>
          </li>
        </ul>
      </div>
      <div className="road-side" aria-hidden="true"><div className="road-truck"><MiniTruck rolling className="w-[112px]" /></div></div>
      <div className="road"><p className="wrap">© {new Date().getFullYear()} {company.shortName}. <span className="max-md:hidden">{t.footer.rights}</span><span className="md:hidden">{t.footer.rightsShort}</span></p></div>
    </footer>
  )
}
