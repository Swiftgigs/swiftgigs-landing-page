import type { Metadata } from 'next';
import { PageNav, PageFooter } from '@/components/page-nav';
import { Globe, BookOpen, TrendingUp, Users, ChevronRight, Lightbulb, Rocket, Mail } from 'lucide-react';
import { PageHeader } from '@/components/page-header';
import { ClosingCta } from '@/components/closing-cta';
import { AnimateIn } from '@/components/animate-in';
import { T } from '@/components/lang';

export const metadata: Metadata = {
  title: 'Careers at Swiftgigs | Join Our Remote Internship Team',
  description:
    'Help us build the future of local work in Nigeria. Swiftgigs is looking for passionate interns to contribute to something revolutionary, fully remote, no experience required.',
  openGraph: {
    title: 'Careers at Swiftgigs | Join Our Remote Internship Team',
    description: 'Fully remote internships at an early-stage Nigerian startup building something revolutionary.',
    type: 'website',
    url: 'https://useswiftgigs.com/careers',
  },
  twitter: {
    title: 'Careers at Swiftgigs',
    description: 'Remote internships at an early-stage Nigerian startup.',
  },
  alternates: { canonical: 'https://useswiftgigs.com/careers' },
};

const whatYouGet = [
  {
    icon: BookOpen,
    title: 'Real Work Experience',
    desc: 'Work on a real product that real people use. These are not practice projects. Everything you make goes live.',
  },
  {
    icon: TrendingUp,
    title: 'Grow Fast',
    desc: 'A new startup moves fast. You will learn more here in 3 months than in a year at a big company.',
  },
  {
    icon: Globe,
    title: '100% Remote',
    desc: 'Work from anywhere in Nigeria, or anywhere in the world. We care about the work you do, not when or where you do it.',
  },
  {
    icon: Users,
    title: 'Direct Mentorship',
    desc: 'You will not be lost in a team of 200. You will work with the founders, and your ideas will be heard from day one.',
  },
  {
    icon: Rocket,
    title: 'Be There From the Start',
    desc: 'Join us at the very beginning. The people who help build Swiftgigs now will have helped shape it when it grows big.',
  },
  {
    icon: Lightbulb,
    title: 'Work You Can Be Proud Of',
    desc: 'Everything you work on is real and live. You leave with work you are proud to show, not just ideas on paper.',
  },
];

const roles = [
  {
    title: 'Product & Growth Intern',
    skills: ['Marketing', 'Content', 'Social Media', 'Community'],
    description: 'Help us tell the Swiftgigs story. You will make posts, run our social media pages, try new ideas to reach more people, and talk to real users. If you know what Nigerians like to see online, this role is for you.',
    ideal: 'Someone who is curious about marketing and wants to see how a startup really works from day one.',
  },
  {
    title: 'Operations & Support Intern',
    skills: ['Communication', 'Problem Solving', 'WhatsApp', 'Organisation'],
    description: 'Be the voice of Swiftgigs. You will talk to customers and workers, find what is not working, and help us fix it. If you are the person who makes things run smoothly, we need you.',
    ideal: 'Someone who is organised, kind, and enjoys solving people’s problems quickly.',
  },
  {
    title: 'Tech & Product Intern',
    skills: ['Next.js', 'React', 'TypeScript', 'Design'],
    description: 'Work on the Swiftgigs website and the tools we use to run the business. No long waiting. Just useful work that goes live.',
    ideal: 'A developer or designer who wants to work on a real product, not another practice project.',
  },
];

const eyebrow = 'text-sm font-semibold text-primary mb-3';
const heading = 'font-display font-bold tracking-[-0.02em] leading-[1.1] text-3xl md:text-[2.6rem]';
const card = 'rounded-3xl bg-card shadow-[0_2px_16px_-6px_rgba(32,22,48,0.1)]';

export default function CareersPage() {
  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col overflow-x-clip">
      <PageNav />

      <PageHeader
        eyebrow="Join the team"
        title="We are just getting started. Want to join us?"
        intro="Swiftgigs is a new company building something useful for Nigeria. We are a small team, we move fast, and we learn as we go."
      />

      {/* Honest pitch */}
      <section className="border-t border-border px-4 sm:px-6 py-16 md:py-28">
        <div className="max-w-6xl mx-auto grid md:grid-cols-[0.8fr_1.2fr] gap-8 md:gap-20">
          <div>
            <p className={eyebrow}><T>{"The honest version"}</T></p>
            <h2 className={heading}><T>{"The simple truth."}</T></h2>
          </div>
          <div className="space-y-6 text-foreground/65 leading-relaxed text-[17px] md:text-lg">
            <p>
              <T>{"We will not pretend to be something we are not. We are at the very beginning. We have no big investors, no fancy office and no salaries yet. We have a real problem to solve, a real product, and a real chance for you to help shape it."}</T>
            </p>
            <p>
              <T>{"We are looking for people who learn by doing, not by watching. People who see something half-built and want to help finish it. People who would rather say \"I helped build that\" than \"I worked there.\""}</T>
            </p>
            <p>
              <T>{"If that sounds like you, we want to hear from you. Every role is remote, so you can work from home. Everyone can see the work you do. And when Swiftgigs grows, the people who came first will grow with it."}</T>
            </p>
          </div>
        </div>
      </section>

      {/* What you get */}
      <section className="border-y border-border bg-muted/40 px-4 sm:px-6 py-16 md:py-28">
        <div className="max-w-6xl mx-auto">
          <div className="max-w-2xl mb-10 md:mb-14">
            <p className={eyebrow}><T>{"What you get"}</T></p>
            <h2 className={`${heading} mb-4`}><T>{"Not money. Something better."}</T></h2>
            <p className="text-lg text-foreground/60"><T>{"We cannot pay you yet. But here is what you get from working with us."}</T></p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {whatYouGet.map(({ icon: Icon, title, desc }, i) => (
              <AnimateIn key={title} variant="fade-up" delay={(i % 3) * 80}>
                <div className={`${card} h-full p-7 sm:p-8`}>
                  <Icon className="size-7 text-primary mb-6" strokeWidth={1.5} />
                  <h3 className="font-display font-bold text-xl mb-2"><T>{title}</T></h3>
                  <p className="text-[15px] text-foreground/60 leading-relaxed"><T>{desc}</T></p>
                </div>
              </AnimateIn>
            ))}
          </div>
        </div>
      </section>

      {/* Open roles */}
      <section className="px-4 sm:px-6 py-16 md:py-28">
        <div className="max-w-4xl mx-auto">
          <p className={eyebrow}><T>{"Open roles"}</T></p>
          <h2 className={`${heading} mb-4`}><T>{"Where you can help."}</T></h2>
          <p className="text-lg text-foreground/60 mb-10 md:mb-14"><T>{"All roles are remote internships. You do not need experience. You only need to be curious and ready to work hard."}</T></p>
          <div className="space-y-5">
            {roles.map((role) => (
              <AnimateIn key={role.title} variant="fade-up">
                <article className={`${card} p-7 sm:p-10`}>
                  <p className="text-[13px] font-semibold text-primary mb-2"><T>{"Internship · Remote · Unpaid"}</T></p>
                  <h3 className="font-display font-bold text-2xl mb-3"><T>{role.title}</T></h3>
                  <p className="text-foreground/65 leading-relaxed mb-5"><T>{role.description}</T></p>
                  <p className="text-sm text-foreground/55 leading-relaxed mb-2">
                    <span className="font-semibold text-foreground"><T>{"Ideal for:"}</T></span> <T>{role.ideal}</T>
                  </p>
                  <p className="text-sm text-foreground/45 mb-6">{role.skills.map((k, i) => (<span key={k}>{i > 0 && ' · '}<T>{k}</T></span>))}</p>
                  <a href={`mailto:elliot@useswiftgigs.com?subject=Internship Application: ${encodeURIComponent(role.title)}`}
                    className="inline-flex items-center gap-0.5 text-[15px] font-semibold text-primary hover:underline underline-offset-4">
                    <T>{"Apply for this role"}</T> <ChevronRight className="w-4 h-4" />
                  </a>
                </article>
              </AnimateIn>
            ))}
          </div>
        </div>
      </section>

      <ClosingCta
        title="Have a different skill?"
        body="We are open to ideas. If you have a skill and want to help build Swiftgigs, tell us who you are and what you can do."
        action={{ href: 'mailto:elliot@useswiftgigs.com?subject=I want to contribute to Swiftgigs', label: 'Reach out', icon: Mail }}
        note={null}
      />

      <PageFooter />
    </div>
  );
}
