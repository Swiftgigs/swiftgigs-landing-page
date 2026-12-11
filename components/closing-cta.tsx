import Link from 'next/link';
import { ChevronRight } from 'lucide-react';
import { WhatsAppIcon } from '@/components/whatsapp-icon';
import { T } from '@/components/lang';

/* The page-closing invitation: one headline, one line, one button. */
export function ClosingCta({
  title, body, secondary,
  action = { href: '/waitlist', label: 'Join the waitlist', icon: WhatsAppIcon },
  note = 'Launching soon · No commitments · Available across Nigeria',
}: {
  title: React.ReactNode;
  body: string;
  secondary?: { href: string; label: string };
  action?: { href: string; label: string; icon: React.ComponentType<{ className?: string }> };
  note?: React.ReactNode;
}) {
  return (
    <section className="border-t border-border bg-secondary/40 px-4 sm:px-6 py-20 md:py-32 text-center">
      <div className="max-w-2xl mx-auto">
        <h2 className="font-display font-bold text-[2.25rem] md:text-[3.5rem] leading-[1.06] tracking-[-0.02em] text-balance mb-5">
          <T>{title}</T>
        </h2>
        <p className="text-lg md:text-xl text-foreground/60 leading-relaxed text-balance mb-9"><T>{body}</T></p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-5 sm:gap-8">
          <Link href={action.href}
            className="inline-flex h-12 items-center gap-2 rounded-full bg-primary px-7 text-[15px] font-semibold text-white hover:bg-primary/90 transition-colors">
            <action.icon className="w-4 h-4" />
            <T>{action.label}</T>
          </Link>
          {secondary && (
            <Link href={secondary.href}
              className="inline-flex items-center gap-0.5 text-[15px] font-semibold text-primary hover:underline underline-offset-4">
              <T>{secondary.label}</T> <ChevronRight className="w-4 h-4" />
            </Link>
          )}
        </div>
        <div className="mt-8 space-y-1.5 text-[13px] text-foreground/45">{typeof note === 'string' ? <T>{note}</T> : note}</div>
      </div>
    </section>
  );
}
