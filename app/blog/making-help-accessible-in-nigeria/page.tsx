import type { Metadata } from 'next';
import { PageNav, PageFooter } from '@/components/page-nav';
import { AnimateIn } from '@/components/animate-in';
import { ClosingCta } from '@/components/closing-cta';
import { PullQuote, StoryCard, StatStrip } from '@/components/blog-visuals';
import { PostHeader, MoreFromBlog, NumberedList } from '@/components/blog-layout';
import { T } from '@/components/lang';

export const metadata: Metadata = {
  title: 'How Swiftgigs Is Making Everyday Help More Accessible in Nigeria',
  description:
    'Searching for odd jobs around you, local gigs, or a trusted local repair shop shouldn\'t be hard. Here\'s the story behind Swiftgigs and how we\'re changing local services in Nigeria.',
  openGraph: {
    title: 'How Swiftgigs Is Making Everyday Help More Accessible in Nigeria',
    description: 'The story behind Swiftgigs and how we\'re changing local services in Nigeria.',
    type: 'article',
    url: 'https://useswiftgigs.com/blog/making-help-accessible-in-nigeria',
    images: [{ url: '/og-image.png', width: 1200, height: 630 }],
  },
  twitter: {
    title: 'How Swiftgigs Is Making Everyday Help More Accessible in Nigeria',
    description: 'The story behind Swiftgigs and our mission to change local services.',
  },
  alternates: { canonical: 'https://useswiftgigs.com/blog/making-help-accessible-in-nigeria' },
  other: {
    'article:published_time': '2026-05-04',
    'article:author': 'Swiftgigs',
    'article:section': 'Company',
  },
};

const articleJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Article',
  headline: 'How Swiftgigs Is Making Everyday Help More Accessible in Nigeria',
  description: 'The story behind Swiftgigs and how we\'re changing local services in Nigeria.',
  datePublished: '2026-05-04',
  author: { '@type': 'Organization', name: 'Swiftgigs', url: 'https://useswiftgigs.com' },
  publisher: { '@type': 'Organization', name: 'Swiftgigs', logo: { '@type': 'ImageObject', url: 'https://useswiftgigs.com/logo-icon.png' } },
  url: 'https://useswiftgigs.com/blog/making-help-accessible-in-nigeria',
  mainEntityOfPage: 'https://useswiftgigs.com/blog/making-help-accessible-in-nigeria',
};

export default function BlogPost1() {
  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col overflow-x-clip">
      <PageNav backHref="/blog" backLabel="Back to Blog" />

      {/* Header */}
      <PostHeader slug="making-help-accessible-in-nigeria" />

      <article className="max-w-2xl mx-auto px-4 sm:px-6 pt-10 md:pt-14 pb-14 md:pb-20 w-full">
        <div className="space-y-6 text-[1.0625rem] leading-[1.8] text-foreground/80 [&>div:first-child_p]:text-xl [&>div:first-child_p]:leading-relaxed [&>div:first-child_p]:text-foreground/90">
          <AnimateIn variant="fade-up">
            <p>
              <T>{"Nigerians work very hard. From Lagos to Abuja, people are building businesses, raising families and pushing forward every single day. But all this hard work has a hidden cost: the hours and energy we spend on everyday jobs that someone else could do for us."}</T>
            </p>
          </AnimateIn>

          <AnimateIn variant="fade-up">
            <p>
              <T>{"Think about it. How much time do you spend on errands that someone else could run for you? How often have you wished for good help to clean your house, collect something from across town, or do a quick repair? Maybe you have searched “laptop repair near me”, or tried to find a repair shop you can trust, and the person you were sent to never showed up. Each one is small, but together they take hours of your week."}</T>
            </p>
          </AnimateIn>

          <AnimateIn variant="fade-up">
            <p>
              <T>{"The problem is not that there is no help. Nigeria has millions of skilled and hardworking people who want ways to earn, from small jobs near them to full-day work. The problem is finding the right person quickly, knowing you can trust them, and having a safe way to pay."}</T>
            </p>
          </AnimateIn>

          <AnimateIn variant="fade-up">
            <h2 className="text-2xl font-display font-bold mt-10 mb-2"><T>{"This is exactly what Swiftgigs was built to fix."}</T></h2>
            <p>
              <T>{"We started with a simple idea. Most Nigerians already use WhatsApp for everything: family groups, business chats, buying and selling. So why not use it to get help with everyday jobs? With Swiftgigs, you send a message and tell us what you need. We show you a list of workers near you, and you choose one. There is no app to download and no long forms. You also get a meeting code, so you know the right person has come."}</T>
            </p>
          </AnimateIn>

          <AnimateIn variant="fade-up">
            <PullQuote attribution="The idea behind Swiftgigs">
              <T>{"The best technology for Nigeria is the one people already use."}</T>
            </PullQuote>
          </AnimateIn>

          <AnimateIn variant="fade-up">
            <h2 className="text-2xl font-display font-bold mt-10 mb-2"><T>{"Can You Trust Them?"}</T></h2>
            <p>
              <T>{"We check every Swiftgigs worker before their first job. We look up their NIN and make sure the name matches the bank account where they will be paid. You see their ID photo, and we share their phone number only after you have paid. Customers check their NIN on their first job too. Workers who do good work get better ratings and more jobs. Workers who keep causing problems get warnings on their record."}</T>
            </p>
          </AnimateIn>

          <AnimateIn variant="fade-up">
            <p>
              <T>{"For customers, we keep your money safe until you say the job is done. If you do not reply, we pay the worker after three hours. If something goes wrong, tell us and our support team will listen to both sides. A meeting code at your door helps you confirm the right person has come."}</T>
            </p>
          </AnimateIn>

          <AnimateIn variant="fade-up">
            <StoryCard
              name="Bola Opatudun"
              where="Closed beta"
              service="Beta tester"
              quote="It is blazing fast. One message and the whole flow ran inside WhatsApp, so there was nothing new to learn."
              detail="Test run · Tried from asking for help to paying"
            />
          </AnimateIn>

          <AnimateIn variant="fade-up">
            <h2 className="text-2xl font-display font-bold mt-10 mb-2"><T>{"Built for Nigeria, by Nigerians"}</T></h2>
            <p>
              <T>{"We built Swiftgigs for life in Nigeria. We know about traffic in Lagos, about power cuts, and how hard it can be to move around busy neighbourhoods. You agree the price with your worker before the job starts, and Swiftgigs takes 10% of what the worker earns. We are not trying to replace the way people already work. We want to make it better, safer and easier for everyone."}</T>
            </p>
          </AnimateIn>

          <AnimateIn variant="fade-up">
            <h2 className="text-2xl font-display font-bold mt-10 mb-2"><T>{"What's Next"}</T></h2>
            <p>
              <T>{"We are adding workers in more cities, and building tools that help workers earn a steady income on their own terms. If you have ever wished that getting help was just easier, Swiftgigs is for you."}</T>
            </p>
          </AnimateIn>

          <AnimateIn variant="fade-up">
            <StatStrip items={[
              { value: '20', label: 'People who tested it' },
              { value: '15', label: 'Kinds of jobs' },
              { value: '100%', label: 'Payments kept safe' },
            ]} />
          </AnimateIn>
        </div>
      </article>

      <MoreFromBlog current="making-help-accessible-in-nigeria" />
      <ClosingCta
        title="Ready to try it?"
        body="It takes less than 60 seconds to start."
      />

      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }} />
      <PageFooter />
    </div>
  );
}
