import { company, mapsDirections, waLink } from '../data/company'
import { useLang } from '../lib/hooks'

export function Footer({ greeting }) {
  const { t } = useLang()
  const link = 'inline-block py-0.5 underline-offset-4 hover:underline'
  const head = 'mb-1.5 font-semibold text-[#b5dfca]'
  return (
    <footer className="bg-[#0b3350] pt-9 pb-8 text-[15px] text-white md:pb-6">
      <div className="wrap">
        <div className="grid grid-cols-2 gap-x-6 gap-y-6 lg:gap-x-9 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)_minmax(0,1.05fr)_minmax(0,1.35fr)]">
          <div className="col-span-2 lg:col-span-1">
            <p className="lg:max-w-[15ch] text-[23px] leading-[1.12] font-semibold tracking-[-0.03em]">{t.footer.tagline}</p>
            <p className="mt-3 text-white/80">{company.shortName}</p>
          </div>
          <nav aria-label={t.footer.explore}>
            <p className={head}>{t.footer.explore}</p>
            <ul className="grid gap-x-4 lg:grid-cols-[auto_auto] lg:justify-start">{Object.entries(t.nav).map(([id, label]) => <li key={id}><a className={link} href={`#${id}`}>{label}</a></li>)}</ul>
          </nav>
          <nav aria-label={t.footer.services}>
            <p className={head}>{t.footer.services}</p>
            <ul>{t.services.items.map((s) => <li key={s.id}><a className={link} href="#services">{s.title}</a></li>)}</ul>
          </nav>
          <div className="col-span-2 lg:col-span-1">
            <p className={head}>{t.footer.contact}</p>
            <ul>
              {company.contacts.map((c) => <li key={c.tel}><a className={link} href={`tel:${c.tel}`}>{c.name}: {c.phone}</a></li>)}
              <li>
                <a className={link} href={waLink(greeting)} target="_blank" rel="noopener noreferrer">WhatsApp</a>
                <span aria-hidden="true">, </span>
                <a className={link} href={mapsDirections} target="_blank" rel="noopener noreferrer">{t.contact.directions}</a>
              </li>
              <li><a className={`${link} break-all`} href={`mailto:${company.email}`}>{company.email}</a></li>
            </ul>
          </div>
        </div>
        <p className="mt-6 border-t border-white/15 pt-4 pr-16 text-white/80">© {new Date().getFullYear()} {company.shortName}. {t.footer.rights}</p>
      </div>
    </footer>
  )
}
