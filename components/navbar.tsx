'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import {
  Home,
  Landmark,
  FileText,
  GraduationCap,
  Phone,
  MessageSquareWarning,
  BarChart3,
  Users,
  Menu,
  Languages,
} from 'lucide-react';
import { useLanguage } from '@/lib/i18n/LanguageProvider';

export function Navbar() {
  const [open, setOpen] = useState(false);
  const { lang, toggleLang, t } = useLanguage();

  const navigation = [
    { name: t.nav.home, href: '/', icon: Home },
    { name: t.nav.schemes, href: '/schemes', icon: Landmark },
    { name: t.nav.services, href: '/services', icon: FileText },
    { name: t.nav.digitalLiteracy, href: '/digital-literacy', icon: GraduationCap },
    { name: t.nav.emergency, href: '/emergency', icon: Phone },
    { name: t.nav.dashboard, href: '/dashboard', icon: BarChart3 },
    { name: t.nav.about, href: '/about', icon: Users },
  ];

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto flex h-16 items-center justify-between px-4">
        <Link href="/" className="flex items-center space-x-2 min-w-0">
          <div className="flex h-9 w-9 sm:h-10 sm:w-10 shrink-0 items-center justify-center rounded-lg bg-primary">
           <Image
  src="/favicon-16.png"
  alt="GramConnect Logo"
  width={45}
  height={45}
  className="object-contain"
/>
          </div>
          <div className="flex flex-col min-w-0">
            <span className="text-base sm:text-lg font-bold text-primary truncate">GramConnect</span>
            <span className="text-[10px] sm:text-xs text-muted-foreground truncate">{t.nav.tagline}</span>
          </div>
        </Link>

        <nav className="hidden lg:flex items-center space-x-1">
          {navigation.slice(0, 6).map((item) => (
            <Link
              key={item.name}
              href={item.href}
              className="flex items-center gap-1 px-3 py-2 text-sm font-medium text-muted-foreground transition-colors hover:text-primary hover:bg-muted rounded-md"
            >
              <item.icon className="h-4 w-4" />
              {item.name}
            </Link>
          ))}
          <div className="relative group">
            <Button variant="ghost" className="flex items-center gap-1">
              {t.nav.more}
              <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
              </svg>
            </Button>
            <div className="absolute right-0 mt-2 w-48 rounded-md shadow-lg bg-card border opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all">
              <div className="py-1">
                {navigation.slice(6).map((item) => (
                  <Link
                    key={item.name}
                    href={item.href}
                    className="flex items-center gap-2 px-4 py-2 text-sm text-muted-foreground hover:bg-muted hover:text-primary"
                  >
                    <item.icon className="h-4 w-4" />
                    {item.name}
                  </Link>
                ))}
              </div>
            </div>
          </div>
          <Button
            variant="ghost"
            size="sm"
            onClick={toggleLang}
            className="ml-2 flex items-center gap-1.5 border border-border/60"
          >
            <Languages className="h-4 w-4" />
            {lang === 'en' ? 'मराठी' : 'English'}
          </Button>
        </nav>

        <div className="flex items-center gap-2 lg:hidden">
          <Button
            variant="ghost"
            size="icon"
            onClick={toggleLang}
            className="border border-border/60"
          >
            <Languages className="h-5 w-5" />
            <span className="sr-only">Toggle language</span>
          </Button>
          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon">
                <Menu className="h-6 w-6" />
                <span className="sr-only">Toggle menu</span>
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-[85vw] sm:w-[400px] max-w-[400px]">
              <div className="flex flex-col space-y-2 mt-6">
                {navigation.map((item) => (
                  <Link
                    key={item.name}
                    href={item.href}
                    onClick={() => setOpen(false)}
                    className="flex items-center gap-3 px-4 py-3 min-h-[44px] text-base font-medium text-foreground hover:bg-muted rounded-lg transition-colors"
                  >
                    <item.icon className="h-5 w-5 text-primary shrink-0" />
                    {item.name}
                  </Link>
                ))}
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
