// Öz Geçmiş içeriği (TR: /cv, EN: /en/cv).
// TR metinleri Mustafa Öner'in ilettiği güncel CV metninden birebir alınmıştır; kısaltma, yeniden yazma veya yeni mesleki bilgi eklenmemiştir.
// EN metinleri TR metnin sadık çevirisidir (yeni bilgi eklenmemiştir). Eğitim, belge, sertifika, firma ve referans bölümü yoktur.

export const CV_PATHS = { tr: '/cv', en: '/en/cv' }

/** Ortak bilgiler (dilden bağımsız) */
export const PHOTO = '/images/cv/mustafa-oner-cv.jpg' // public/mustafa.jpg'nin kare kırpımı (oran korunur)
export const MKOPS_URL = 'https://mkops.tr'
export const PHONE_HREF = 'tel:+905327209407'
export const EMAILS = ['iletisim@mk-digitalsystems.com', 'mustafa82oner@gmail.com']

const TR = {
  lang: 'tr',
  /** "PDF İndir" ile indirilen hazır dosya (harita görseli içermez). CV metni değişirse yeniden üretin:
   *  python scripts/generate-cv-pdf.py (sunucu açıkken). */
  pdf: { file: '/documents/mustafa-oner-ozgecmis.pdf', name: 'Mustafa-Oner-Ozgecmis.pdf' },
  ui: {
    kicker: 'Öz Geçmiş', print: 'Yazdır', download: 'PDF İndir', newTab: '(yeni sekmede açılır)',
    mapLabel: 'Türkiye haritası. Görev alınan iller:', regionsLabel: 'Görev alınan iller ve bölgeler',
    projectUrl: 'Proje internet adresi:', projectCta: 'Projeyi İncele',
  },
  sections: {
    summary: 'Profesyonel Profil',
    experience: 'Mesleki Deneyim',
    technical: 'Teknik Yetkinlikler',
    operations: 'Şantiye ve Operasyon Yönetimi',
    regions: 'Görev Alınan İller ve Bölgeler',
    software: 'Yazılım Geliştirme ve Dijital Dönüşüm',
    digital: 'Dijital ve Yazılımsal Yetkinlikler',
    personal: 'Kişisel Yetkinlikler',
    contact: 'İletişim Bilgileri',
  },
  profile: {
    name: 'MUSTAFA ÖNER',
    title: 'Telekomünikasyon ve Fiber Optik Altyapı',
    focus: 'Saha Yönetimi | Şantiye Organizasyonu | Proje Yönetimi',
    software: 'Yazılım Geliştirme ve Dijital Yönetim Sistemleri',
    location: 'Bolu, Türkiye',
  },
  summary: [
    'Yaklaşık 30 yıllık mesleki tecrübeye sahip, telekomünikasyon ve fiber optik altyapı projelerinde saha yönetimi, şantiye organizasyonu ve proje yönetimi alanlarında deneyimli bir saha yöneticisiyim.',
    "Mesleki kariyerim boyunca Türkiye'nin farklı bölgelerinde gerçekleştirilen altyapı projelerinde görev aldım. Saha operasyonları, personel yönetimi, teknik uygulamalar, iş takibi ve proje süreçlerinin yönetimi alanlarında deneyim kazandım.",
    'Uzun yıllara dayanan saha tecrübemi teknoloji ve yazılım geliştirme yetkinliklerimle birleştirerek iş süreçlerinin daha verimli, kontrollü ve sürdürülebilir şekilde yürütülmesine yönelik dijital çözümler geliştiriyorum.',
  ],
  experience: [
    'Telekomünikasyon altyapı projeleri',
    'Fiber optik altyapı projeleri',
    'Proje yönetimi',
    'Proje ilerleme süreçlerinin takibi',
    'İşveren ve yüklenici firma koordinasyonu',
    'Saha sorunlarının tespiti ve çözümü',
    'İş teslim süreçlerinin yönetimi',
  ],
  technical: [
    'Telekomünikasyon ve fiber optik altyapı uygulamaları',
    'Yer altı ve havai telekomünikasyon altyapısı',
    'Altyapı güzergâh planlaması',
    'Kazı ve kanal çalışmaları',
    'Borulama ve kablo çekim operasyonları',
    'Fiber optik kablo ek ve sonlandırma işlemleri',
    'Altyapı bakım ve onarım çalışmaları',
    'Teknik proje okuma ve değerlendirme',
    'Saha keşif ve metraj çalışmaları',
    'Altyapı kalite kontrolü',
    'Teknik şartnamelere uygunluk kontrolü',
    'İş sağlığı ve güvenliği süreçleri',
  ],
  operations: [
    'Personel ve ekip yönetimi',
    'Günlük saha organizasyonu',
    'Puantaj ve personel performans takibi',
    'Araç ve iş makinesi organizasyonu',
    'Malzeme ve stok yönetimi',
    'İş programı ve üretim takibi',
    'Metraj ve hakediş süreçlerinin takibi',
    'Günlük, haftalık ve aylık raporlama',
    'Kaynakların verimli kullanılması',
    'Operasyonel maliyet kontrolü',
    'Saha ve ofis arasındaki koordinasyon',
  ],
  regionsIntro:
    "Türkiye'nin farklı coğrafi bölgelerinde yürütülen telekomünikasyon ve fiber optik altyapı projelerinde görev alarak farklı saha koşullarında teknik ve operasyonel deneyim kazandım.",
  /** Yalnızca bu 13 il (harita da yalnızca bunları çizer — lib/cv/turkeyMap.js ile aynı sıra) */
  regions: [
    'İstanbul (Avrupa Yakası)', 'Mersin', 'Niğde', 'Hatay', 'Osmaniye', 'Şanlıurfa', 'Antalya',
    'Aydın', 'Kilis', 'Çanakkale', 'Zonguldak', 'Muğla', 'Ordu',
  ],
  software: [
    'Mesleki saha deneyimimden hareketle işletmelerin ve şantiyelerin yönetim süreçlerini dijitalleştirmeye yönelik web tabanlı yazılımlar ve yönetim sistemleri geliştiriyorum.',
    'Geliştirdiğim yazılımlarda operasyonel verimlilik, kullanım kolaylığı, merkezi veri yönetimi, iş takibi ve raporlama süreçlerine öncelik veriyorum.',
  ],
  mkops: {
    title: 'MKOPS – Şantiye Yönetim Sistemi',
    text: [
      'Uzun yıllara dayanan saha ve şantiye deneyimimden hareketle, gerçek operasyonel ihtiyaçlara yönelik geliştirdiğim ve saha çalışmalarımda aktif olarak kullandığım web tabanlı şantiye yönetim yazılımıdır.',
      'Sistem, şantiye operasyonlarının merkezi bir platform üzerinden takip edilmesini, yönetilmesini ve raporlanmasını sağlamaktadır.',
    ],
    featuresTitle: 'Sistemin kapsadığı başlıca alanlar:',
    features: [
      'Proje ve iş takibi', 'Personel yönetimi', 'Puantaj takibi', 'Araç yönetimi',
      'Malzeme ve stok takibi', 'Günlük saha kayıtları', 'Operasyonel raporlama',
    ],
  },
  digital: [
    'Web tabanlı yazılım geliştirme',
    'Yönetim paneli tasarımı',
    'Veri yönetimi ve raporlama',
    'İş süreçlerinin dijitalleştirilmesi',
    'İşletmelere özel yazılım çözümleri',
    'Web sitesi geliştirme',
  ],
  personal: [
    'Liderlik ve sorumluluk bilinci',
    'Analitik düşünme',
    'Kriz ve problem yönetimi',
    'Planlama ve organizasyon',
    'Ekip çalışması',
    'Sonuç odaklı çalışma',
    'Teknolojik gelişmelere uyum',
    'Disiplinli ve sistematik çalışma',
  ],
  contact: {
    labels: { name: 'Ad Soyad', location: 'Konum', phone: 'Telefon', email: 'E-posta' },
    name: 'Mustafa Öner',
    location: 'Bolu, Türkiye',
    phone: '0532 720 94 07',
    links: [
      { label: 'Kişisel web sitesi', url: 'https://mustafaoner.net' },
      { label: 'Yazılım ve dijital çözümler', url: 'https://mk-digitalsystems.com' },
      { label: 'Şantiye yönetim yazılımı', url: 'https://mkops.tr' },
    ],
  },
}

const EN = {
  lang: 'en',
  pdf: { file: '/documents/mustafa-oner-resume.pdf', name: 'Mustafa-Oner-Resume.pdf' },
  ui: {
    kicker: 'Résumé', print: 'Print', download: 'Download PDF', newTab: '(opens in a new tab)',
    mapLabel: 'Map of Türkiye. Provinces worked in:', regionsLabel: 'Provinces and regions worked in',
    projectUrl: 'Project website:', projectCta: 'View Project',
  },
  sections: {
    summary: 'Professional Profile',
    experience: 'Professional Experience',
    technical: 'Technical Skills',
    operations: 'Site and Operations Management',
    regions: 'Provinces and Regions Worked In',
    software: 'Software Development and Digital Transformation',
    digital: 'Digital and Software Skills',
    personal: 'Personal Skills',
    contact: 'Contact Information',
  },
  profile: {
    name: 'MUSTAFA ÖNER',
    title: 'Telecommunications and Fiber Optic Infrastructure',
    focus: 'Field Management | Construction Site Organization | Project Management',
    software: 'Software Development and Digital Management Systems',
    location: 'Bolu, Türkiye',
  },
  summary: [
    'I am a field manager with approximately 30 years of professional experience in field management, construction site organization and project management in telecommunications and fiber optic infrastructure projects.',
    'Throughout my career, I have worked on infrastructure projects carried out in different regions of Türkiye. I have gained experience in field operations, personnel management, technical applications, work tracking and the management of project processes.',
    'By combining my long-standing field experience with my technology and software development skills, I develop digital solutions that help business processes run more efficiently, in a more controlled and sustainable way.',
  ],
  experience: [
    'Telecommunications infrastructure projects',
    'Fiber optic infrastructure projects',
    'Project management',
    'Tracking of project progress',
    'Coordination between employers and contractors',
    'Identifying and resolving field issues',
    'Management of work handover processes',
  ],
  technical: [
    'Telecommunications and fiber optic infrastructure applications',
    'Underground and aerial telecommunications infrastructure',
    'Infrastructure route planning',
    'Excavation and trenching works',
    'Duct installation and cable pulling operations',
    'Fiber optic cable splicing and termination',
    'Infrastructure maintenance and repair works',
    'Reading and evaluating technical project drawings',
    'Site surveys and quantity take-off',
    'Infrastructure quality control',
    'Compliance checks against technical specifications',
    'Occupational health and safety processes',
  ],
  operations: [
    'Personnel and team management',
    'Daily field organization',
    'Timekeeping and personnel performance tracking',
    'Vehicle and heavy equipment organization',
    'Material and inventory management',
    'Work schedule and production tracking',
    'Tracking of quantity surveys and progress payments',
    'Daily, weekly and monthly reporting',
    'Efficient use of resources',
    'Operational cost control',
    'Coordination between the field and the office',
  ],
  regionsIntro:
    'By working on telecommunications and fiber optic infrastructure projects carried out in different geographical regions of Türkiye, I gained technical and operational experience under varied field conditions.',
  regions: [
    'Istanbul (European Side)', 'Mersin', 'Niğde', 'Hatay', 'Osmaniye', 'Şanlıurfa', 'Antalya',
    'Aydın', 'Kilis', 'Çanakkale', 'Zonguldak', 'Muğla', 'Ordu',
  ],
  software: [
    'Drawing on my field experience, I develop web-based software and management systems that digitalize the management processes of businesses and construction sites.',
    'In the software I develop, I prioritize operational efficiency, ease of use, centralized data management, work tracking and reporting processes.',
  ],
  mkops: {
    title: 'MKOPS – Construction Site Management System',
    text: [
      'A web-based construction site management software that I developed for real operational needs, drawing on many years of field and construction site experience, and that I actively use in my own field work.',
      'The system enables construction site operations to be tracked, managed and reported through a central platform.',
    ],
    featuresTitle: 'Main areas covered by the system:',
    features: [
      'Project and work tracking', 'Personnel management', 'Timekeeping', 'Vehicle management',
      'Material and inventory tracking', 'Daily field records', 'Operational reporting',
    ],
  },
  digital: [
    'Web-based software development',
    'Admin panel design',
    'Data management and reporting',
    'Digitalization of business processes',
    'Custom software solutions for businesses',
    'Website development',
  ],
  personal: [
    'Leadership and sense of responsibility',
    'Analytical thinking',
    'Crisis and problem management',
    'Planning and organization',
    'Teamwork',
    'Results-oriented work',
    'Adaptability to technological developments',
    'Disciplined and systematic work',
  ],
  contact: {
    labels: { name: 'Full Name', location: 'Location', phone: 'Phone', email: 'Email' },
    name: 'Mustafa Öner',
    location: 'Bolu, Türkiye',
    phone: '+90 532 720 94 07',
    links: [
      { label: 'Personal website', url: 'https://mustafaoner.net' },
      { label: 'Software and digital solutions', url: 'https://mk-digitalsystems.com' },
      { label: 'Construction site management software', url: 'https://mkops.tr' },
    ],
  },
}

export const CV = { tr: TR, en: EN }
