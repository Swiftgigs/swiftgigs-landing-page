'use client';

import Link from 'next/link';
import Image from 'next/image';
import { useEffect, useState } from 'react';
import { ArrowLeft } from 'lucide-react';
import { WhatsAppIcon } from '@/components/whatsapp-icon';
import { Button } from '@/components/ui/button';
import { T, LanguageSwitcher } from '@/components/lang';


export function PageNav({
  backHref = '/',
  backLabel = 'Back to Home',
}: {
  backHref?: string;
  backLabel?: string;
}) {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <div className="sticky top-0 z-50 px-3 sm:px-4 pt-2.5 sm:pt-3.5">
      <nav
        className={`relative max-w-5xl mx-auto rounded-full border backdrop-blur-2xl backdrop-saturate-150 transition-[background-color,border-color,box-shadow] duration-300 ${
          scrolled
            ? 'bg-white/65 border-white/70 shadow-[inset_0_1px_0_rgba(255,255,255,0.85),0_14px_44px_-18px_rgba(32,22,48,0.35)]'
            : 'bg-white/35 border-white/60 shadow-[inset_0_1px_0_rgba(255,255,255,0.8),0_8px_32px_-14px_rgba(32,22,48,0.2)]'
        }`}
      >
        <div className="pl-3.5 pr-2 sm:pl-4 sm:pr-2.5 h-14 flex items-center justify-between gap-3">
          <Link href="/" className="flex items-center shrink-0">
            <Image src="/logo-icon.png" alt="Swiftgigs logo" width={200} height={200}
              className="nav-logo-icon h-10 w-10 object-contain" priority />
            <span className="nav-logo-text -ml-2.5 text-[20px] font-display font-bold tracking-tight leading-none">wiftgigs</span>
          </Link>

          <Link
            href={backHref}
            className="hidden sm:inline-flex items-center gap-1.5 text-[13.5px] font-medium text-foreground/60 hover:text-foreground rounded-full px-4 py-2 hover:bg-muted transition-colors group absolute left-1/2 -translate-x-1/2"
          >
            <ArrowLeft className="w-3.5 h-3.5 group-hover:-translate-x-0.5 transition-transform" />
            <T>{backLabel}</T>
          </Link>

          <div className="flex items-center gap-1.5">
            <LanguageSwitcher />
            <Link
              href={backHref}
              aria-label={backLabel}
              className="sm:hidden rounded-full p-2.5 border border-border/70 hover:bg-muted transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
            </Link>
            <Link href="/waitlist">
              <Button size="sm" className="bg-primary hover:bg-primary/90 text-white rounded-full px-4 sm:px-5 font-semibold h-9">
                <WhatsAppIcon className="w-3.5 h-3.5 sm:mr-1" />
                <span className="hidden sm:inline"><T>Join the waitlist</T></span>
              </Button>
            </Link>
          </div>
        </div>
      </nav>
    </div>
  );
}

export { SiteFooter as PageFooter } from '@/components/site-footer';
