// Öz Geçmiş sayfası (TR: /cv, EN: /en/cv): kurumsal, açık zeminli, yazdırmaya hazır. İçerik: lib/cv/content.js
import './cv.css'
import Image from 'next/image'
import {
  UserRound, Briefcase, Wrench, HardHat, MapPin, Code2, Layers, MonitorSmartphone, UserCheck, Contact,
  Phone, Mail, Globe, ExternalLink,
} from 'lucide-react'
import CvMap from '@/components/cv/CvMap'
import CvActions from '@/components/cv/CvActions'
import { CV, PHOTO, MKOPS_URL, PHONE_HREF, EMAILS } from '@/lib/cv/content'

const ICON = { size: 18, strokeWidth: 1.7, 'aria-hidden': true }

function Section({ id, icon: Icon, title, children, className = '' }) {
  return (
    <section className={`cv-sec ${className}`} aria-labelledby={id}>
      <h2 id={id} className="cv-h2">
        <span className="cv-h2-ico"><Icon {...ICON} /></span>
        <span>{title}</span>
      </h2>
      <div className="cv-body">{children}</div>
    </section>
  )
}

function List({ items, cols = 1 }) {
  return (
    <ul className={`cv-list${cols === 2 ? ' cv-list-2' : ''}`}>
      {items.map((t) => <li key={t}>{t}</li>)}
    </ul>
  )
}

export default function CvPage({ lang = 'tr' }) {
  const c = CV[lang === 'en' ? 'en' : 'tr']
  const s = c.sections
  const L = c.contact.labels

  return (
    <div className="cv-page" data-lang={c.lang}>
      <div className="cv-wrap">
        <div className="cv-toolbar">
          <span className="cv-toolbar-t">{c.ui.kicker}</span>
          <CvActions ui={c.ui} pdf={c.pdf} />
        </div>

        {/* Üst profil alanı: yalnızca ad, unvan, uzmanlık alanları ve konum */}
        <header className="cv-profile">
          <div className="cv-photo">
            <Image src={PHOTO} alt="Mustafa Öner" width={340} height={340} sizes="(min-width:900px) 168px, 140px" priority />
          </div>
          <div className="cv-id">
            <h1 className="cv-name">{c.profile.name}</h1>
            <p className="cv-title">{c.profile.title}</p>
            <p className="cv-focus">{c.profile.focus}</p>
            <p className="cv-soft">{c.profile.software}</p>
            <p className="cv-loc"><MapPin size={15} strokeWidth={1.8} aria-hidden="true" />{c.profile.location}</p>
          </div>
        </header>

        <Section id="profesyonel-profil" icon={UserRound} title={s.summary}>
          {c.summary.map((p) => <p key={p} className="cv-p">{p}</p>)}
        </Section>

        <Section id="mesleki-deneyim" icon={Briefcase} title={s.experience}>
          <List items={c.experience} cols={2} />
        </Section>

        <Section id="teknik-yetkinlikler" icon={Wrench} title={s.technical}>
          <List items={c.technical} cols={2} />
        </Section>

        <Section id="santiye-ve-operasyon-yonetimi" icon={HardHat} title={s.operations}>
          <List items={c.operations} cols={2} />
        </Section>

        <Section id="gorev-alinan-iller" icon={MapPin} title={s.regions} className="cv-sec-map">
          <p className="cv-p">{c.regionsIntro}</p>
          <CvMap names={c.regions} ui={c.ui} />
        </Section>

        <Section id="yazilim-gelistirme" icon={Code2} title={s.software}>
          {c.software.map((p) => <p key={p} className="cv-p">{p}</p>)}
        </Section>

        <Section id="mkops" icon={Layers} title={c.mkops.title}>
          <div className="cv-project">
            <span className="cv-project-tag">MKOPS</span>
            {c.mkops.text.map((p) => <p key={p} className="cv-p">{p}</p>)}
            <p className="cv-sub">{c.mkops.featuresTitle}</p>
            <List items={c.mkops.features} cols={2} />
            <div className="cv-project-foot">
              <p className="cv-project-url">
                <strong>{c.ui.projectUrl}</strong>{' '}
                <a href={MKOPS_URL} target="_blank" rel="noopener noreferrer">{MKOPS_URL}</a>
              </p>
              <a className="cv-btn cv-btn-primary cv-project-cta" href={MKOPS_URL} target="_blank" rel="noopener noreferrer">
                {c.ui.projectCta}
                <ExternalLink size={15} strokeWidth={1.8} aria-hidden="true" />
                <span className="sr-only"> {c.ui.newTab}</span>
              </a>
            </div>
          </div>
        </Section>

        <Section id="dijital-yetkinlikler" icon={MonitorSmartphone} title={s.digital}>
          <List items={c.digital} cols={2} />
        </Section>

        <Section id="kisisel-yetkinlikler" icon={UserCheck} title={s.personal}>
          <List items={c.personal} cols={2} />
        </Section>

        <Section id="iletisim-bilgileri" icon={Contact} title={s.contact} className="cv-sec-contact">
          <dl className="cv-contact">
            <div>
              <dt><UserRound {...ICON} size={16} />{L.name}</dt>
              <dd>{c.contact.name}</dd>
            </div>
            <div>
              <dt><MapPin {...ICON} size={16} />{L.location}</dt>
              <dd>{c.contact.location}</dd>
            </div>
            <div>
              <dt><Phone {...ICON} size={16} />{L.phone}</dt>
              <dd><a href={PHONE_HREF}>{c.contact.phone}</a></dd>
            </div>
            <div>
              <dt><Mail {...ICON} size={16} />{L.email}</dt>
              <dd className="cv-contact-multi">
                {EMAILS.map((e) => <a key={e} href={`mailto:${e}`}>{e}</a>)}
              </dd>
            </div>
            {c.contact.links.map((l) => (
              <div key={l.url}>
                <dt><Globe {...ICON} size={16} />{l.label}</dt>
                <dd><a href={l.url} target="_blank" rel="noopener noreferrer">{l.url}</a></dd>
              </div>
            ))}
          </dl>
        </Section>
      </div>
    </div>
  )
}
