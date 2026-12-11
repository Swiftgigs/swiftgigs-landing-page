import type { Metadata } from 'next';
import { PageNav, PageFooter } from '@/components/page-nav';
import { AnimateIn } from '@/components/animate-in';
import { CheckCircle } from 'lucide-react';
import { ClosingCta } from '@/components/closing-cta';
import { PullQuote, StoryCard } from '@/components/blog-visuals';
import { PostHeader, MoreFromBlog, NumberedList } from '@/components/blog-layout';
import { T } from '@/components/lang';

export const metadata: Metadata = {
  title: 'Your First Swiftgigs Experience: What to Expect',
  description:
    'New to Swiftgigs? Whether you need a quick repair or want local gigs, here\'s exactly what happens from your first WhatsApp message to a completed task, step by step.',
  openGraph: {
    title: 'Your First Swiftgigs Experience: What to Expect',
    description: 'Step-by-step guide to your first Swiftgigs task, no surprises.',
    type: 'article',
    url: 'https://useswiftgigs.com/blog/getting-started-with-swiftgigs',
    images: [{ url: '/og-image.png', width: 1200, height: 630 }],
  },
  alternates: { canonical: 'https://useswiftgigs.com/blog/getting-started-with-swiftgigs' },
  other: {
    'article:published_time': '2026-05-04',
    'article:author': 'Swiftgigs',
    'article:section': 'Guide',
  },
};

const articleJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'HowTo',
  name: 'How to Book Your First Task on Swiftgigs',
  description: 'Step-by-step guide to booking your first task on Swiftgigs via WhatsApp.',
  url: 'https://useswiftgigs.com/blog/getting-started-with-swiftgigs',
  author: { '@type': 'Organization', name: 'Swiftgigs', url: 'https://useswiftgigs.com' },
  step: [
    { '@type': 'HowToStep', name: 'Describe your task', text: 'Message Swiftgigs on WhatsApp, pick a category, share your location and describe the task.' },
    { '@type': 'HowToStep', name: 'Choose a worker',          text: 'Pick a worker near you from the list.' },
    { '@type': 'HowToStep', name: 'Agree the price and pay',  text: 'Agree the price with the worker and pay through Swiftgigs. We keep the money safe.' },
    { '@type': 'HowToStep', name: 'Verify and meet',          text: 'Share the meeting code when the worker arrives and complete the task.' },
    { '@type': 'HowToStep', name: 'Confirm and pay',         text: 'Say the job is done so the worker is paid, then rate each other.' },
  ],
};

const steps = [
  { num: '01', title: 'Message Us and Tell Us the Job', body: 'Message the Swiftgigs WhatsApp number and tap "Request a service". Choose the kind of job, or just type what you need, like "my laptop screen is cracked" or "I need a cleaner in Lekki". Share your location. Then tell us about the job by typing or sending a voice note. You can add photos or videos if they help.' },
  { num: '02', title: 'Choose a Worker Near You',         body: 'We look for workers within 50 km of you first. You will see a list with each worker’s rating and how far they are. If nobody is close, you can look farther. Pick one, and they will get your request. They can accept or say no. If they say no, you go back to the list.' },
  { num: '03', title: 'Agree the Price and Pay Safely', body: 'You suggest a price. The worker can agree, say another price (and tell you why, by text or voice note), or say no. When you both agree, we send you a payment link. We keep your money safe. The worker does not get it yet.' },
  { num: '04', title: 'Verify, Meet, and Get It Done',    body: 'After you pay, we check anyone who has not been checked yet. Then we send you the worker’s ID photo and phone number, and a 4-digit meeting code. When the worker arrives, they tap "I\'ve arrived" and enter the code. Make sure the person at your door looks like the photo.' },
  { num: '05', title: 'Confirm and Rate',           body: 'When the worker says the job is done, you confirm it, and we pay the worker. If you do not reply, we pay the worker after 3 hours. If something is wrong, tell us instead. Both sides share what happened, and our support team decides. After that, you and the worker rate each other.' },
];

const tips = [
  { tip: 'Be specific',        detail: 'The more you tell us, the easier it is for a worker to say yes. Say when you need them, add photos, and mention anything special.' },
  { tip: 'Get ready before they come', detail: 'If the job needs things like cleaning products, tools or a gate code, have them ready before the worker comes.' },
  { tip: 'Keep your phone close',    detail: 'Keep WhatsApp notifications on so you see the worker’s price, your meeting code and our messages.' },
  { tip: 'Rate honestly', detail: 'Ratings help good workers get more jobs, and they help us keep the quality high.' },
];

export default function BlogPost3() {
  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col overflow-x-clip">
      <PageNav backHref="/blog" backLabel="Back to Blog" />

      <PostHeader slug="getting-started-with-swiftgigs" />

      <article className="max-w-2xl mx-auto px-4 sm:px-6 pt-10 md:pt-14 pb-14 md:pb-20 w-full">
        <div className="space-y-6 text-[1.0625rem] leading-[1.8] text-foreground/80 [&>div:first-child_p]:text-xl [&>div:first-child_p]:leading-relaxed [&>div:first-child_p]:text-foreground/90">
          <AnimateIn variant="fade-up">
            <p>
              <T>{"You can ask for help on Swiftgigs in about a minute, all on WhatsApp. Here is exactly what happens, from your first message until the job is done."}</T>
            </p>
          </AnimateIn>

          <NumberedList items={steps} />

          <AnimateIn variant="fade-up">
            <StoryCard
              name="Abdulkareem Yakubu"
              where="Closed beta"
              service="Beta tester"
              quote="The product is lovely and easy to move around. My one ask was stronger identity checks, so putting NIN verification in before launch is the right call."
              detail="Test run · This led to NIN checks"
            />
          </AnimateIn>

          <AnimateIn variant="fade-up">
            <PullQuote>
              <T>{"No forms. Just talk to us like you would talk to a person."}</T>
            </PullQuote>
          </AnimateIn>

          <AnimateIn variant="fade-up">
            <h2 className="text-2xl font-display font-bold mt-10 mb-4"><T>{"Tips to Get the Best Result"}</T></h2>
            <ul className="border-t border-border">
              {tips.map((item) => (
                <li key={item.tip} className="flex gap-3 py-4 border-b border-border">
                  <CheckCircle className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                  <p className="text-[15px] leading-relaxed text-foreground/65">
                    <span className="font-semibold text-foreground"><T>{item.tip}</T>.</span> <T>{item.detail}</T>
                  </p>
                </li>
              ))}
            </ul>
          </AnimateIn>

          <AnimateIn variant="fade-up">
            <h2 className="text-2xl font-display font-bold mt-10 mb-3"><T>{"Looking for work instead?"}</T></h2>
            <p>
              <T>{"Swiftgigs is for workers too. If you want jobs near you, join the waitlist and we will message you when we open for workers. You sign up on WhatsApp with your name, where you live, the work you do and your bank account. Before your first job, we check that your NIN matches the name on your bank account. Then customers near you can choose you, and we keep their payment safe until the job is done."}</T>
            </p>
          </AnimateIn>

          <AnimateIn variant="fade-up">
            <div className="rounded-3xl bg-muted/70 p-7 mt-8">
              <h3 className="text-lg font-display font-bold mb-3"><T>{"What If Something Goes Wrong?"}</T></h3>
              <p className="text-muted-foreground text-sm leading-relaxed">
                <T>{"Tell us about it from the job on WhatsApp. You and the worker each share your side, with text, photos, video or voice notes. Then our support team looks at both and decides: pay the worker, return the money to you, or share it between you. Your money stays safe until then. Please note that Swiftgigs' 10% fee also applies to refunds."}</T>
              </p>
            </div>
          </AnimateIn>
        </div>
      </article>

      <MoreFromBlog current="getting-started-with-swiftgigs" />
      <ClosingCta
        title="Ready to try Swiftgigs?"
        body="Tell us what you need once, then choose a worker near you."
      />

      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }} />
      <PageFooter />
    </div>
  );
}
