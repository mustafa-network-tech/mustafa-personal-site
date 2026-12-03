// /en/cv — Mustafa Öner Résumé (English). Turkish counterpart: /cv. Content: lib/cv/content.js, SEO: lib/cv/meta.js
import CvPage from '@/components/cv/CvPage'
import JsonLd from '@/components/JsonLd'
import { cvMetadata, cvJsonLd } from '@/lib/cv/meta'

export const metadata = cvMetadata('en')

export default function Page() {
  return (
    <>
      <JsonLd data={cvJsonLd('en')} />
      <CvPage lang="en" />
    </>
  )
}
