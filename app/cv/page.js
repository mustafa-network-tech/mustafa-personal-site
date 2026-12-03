// /cv — Mustafa Öner Öz Geçmiş (Türkçe). İngilizce karşılığı: /en/cv. İçerik: lib/cv/content.js, SEO: lib/cv/meta.js
import CvPage from '@/components/cv/CvPage'
import JsonLd from '@/components/JsonLd'
import { cvMetadata, cvJsonLd } from '@/lib/cv/meta'

export const metadata = cvMetadata('tr')

export default function Page() {
  return (
    <>
      <JsonLd data={cvJsonLd('tr')} />
      <CvPage lang="tr" />
    </>
  )
}
