import { useEffect } from 'react'
import { company } from '../data/company'
import { useLang } from '../lib/hooks'

const TITLES = {
  en: 'SVS Ready Mix Concrete | Komarapalayam, Namakkal',
  ta: 'SVS ரெடி மிக்ஸ் கான்கிரீட் | குமாரபாளையம், நாமக்கல்',
}

// Page title in the chosen language, and the business card that Google reads. Facts come from data/company.js.
export function Seo() {
  const { lang } = useLang()
  useEffect(() => {
    document.title = TITLES[lang]
  }, [lang])
  const business = {
    '@context': 'https://schema.org',
    '@type': 'LocalBusiness',
    name: company.shortName,
    description: 'Ready mix concrete supplier in Komarapalayam, Namakkal, Tamil Nadu.',
    telephone: company.contacts.map((c) => c.tel),
    email: company.email,
    address: {
      '@type': 'PostalAddress',
      streetAddress: company.address.slice(0, 2).join(' ').replace(/,$/, ''),
      addressLocality: 'Komarapalayam',
      addressRegion: 'Tamil Nadu',
      postalCode: '638183',
      addressCountry: 'IN',
    },
  }
  return <script type="application/ld+json">{JSON.stringify(business)}</script>
}
