import type { Metadata } from 'next';
import { PageNav, PageFooter } from '@/components/page-nav';
import { AnimateIn } from '@/components/animate-in';
import { ClosingCta } from '@/components/closing-cta';
import { PullQuote, StoryCard } from '@/components/blog-visuals';
import { PostHeader, MoreFromBlog, NumberedList } from '@/components/blog-layout';
import { T } from '@/components/lang';

export const metadata: Metadata = {
  title: '5 Everyday Tasks You Should Stop Doing Yourself',
  description:
    'Your time is worth more than you think. Here are 5 common tasks Nigerians outsource, how to find odd jobs and quick repairs near you, and why the math works in your favour.',
  openGraph: {
    title: '5 Everyday Tasks You Should Stop Doing Yourself',
    description: '5 common tasks to delegate to Swiftgigs workers and reclaim your time.',
    type: 'article',
    url: 'https://useswiftgigs.com/blog/tasks-to-delegate',
    images: [{ url: '/og-image.png', width: 1200, height: 630 }],
  },
  alternates: { canonical: 'https://useswiftgigs.com/blog/tasks-to-delegate' },
  other: {
    'article:published_time': '2026-05-04',
    'article:author': 'Swiftgigs',
    'article:section': 'Productivity',
  },
};

const articleJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Article',
  headline: '5 Everyday Tasks You Should Stop Doing Yourself',
  description: '5 common tasks to delegate to Swiftgigs workers and reclaim your time.',
  datePublished: '2026-05-04',
  author: { '@type': 'Organization', name: 'Swiftgigs', url: 'https://useswiftgigs.com' },
  publisher: { '@type': 'Organization', name: 'Swiftgigs', logo: { '@type': 'ImageObject', url: 'https://useswiftgigs.com/logo-icon.png' } },
  url: 'https://useswiftgigs.com/blog/tasks-to-delegate',
};

const tasks = [
  { num: '01', title: 'Weekly Grocery Runs', body: 'A trip to the supermarket can take 2 to 3 hours of your weekend. You travel, queue, load and unpack. Send a Swiftgigs errand runner with your shopping list instead. They can buy groceries, shop at the market or pick up your medicine. Tell them the exact brands, how much you want and your budget, and it will be brought to your door. Your Saturday afternoon is yours again.' },
  { num: '02', title: 'Home Deep Cleaning', body: 'Cleaning a 3-bedroom flat well takes 4 to 6 hours of hard work. That is half of your Saturday gone. Our cleaners, whose NIN we have checked, will mop, scrub, dust and tidy while you rest or do other things. You come home to a clean house and you did not lift a finger.' },
  { num: '03', title: 'Office & Business Errands', body: 'Paying money into the bank, dropping documents, paying bills, picking up parcels: each one is small, but together they take many hours of a business owner’s week. Every hour you spend on an errand is an hour you are not earning. Let a Swiftgigs runner do the running around while you focus on your business.' },
  { num: '04', title: 'Airport & Bus Park Pickups', body: 'Lagos traffic is famous, and you never know how bad it will be. Going to a bus park or the airport to collect a parcel, some equipment or a visitor can cost you 2 to 4 hours in traffic. A Swiftgigs helper can make the trip for you while you get on with your day. You can chat with them on WhatsApp the whole time.' },
  { num: '05', title: 'Moving & Packing Assistance', body: 'Whether you are moving to a new flat or just rearranging a room, carrying heavy furniture and boxes is tiring and slow. You can end up with a sore body, or with broken things. Our moving helpers will pack with care, load the vehicle and unpack at the other end, so you can settle in faster.' },
];

export default function BlogPost2() {
  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col overflow-x-clip">
      <PageNav backHref="/blog" backLabel="Back to Blog" />

      <PostHeader slug="tasks-to-delegate" />

      <article className="max-w-2xl mx-auto px-4 sm:px-6 pt-10 md:pt-14 pb-14 md:pb-20 w-full">
        <div className="space-y-6 text-[1.0625rem] leading-[1.8] text-foreground/80 [&>div:first-child_p]:text-xl [&>div:first-child_p]:leading-relaxed [&>div:first-child_p]:text-foreground/90">
          <AnimateIn variant="fade-up">
            <p>
              <T>{"Your time is worth a lot. Yet most of us spend many hours every week on jobs that someone else could do for us, and it often costs less than you think."}</T>
            </p>
          </AnimateIn>
          <AnimateIn variant="fade-up">
            <p>
              <T>{"Think about it this way. Do not only count what help costs you. Count what it costs you when you do not get help. Every hour you spend on a job someone else could do is an hour taken from your work, your family, your rest, or your future."}</T>
            </p>
          </AnimateIn>
          <AnimateIn variant="fade-up">
            <PullQuote>
              <T>{"Do not only count what help costs. Count what it costs you to go without it."}</T>
            </PullQuote>
          </AnimateIn>

          <AnimateIn variant="fade-up">
            <p><T>{"Here are five jobs that Swiftgigs customers like to hand to someone else, and why it makes sense."}</T></p>
          </AnimateIn>

          <NumberedList items={tasks} />

          <AnimateIn variant="fade-up">
            <h2 className="text-2xl font-display font-bold mt-10 mb-3"><T>{"Looking for “small jobs near me”?"}</T></h2>
            <p>
              <T>{"It is the same for smaller jobs. Putting furniture together, fixing a leaking tap or sorting out a faulty gadget can quietly eat your weekend. If you have ever looked for a laptop repairer near you, or spent days trying to find a repair shop you can trust, you know how it feels. Just describe the problem in a WhatsApp message and choose a worker near you from the list. We keep your money safe until the job is done."}</T>
            </p>
          </AnimateIn>

          <AnimateIn variant="fade-up">
            <h2 className="text-2xl font-display font-bold mt-10 mb-3"><T>{"Or find work yourself"}</T></h2>
            <p>
              <T>{"If you want to find work near you, the same WhatsApp chat lets you earn too. We check every worker’s NIN before their first job, we keep customers’ payments safe, and there is no app to install. Join the waitlist to be first in line when we open for workers."}</T>
            </p>
          </AnimateIn>

          <AnimateIn variant="fade-up">
            <StoryCard
              name="Amos Lucky"
              where="Closed beta"
              service="Beta tester"
              quote="Delegating through a chat I already use meant there was nothing to install and nothing to figure out."
              detail="Test run · Tried an errand from start to finish"
            />
          </AnimateIn>

          <AnimateIn variant="fade-up">
            <div className="rounded-3xl bg-muted/70 p-7 mt-10">
              <h3 className="text-lg font-display font-bold mb-3"><T>{"The Maths Is Simple"}</T></h3>
              <p className="text-muted-foreground text-sm leading-relaxed">
                <T>{"Say your time is worth ₦5,000 every hour. You spend 4 hours on a job that a Swiftgigs worker could do for ₦3,000. You have lost about ₦17,000 of your time. Even worse, you have lost 4 hours that you can never get back."}</T>
              </p>
            </div>
          </AnimateIn>
        </div>
      </article>

      <MoreFromBlog current="tasks-to-delegate" />
      <ClosingCta
        title="Start delegating today"
        body="Tell us what you need, choose a worker near you and agree the price in the chat."
      />

      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }} />
      <PageFooter />
    </div>
  );
}
