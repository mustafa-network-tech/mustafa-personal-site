'use client'
// Yazdır: tarayıcının yazdırma penceresi (cv.css içindeki A4 @media print kuralları).
// PDF İndir: hazır PDF dosyasını doğrudan indirir (haritasız sürüm; üretim: scripts/generate-cv-pdf.py).
import { Printer, FileDown } from 'lucide-react'

export default function CvActions({ ui, pdf }) {
  return (
    <div className="cv-actions">
      <div className="cv-actions-btns">
        <button type="button" className="cv-btn" onClick={() => window.print()}>
          <Printer size={16} strokeWidth={1.8} aria-hidden="true" />
          {ui.print}
        </button>
        <a className="cv-btn cv-btn-primary" href={pdf.file} download={pdf.name} type="application/pdf">
          <FileDown size={16} strokeWidth={1.8} aria-hidden="true" />
          {ui.download}
        </a>
      </div>
    </div>
  )
}
