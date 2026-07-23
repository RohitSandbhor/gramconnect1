'use client';

import Link from 'next/link';
import { useLanguage } from '@/lib/i18n/LanguageProvider';

export function Footer() {
  const { t } = useLanguage();
  return (
    <footer className="bg-primary text-primary-foreground py-10 sm:py-12">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8">
          <div>
            <h3 className="text-lg font-semibold mb-3">{t.footer.title}</h3>
            <p className="text-sm opacity-90">
              {t.footer.description}
            </p>
          </div>
          <div>
            <h4 className="font-semibold mb-3">{t.footer.quickLinks}</h4>
            <ul className="space-y-3 sm:space-y-2 text-sm opacity-90">
              <li><Link href="/schemes" className="inline-block min-h-[44px] py-2">{t.nav.schemes}</Link></li>
              <li><Link href="/services" className="inline-block min-h-[44px] py-2">{t.nav.services}</Link></li>
              <li><Link href="/complaint" className="inline-block min-h-[44px] py-2">{t.nav.complaint}</Link></li>
              <li><Link href="/emergency" className="inline-block min-h-[44px] py-2">{t.nav.emergency}</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold mb-3">{t.footer.resources}</h4>
            <ul className="space-y-3 sm:space-y-2 text-sm opacity-90">
              <li><Link href="/digital-literacy" className="inline-block min-h-[44px] py-2">{t.nav.digitalLiteracy}</Link></li>
              <li><Link href="/dashboard" className="inline-block min-h-[44px] py-2">{t.nav.dashboard}</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold mb-3">{t.footer.contact}</h4>
            <ul className="space-y-3 sm:space-y-2 text-sm opacity-90">
              <li className="py-2">{t.footer.panchayatOffice}</li>
              <li className="py-1">{t.footer.phone}</li>
              <li className="py-1">{t.footer.email}</li>
            </ul>
          </div>
        </div>
        <div className="border-t border-primary-foreground/20 mt-8 pt-6 text-center text-sm opacity-80">
          <p>{t.footer.rights}</p>
        </div>
      </div>
    </footer>
  );
}
