import Link from 'next/link';
import Image from 'next/image';
import { WhatsAppIcon } from '@/components/whatsapp-icon';
import { MetaIcon } from '@/components/meta-icon';
import { FooterBackdrop } from '@/components/footer-backdrop';
import { AnimateIn } from '@/components/animate-in';
import { WHATSAPP_LINK } from '@/lib/site-config';
import { T, LanguagePills } from '@/components/lang';

const columns = [
  {
    title: 'Company',
    links: [
      { label: 'About', href: '/about' },
      { label: 'Blog', href: '/blog' },
      { label: 'Careers', href: '/careers' },
    ],
  },
  {
    title: 'Legal',
    links: [
      { label: 'Terms & Conditions', href: '/terms' },
      { label: 'Privacy Policy', href: '/privacy' },
      { label: 'Data Deletion', href: '/data-deletion' },
    ],
  },
  {
    title: 'Contact',
    links: [
      { label: 'Waitlist', href: '/waitlist' },
      { label: 'WhatsApp', href: WHATSAPP_LINK, external: true },
      { label: 'Email', href: 'mailto:support@useswiftgigs.com', external: true },
    ],
  },
];

export function SiteFooter() {
  return (
    <footer id="footer" className="relative mt-auto overflow-hidden bg-ink text-white">
      <FooterBackdrop />

      <div className="relative mx-auto max-w-6xl px-5 pb-8 pt-12 sm:px-6 md:pt-16">
        <div className="grid grid-cols-2 gap-x-6 gap-y-9 md:grid-cols-3 md:gap-x-8 md:gap-y-12 lg:grid-cols-[1.5fr_1fr_1fr_1fr] lg:gap-10">
          <AnimateIn className="col-span-2 md:col-span-3 lg:col-span-1">
            <Link href="/" className="inline-flex items-center gap-2.5">
              <span className="flex size-9 items-center justify-center overflow-hidden rounded-xl bg-white">
                <Image src="/logo-icon.png" alt="" width={64} height={64} className="size-full scale-[1.7] object-cover" />
              </span>
              <span className="font-display text-xl font-bold tracking-tight">Swiftgigs</span>
            </Link>
            <p className="mt-4 max-w-[19rem] md:max-w-md text-[15px] leading-relaxed text-white/55">
              <T>Trusted local help for everyday jobs, all on WhatsApp.</T>
            </p>
            <Link
              href="/waitlist"
              className="mt-6 hidden items-center gap-2 rounded-full bg-white px-5 py-2.5 text-sm font-semibold text-ink transition-opacity hover:opacity-90 sm:inline-flex"
            >
              <WhatsAppIcon className="size-4 text-[#25D366]" />
              <T>{"Join the waitlist"}</T>
            </Link>
          </AnimateIn>

          {columns.map((col, i) => (
            <AnimateIn key={col.title} delay={120 + i * 90} className={col.title === 'Contact' ? 'col-span-2 md:col-span-1' : ''}>
            <nav aria-label={col.title}>
              <h4 className="mb-3 text-[13px] font-semibold text-white md:mb-4"><T>{col.title}</T></h4>
              <ul className={`text-[15px] text-white/55 md:text-[14px] ${col.title === 'Contact' ? 'flex flex-wrap gap-x-6 gap-y-2 md:block md:space-y-3' : 'space-y-2.5 md:space-y-3'}`}>
                {col.links.map((l) => (
                  <li key={l.label}>
                    {l.external ? (
                      <a href={l.href} {...(l.href.startsWith('http') ? { target: '_blank', rel: 'noopener noreferrer' } : {})} className="inline-block py-0.5 transition-colors hover:text-white"><T>{l.label}</T></a>
                    ) : (
                      <Link href={l.href} className="inline-block py-0.5 transition-colors hover:text-white"><T>{l.label}</T></Link>
                    )}
                  </li>
                ))}
              </ul>
            </nav>
            </AnimateIn>
          ))}
        </div>

        <div className="mt-10 border-t border-white/10 pt-6 md:mt-16">
          <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
            <ul className="flex flex-wrap gap-x-6 gap-y-3">
              <li className="flex items-center gap-2.5">
                <Image src="/cac-logo.png" alt="" width={585} height={579} className="size-6 rounded-full bg-white object-contain" />
                <span className="text-[13px] text-white/60"><T>{"CAC registered business"}</T></span>
              </li>
              <li className="flex items-center gap-2.5">
                <span className="flex size-6 items-center justify-center rounded-full bg-white">
                  <MetaIcon className="h-auto w-[15px]" />
                </span>
                <span className="text-[13px] text-white/60"><T>{"Meta verified business"}</T></span>
              </li>
            </ul>
            <LanguagePills dark className="lg:order-last" />
            <p className="text-[12.5px] leading-relaxed text-white/40 md:text-[13px]">
              &copy; 2026 Swiftgigs Technologies LTD. All rights reserved.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
