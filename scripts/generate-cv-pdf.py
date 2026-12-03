"""Öz Geçmiş sayfalarından indirilebilir A4 PDF'ler üretir (harita görseli olmadan; il listesi kalır).
Çıktılar ("PDF İndir" / "Download PDF" düğmeleri bu dosyaları indirir):
    /cv     -> public/documents/mustafa-oner-ozgecmis.pdf
    /en/cv  -> public/documents/mustafa-oner-resume.pdf

Kullanım (önce siteyi çalıştırın: npm run dev  veya  npm run build && npm start):
    python scripts/generate-cv-pdf.py                          # varsayılan: http://localhost:3000
    python scripts/generate-cv-pdf.py http://localhost:3907
Gereksinim: pip install playwright  (tarayıcı: Playwright Chromium veya bilgisayardaki Google Chrome / Edge)
"""
import glob
import os
import sys

from playwright.sync_api import sync_playwright

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
DOCS = os.path.join(ROOT, 'public', 'documents')
BASE = (sys.argv[1] if len(sys.argv) > 1 else 'http://localhost:3000').rstrip('/')
JOBS = [('/cv', 'mustafa-oner-ozgecmis.pdf'), ('/en/cv', 'mustafa-oner-resume.pdf')]


def launch(p):
    """Playwright'ın kendi Chromium'u; yoksa yüklü Chrome/Edge; o da yoksa ms-playwright içindeki herhangi bir Chromium."""
    try:
        return p.chromium.launch()
    except Exception:
        pass
    for channel in ('chrome', 'msedge'):
        try:
            return p.chromium.launch(channel=channel)
        except Exception:
            pass
    base = os.path.expandvars(r'%LOCALAPPDATA%\ms-playwright') if os.name == 'nt' else os.path.expanduser('~/.cache/ms-playwright')
    for exe in sorted(glob.glob(os.path.join(base, 'chromium-*', 'chrome-*', 'chrome*')), reverse=True):
        if os.path.basename(exe).lower() in ('chrome.exe', 'chrome'):
            return p.chromium.launch(executable_path=exe)
    raise SystemExit('Chromium bulunamadı: "python -m playwright install chromium" çalıştırın.')


def main():
    os.makedirs(DOCS, exist_ok=True)
    with sync_playwright() as p:
        browser = launch(p)
        for path, name in JOBS:
            page = browser.new_page(viewport={'width': 1280, 'height': 900})
            # Çerez bandı ve açılış ekranı PDF'e girmesin
            page.add_init_script("try{localStorage.setItem('mo-cookie-consent','denied');sessionStorage.setItem('mo-seen','1')}catch(e){}")
            page.goto(BASE + path, wait_until='networkidle')
            page.evaluate("document.fonts && document.fonts.ready")
            # PDF modu: harita görseli gizlenir (components/cv/cv.css: html.cv-pdf-export); PDF başlığı sayfa başlığından gelir
            page.evaluate("document.documentElement.classList.add('cv-pdf-export')")
            page.wait_for_timeout(300)
            out = os.path.join(DOCS, name)
            page.pdf(path=out, prefer_css_page_size=True, print_background=False)
            page.close()
            print('PDF oluşturuldu:', out)
        browser.close()


if __name__ == '__main__':
    main()
