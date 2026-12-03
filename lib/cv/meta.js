// Öz Geçmiş SEO: metadata (canonical + hreflang + Open Graph) ve JSON-LD (ProfilePage, Person, BreadcrumbList).
import { SITE_URL } from '@/seo/metadata'
import { buildOpenGraph, buildTwitterCard } from '@/seo/openGraph'
import { getBreadcrumbListSchema, getProfilePageSchema } from '@/seo/schema'
import { CV, CV_PATHS, PHOTO, EMAILS } from './content'

const META = {
  tr: {
    title: 'Mustafa Öner | Öz Geçmiş – Telekomünikasyon ve Fiber Optik Altyapı',
    description:
      "Mustafa Öner'in telekomünikasyon, fiber optik altyapı, saha yönetimi, şantiye organizasyonu, proje yönetimi ve yazılım geliştirme alanlarındaki profesyonel deneyimleri.",
    keywords: ['Mustafa Öner', 'öz geçmiş', 'CV', 'telekomünikasyon', 'fiber optik altyapı', 'saha yönetimi', 'şantiye organizasyonu', 'proje yönetimi', 'yazılım geliştirme', 'MKOPS'],
    og: 'og-cv',
    home: { name: 'Ana sayfa', url: '/tr' },
    knowsAbout: ['Telekomünikasyon altyapısı', 'Fiber optik altyapı', 'Saha yönetimi', 'Şantiye organizasyonu', 'Proje yönetimi', 'Yazılım geliştirme', 'Dijital yönetim sistemleri'],
  },
  en: {
    title: 'Mustafa Öner | Résumé – Telecommunications and Fiber Optic Infrastructure',
    description:
      "Mustafa Öner's professional experience in telecommunications, fiber optic infrastructure, field management, construction site organization, project management and software development.",
    keywords: ['Mustafa Öner', 'résumé', 'CV', 'telecommunications', 'fiber optic infrastructure', 'field management', 'construction site organization', 'project management', 'software development', 'MKOPS'],
    og: 'og-cv-en',
    home: { name: 'Home', url: '/en' },
    knowsAbout: ['Telecommunications infrastructure', 'Fiber optic infrastructure', 'Field management', 'Construction site organization', 'Project management', 'Software development', 'Digital management systems'],
  },
}

const L = (lang) => (lang === 'en' ? 'en' : 'tr')

export function cvMetadata(lang) {
  const m = META[L(lang)]
  const path = CV_PATHS[L(lang)]
  const image = `${SITE_URL}/images/og/${m.og}.jpg`
  return {
    title: m.title,
    description: m.description,
    keywords: m.keywords,
    alternates: {
      canonical: `${SITE_URL}${path}`,
      languages: { tr: `${SITE_URL}${CV_PATHS.tr}`, en: `${SITE_URL}${CV_PATHS.en}`, 'x-default': `${SITE_URL}${CV_PATHS.tr}` },
    },
    robots: { index: true, follow: true },
    openGraph: { ...buildOpenGraph({ locale: L(lang), path, title: m.title, description: m.description, image }), type: 'profile', firstName: 'Mustafa', lastName: 'Öner' },
    twitter: buildTwitterCard({ locale: L(lang), title: m.title, description: m.description, image }),
  }
}

/** Yalnızca CV'de yer alan bilgiler; aynı @id ile sitedeki Person düğümünü tamamlar. */
export function cvJsonLd(lang) {
  const m = META[L(lang)]
  const c = CV[L(lang)]
  const path = CV_PATHS[L(lang)]
  return [
    getProfilePageSchema({ locale: L(lang), path, name: m.title, description: m.description }),
    {
      '@context': 'https://schema.org',
      '@type': 'Person',
      '@id': `${SITE_URL}/#person`,
      name: c.contact.name,
      url: SITE_URL,
      image: `${SITE_URL}${PHOTO}`,
      description: m.description,
      address: { '@type': 'PostalAddress', addressLocality: 'Bolu', addressCountry: 'TR' },
      telephone: '+90 532 720 94 07',
      email: EMAILS,
      knowsAbout: m.knowsAbout,
      workLocation: c.regions.map((r) => ({ '@type': 'Place', name: r })),
      sameAs: ['https://www.linkedin.com/in/mustafa-oner-/', 'https://mk-digitalsystems.com'],
    },
    getBreadcrumbListSchema([m.home, { name: c.ui.kicker, url: path }]),
  ]
}
