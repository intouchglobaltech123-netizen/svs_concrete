import { LogoMark } from './Logo'
import { company, mapsDirections, waLink } from '../data/company'
import { useLang } from '../lib/hooks'

export function Footer({ greeting }) {
  const { t } = useLang()
  const link = 'inline-block py-1.5 underline-offset-4 hover:underline'
  const head = 'mb-3 text-[15px] font-semibold text-white/75'
  return (
    <footer className="overflow-hidden rounded-t-[36px] bg-navy pt-14 text-white md:pt-20">
      <div className="wrap">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-[minmax(0,1.7fr)_minmax(0,0.6fr)_minmax(0,1fr)_minmax(0,1.3fr)]">
          <p className="max-w-[13ch] text-[clamp(28px,3vw,46px)] leading-[1.05] font-semibold tracking-[-0.04em]">{t.footer.tagline}</p>
          <nav aria-label={t.footer.explore}>
            <p className={head}>{t.footer.explore}</p>
            <ul>{Object.entries(t.nav).map(([id, label]) => <li key={id}><a className={link} href={`#${id}`}>{label}</a></li>)}</ul>
          </nav>
          <nav aria-label={t.footer.services}>
            <p className={head}>{t.footer.services}</p>
            <ul>{t.services.items.map((s) => <li key={s.id}><a className={link} href="#services">{s.title}</a></li>)}</ul>
          </nav>
          <div>
            <p className={head}>{t.footer.contact}</p>
            <ul>
              {company.contacts.map((c) => <li key={c.tel}><a className={link} href={`tel:${c.tel}`}>{c.name}: {c.phone}</a></li>)}
              <li><a className={link} href={waLink(greeting)} target="_blank" rel="noopener noreferrer">WhatsApp</a></li>
              <li><a className={`${link} break-all`} href={`mailto:${company.email}`}>{company.email}</a></li>
              <li><a className={link} href={mapsDirections} target="_blank" rel="noopener noreferrer">{company.address.join(' ')}</a></li>
            </ul>
          </div>
        </div>
        <div className="mt-14 flex flex-wrap items-end gap-x-8 gap-y-5 pb-24 md:pb-10">
          <LogoMark tone="light" className="h-[clamp(110px,17vw,270px)] w-auto" />
          <p className="wordmark mr-auto text-[clamp(20px,3.7vw,58px)] leading-[1.2]">
            SVS READY MIX
            <br />
            CONCRETE
          </p>
          <p className="text-[15px] text-white/80 md:pr-20">© {new Date().getFullYear()} {company.shortName}. {t.footer.rights}</p>
        </div>
      </div>
    </footer>
  )
}
