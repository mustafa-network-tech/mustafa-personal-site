'use client'
// Görev alınan iller haritası: Türkiye tek parça nötr zemin; yalnızca 13 il çizilir ve vurgulanır.
// Fareyle üzerine gelince, dokununca veya alttaki listeden seçilince il adı gösterilir.
import { useState } from 'react'
import { MapPin } from 'lucide-react'
import { MAP_VIEWBOX, TURKEY_SILHOUETTE, CV_PROVINCES } from '@/lib/cv/turkeyMap'

const [MIN_X, MIN_Y, VB_W, VB_H] = MAP_VIEWBOX.split(' ').map(Number)

/** names: bu dildeki il adları (CV_PROVINCES ile aynı sıra), ui: harita etiketleri */
export default function CvMap({ names, ui }) {
  const [active, setActive] = useState(null)
  const cur = active === null ? null : { ...CV_PROVINCES[active], name: names[active] }
  const left = cur ? ((cur.cx - MIN_X) / VB_W) * 100 : 0
  const top = cur ? ((cur.cy - MIN_Y) / VB_H) * 100 : 0
  const edge = left < 14 ? 'l' : left > 86 ? 'r' : 'c'

  const onStageClick = (e) => {
    if (!e.target.closest('[data-prov]')) setActive(null)
  }

  return (
    <div className="cv-map">
      <figure className="cv-map-fig">
        <div className="cv-map-stage" style={{ aspectRatio: `${VB_W} / ${VB_H}` }} onMouseLeave={() => setActive(null)} onClick={onStageClick}>
          <svg viewBox={MAP_VIEWBOX} role="img" aria-label={`${ui.mapLabel} ${names.join(', ')}`} focusable="false">
            <path className="cv-map-land" d={TURKEY_SILHOUETTE} />
            {CV_PROVINCES.map((p, i) => (
              <path key={p.name} d={p.d} data-prov={i} className={`cv-map-prov${active === i ? ' is-active' : ''}`} onMouseEnter={() => setActive(i)} onClick={() => setActive(i)} />
            ))}
            {CV_PROVINCES.map((p, i) => (
              <g key={p.name} data-prov={i} className={`cv-map-pin${active === i ? ' is-active' : ''}`} onMouseEnter={() => setActive(i)} onClick={() => setActive(i)}>
                <circle className="cv-map-hit" cx={p.cx} cy={p.cy} r="13" />
                <circle className="cv-map-dot" cx={p.cx} cy={p.cy} r="3.4" />
              </g>
            ))}
          </svg>
          {cur && (
            <span className={`cv-map-tip cv-map-tip-${edge}`} style={{ left: `${left}%`, top: `${top}%` }} role="status">
              {cur.name}
            </span>
          )}
        </div>
      </figure>

      <ul className="cv-regions" aria-label={ui.regionsLabel}>
        {CV_PROVINCES.map((p, i) => (
          <li key={p.name}>
            <button
              type="button"
              aria-pressed={active === i}
              onMouseEnter={() => setActive(i)}
              onMouseLeave={() => setActive(null)}
              onFocus={() => setActive(i)}
              onBlur={() => setActive(null)}
              onClick={() => setActive(i)}
            >
              <MapPin size={14} strokeWidth={2} aria-hidden="true" />
              {names[i]}
            </button>
          </li>
        ))}
      </ul>
    </div>
  )
}
