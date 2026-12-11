import type { Metadata } from 'next';
import { PageNav, PageFooter } from '@/components/page-nav';
import { AnimateIn } from '@/components/animate-in';
import { ArrowUpRight } from 'lucide-react';
import { PageHeader } from '@/components/page-header';
import { ClosingCta } from '@/components/closing-cta';
import Image from 'next/image';
import { WHATSAPP_LINK, WHATSAPP_DISPLAY } from '@/lib/site-config';
import { T } from '@/components/lang';

export const metadata: Metadata = {
  title: 'About Swiftgigs | Building Nigeria\'s Most Trusted Task Platform',
  description:
    'Swiftgigs is a gig platform built inside WhatsApp, so Nigerians can find and do gigs without downloading another app. Meet the founder and read the story.',
  openGraph: {
    title: 'About Swiftgigs | Building Nigeria\'s Most Trusted Task Platform',
    description: 'Our mission, values, and the founder story behind Swiftgigs.',
    type: 'website',
    url: 'https://useswiftgigs.com/about',
  },
  twitter: {
    title: 'About Swiftgigs',
    description: 'Our mission, values, and the story behind Swiftgigs.',
  },
  alternates: { canonical: 'https://useswiftgigs.com/about' },
};

const stats = [
  { value: '20',   label: 'people who tested it' },
  { value: '15',   label: 'kinds of jobs' },
  { value: '100%', label: 'payments kept safe' },
];

const values = [
  { title: 'Speed',     desc: 'Your time is valuable. We build everything to save it and make things easy.' },
  { title: 'Trust',     desc: 'We check every worker’s NIN before their first job, and we keep your money safe until the job is done. Safety comes first.' },
  { title: 'Community', desc: 'More than a market. Skilled people earn real money, and everyone else gets help more easily.' },
];

const differentiators = [
  'No app to download. It all happens on WhatsApp',
  'We check every worker’s NIN before their first job, and you get a meeting code for your door',
  'We keep your money safe. You pay the worker only when you are happy',
  'Made for Nigeria and how Nigerians live',
  'Our support team looks into every complaint',
  'Fair prices for customers and workers',
];

const eyebrow = 'text-sm font-semibold text-primary mb-3';
const heading = 'font-display font-bold tracking-[-0.02em] leading-[1.1] text-3xl md:text-[2.6rem]';

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col overflow-x-clip">
      <PageNav />

      <PageHeader
        eyebrow="About Swiftgigs"
        title="Jobs and help, inside the app you already open."
        intro="No new app to learn. Swiftgigs brings jobs and help to WhatsApp, where you already are every day."
      />

      {/* Story */}
      <section className="border-t border-border py-16 md:py-28 px-4 sm:px-6">
        <div className="max-w-6xl mx-auto grid md:grid-cols-[0.8fr_1.2fr] gap-8 md:gap-20">
          <AnimateIn variant="fade-up">
            <p className={eyebrow}><T>{"How it started"}</T></p>
            <h2 className={heading}><T>{"So easy, you will keep using it."}</T></h2>
          </AnimateIn>
          <div className="space-y-6 text-foreground/65 leading-relaxed text-[17px] md:text-lg">
            {[
                'We wanted to build something so easy that people keep coming back to it. It should never take you away from the apps you love, or ask you to download one more.',
                'The answer was WhatsApp. People open it many times a day anyway, so help reaches them where they already are. A WhatsApp message feels normal. It does not feel like spam from an app you forgot you installed. And almost everyone in Africa uses WhatsApp, so Swiftgigs works on almost any phone.',
                'Finding someone you can trust to help you in Nigeria is harder than it should be. Referrals fall through, and people do not show up. At the same time, millions of skilled and hardworking Nigerians are looking for ways to earn. The skill is there. The people who need help are there. What was missing was a safe and easy way to bring them together.',
                'We have finished a test run with 20 people. They tried everything from asking for help to paying safely. Their feedback changed the product. The biggest thing they asked for was stronger ID checks, so we now check each worker’s NIN and match it to their bank account name. Our waitlist is open, and we are signing up our first workers now.',
              ].map((para, i) => (
              <AnimateIn key={i} variant="fade-up" delay={i * 80}>
                <p><T>{para}</T></p>
              </AnimateIn>
            ))}
          </div>
        </div>
      </section>

      {/* Founder */}
      <section className="px-4 sm:px-6 pb-16 md:pb-28">
        <AnimateIn variant="fade-up">
          <div className="max-w-6xl mx-auto grid md:grid-cols-[20rem_1fr] lg:grid-cols-[24rem_1fr] overflow-hidden rounded-3xl bg-card shadow-[0_2px_16px_-6px_rgba(32,22,48,0.1)]">
            {/* the cut-out runs off its own left, right and bottom edges, so the panel is exactly as wide as the photo */}
            <div className="bg-secondary flex items-end">
              <Image src="/elliot-lucky.png" alt="Elliot Lucky, founder of Swiftgigs"
                width={768} height={1132} sizes="(min-width: 1024px) 384px, (min-width: 768px) 320px, 100vw"
                className="block w-full h-auto" />
            </div>
            <div className="self-center p-7 sm:p-12">
              <p className={eyebrow}><T>{"The founder"}</T></p>
              <h2 className={`${heading} mb-5`}>Elliot Lucky</h2>
              <p className="text-foreground/65 leading-relaxed text-[17px] md:text-lg mb-6">
                <T>{"Elliot started Swiftgigs. He is a software developer, and he designed and built the whole product himself."}</T>
              </p>
              <a href="https://elliotlucky.com" target="_blank" rel="noopener noreferrer"
                className="inline-flex items-center gap-1 font-semibold text-primary hover:underline underline-offset-4">
                elliotlucky.com <ArrowUpRight className="w-4 h-4" />
              </a>
            </div>
          </div>
        </AnimateIn>
      </section>

      {/* Mission + numbers */}
      <section className="border-y border-border bg-muted/40 px-4 sm:px-6 py-16 md:py-28 text-center">
        <AnimateIn variant="fade-up" className="max-w-4xl mx-auto">
          <p className={eyebrow}><T>{"Mission"}</T></p>
          <p className={`${heading} text-balance mb-12`}>
            <T>{"Make it easy for every Nigerian to get everyday help quickly, and give the people who do the work a real income."}</T>
          </p>
          <p className={eyebrow}><T>{"Vision"}</T></p>
          <p className="text-lg text-foreground/60 leading-relaxed max-w-xl mx-auto">
            <T>{"To be the place all over Africa where you find trusted help near you, in any city, for any job."}</T>
          </p>
          <dl className="mt-14 grid grid-cols-3 divide-x divide-border">
            {stats.map((st) => (
              <div key={st.label} className="flex flex-col-reverse px-2">
                <dt className="text-xs md:text-sm text-foreground/50"><T>{st.label}</T></dt>
                <dd className="font-display font-bold text-3xl md:text-5xl tracking-tight mb-1">{st.value}</dd>
              </div>
            ))}
          </dl>
        </AnimateIn>
      </section>

      {/* Values */}
      <section className="px-4 sm:px-6 py-16 md:py-28">
        <div className="max-w-6xl mx-auto">
          <h2 className={`${heading} mb-10`}><T>{"What we stand for"}</T></h2>
          <div className="grid md:grid-cols-3 gap-5">
            {values.map((v, i) => (
              <AnimateIn key={v.title} variant="fade-up" delay={i * 80}>
                <div className="h-full rounded-3xl bg-card p-7 sm:p-9 shadow-[0_2px_16px_-6px_rgba(32,22,48,0.1)]">
                  <h3 className="font-display font-bold text-2xl mb-3"><T>{v.title}</T></h3>
                  <p className="text-foreground/60 leading-relaxed"><T>{v.desc}</T></p>
                </div>
              </AnimateIn>
            ))}
          </div>
        </div>
      </section>

      {/* Built different */}
      <section className="px-4 sm:px-6 pb-16 md:pb-28">
        <div className="max-w-6xl mx-auto grid md:grid-cols-[0.8fr_1.2fr] gap-8 md:gap-20">
          <div>
            <p className={eyebrow}><T>{"Why Swiftgigs"}</T></p>
            <h2 className={heading}><T>{"Not like the others."}</T></h2>
          </div>
          <ul className="border-t border-border">
            {differentiators.map((point) => (
              <li key={point} className="border-b border-border py-5 text-[17px] text-foreground/75"><T>{point}</T></li>
            ))}
          </ul>
        </div>
      </section>

      <ClosingCta
        title="Ready to try it?"
        body="Join the Nigerians who are finding out how easy it is to get things done."
        secondary={{ href: '/careers', label: 'Join our team' }}
        note={
          <p>
            <T>{"Questions? WhatsApp us on"}</T>{' '}
            <a href={WHATSAPP_LINK} target="_blank" rel="noopener noreferrer" className="font-semibold text-primary hover:underline underline-offset-4">{WHATSAPP_DISPLAY}</a>.
          </p>
        }
      />

      <PageFooter />
    </div>
  );
}
