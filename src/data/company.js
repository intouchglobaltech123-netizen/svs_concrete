// Every business fact on the site comes from here. Change it once and it updates everywhere.
export const company = {
  name: 'SVS READY MIX CONCRETE',
  shortName: 'SVS Ready Mix Concrete',
  contacts: [
    { name: 'Shankar', nameTa: 'சங்கர்', phone: '+91 72008 77007', tel: '+917200877007' },
    { name: 'Sridhar', nameTa: 'ஸ்ரீதர்', phone: '+91 72008 37007', tel: '+917200837007' },
  ],
  whatsapp: '917200877007',
  email: 'svsreadymixconcretes@gmail.com',
  address: [
    'S.F. No. 221/1B2 Part, Salem to Kovai By-pass,',
    'Aruvankadu Pirivu, Valayakaranur,',
    'Near SSM Engineering College, Komarapalayam,',
    'Namakkal, Tamil Nadu – 638183.',
  ],
  gstin: '33AENFS7720L1ZK',
  mapQuery: 'SVS Ready Mix Concrete, Salem to Kovai By-pass, Valayakaranur, near SSM College of Engineering, Komarapalayam, Tamil Nadu 638183',

  // Put the PDF in /public and write its path here, for example './svs-company-profile.pdf'.
  // Until then the site offers the profile on WhatsApp.
  profilePdf: null,

  // Genuine customer feedback only: { quote, name, project }. The block appears once there is one entry.
  testimonials: [],
}

const query = encodeURIComponent(company.mapQuery)
export const mapsDirections = `https://www.google.com/maps/dir/?api=1&destination=${query}`
export const mapsEmbed = `https://www.google.com/maps?q=${query}&output=embed`
export const waLink = (text) => `https://wa.me/${company.whatsapp}?text=${encodeURIComponent(text)}`
