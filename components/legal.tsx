import { Mail } from 'lucide-react';
import { WhatsAppIcon } from '@/components/whatsapp-icon';
import { WHATSAPP_LINK, WHATSAPP_DISPLAY } from '@/lib/site-config';

export type LegalSectionData = {
  num: string;
  title: string;
  body?: string;
  bullets?: string[];
  isContact?: boolean;
};

export function LegalSummary({ title, points }: { title: string; points: string[] }) {
  return (
    <div className="rounded-3xl bg-muted/70 p-7 sm:p-9 mb-6">
      <h2 className="font-display font-bold text-xl mb-5">{title}</h2>
      <ul className="grid sm:grid-cols-2 gap-x-8 gap-y-3 text-sm leading-relaxed text-foreground/65 list-disc pl-4 marker:text-primary">
        {points.map((point) => <li key={point}>{point}</li>)}
      </ul>
    </div>
  );
}

export function LegalSection({ title, num, children }: { title: string; num?: string; children: React.ReactNode }) {
  return (
    <section className="scroll-mt-24 border-b border-border last:border-b-0 py-10">
      <h2 className="font-display font-bold text-2xl leading-snug tracking-[-0.01em] mb-4">
        {num && <span className="text-foreground/35 tabular-nums mr-3">{num}</span>}
        {title}
      </h2>
      <div className="space-y-4 text-foreground/65 leading-relaxed wrap-break-word">{children}</div>
    </section>
  );
}

export function BulletList({ items }: { items: string[] }) {
  return (
    <ul className="space-y-2.5 list-disc pl-5 text-[15px] marker:text-primary">
      {items.map((item) => <li key={item}>{item}</li>)}
    </ul>
  );
}

export function ContactLinks({ email, emailNote }: { email: { address: string; href: string }; emailNote: string }) {
  const card = 'flex items-center gap-3 rounded-2xl bg-card p-5 shadow-[0_2px_16px_-6px_rgba(32,22,48,0.1)] hover:shadow-[0_12px_30px_-14px_rgba(32,22,48,0.25)] transition-shadow';
  return (
    <div className="grid sm:grid-cols-2 gap-4 pt-1">
      <a href={WHATSAPP_LINK} target="_blank" rel="noopener noreferrer" className={card}>
        <WhatsAppIcon className="w-5 h-5 text-primary shrink-0" />
        <span className="min-w-0">
          <span className="block text-sm font-semibold text-foreground">WhatsApp Support</span>
          <span className="block text-xs">{WHATSAPP_DISPLAY} · Fastest response time</span>
        </span>
      </a>
      <a href={email.href} className={card}>
        <Mail className="w-5 h-5 text-primary shrink-0" />
        <span className="min-w-0">
          <span className="block text-sm font-semibold text-foreground break-all">{email.address}</span>
          <span className="block text-xs">{emailNote}</span>
        </span>
      </a>
    </div>
  );
}

export function LegalSections({ sections, emailNote }: { sections: LegalSectionData[]; emailNote: string }) {
  return sections.map((s) => (
    <LegalSection key={s.num} num={s.num} title={s.title}>
      {s.body && <p>{s.body}</p>}
      {s.bullets && <BulletList items={s.bullets} />}
      {s.isContact && (
        <ContactLinks email={{ address: 'support@useswiftgigs.com', href: 'mailto:support@useswiftgigs.com' }} emailNote={emailNote} />
      )}
    </LegalSection>
  ));
}
