import type { Metadata } from 'next';
import { PageNav, PageFooter } from '@/components/page-nav';
import { AnimateIn } from '@/components/animate-in';
import { PostCard } from '@/components/blog-layout';
import { PageHeader } from '@/components/page-header';
import { ClosingCta } from '@/components/closing-cta';
import { blogPosts } from '@/lib/blog-posts';
import { T } from '@/components/lang';

export const metadata: Metadata = {
  title: 'Blog | Insights on Local Services & Productivity in Nigeria',
  description:
    'Guides on local gigs, odd jobs around you, finding a trusted local repair shop and getting everyday tasks done in Nigeria, from the Swiftgigs team.',
  openGraph: {
    title: 'Swiftgigs Blog | Insights on Local Services & Productivity in Nigeria',
    description: 'Tips, guides, and stories from the Swiftgigs team.',
    type: 'website',
    url: 'https://useswiftgigs.com/blog',
  },
  twitter: {
    title: 'Swiftgigs Blog',
    description: 'Tips, guides, and stories about local services in Nigeria.',
  },
  alternates: { canonical: 'https://useswiftgigs.com/blog' },
};

export default function BlogPage() {
  const [featured, ...rest] = blogPosts;

  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col overflow-x-clip">
      <PageNav />

      <PageHeader
        eyebrow="The Swiftgigs blog"
        title={<><T>{"Local gigs, odd jobs & getting things done."}</T></>}
        intro="Guides and stories on local services, side income and everyday life in Nigeria."
      />

      <section aria-label="Articles" className="px-4 sm:px-6 pb-16 md:pb-28">
        <div className="max-w-6xl mx-auto space-y-5">
          <AnimateIn variant="fade-up">
            <PostCard post={featured} featured />
          </AnimateIn>
          <div className="grid sm:grid-cols-2 gap-5">
            {rest.map((post, i) => (
              <AnimateIn key={post.slug} variant="fade-up" delay={i * 100} className="h-full">
                <PostCard post={post} />
              </AnimateIn>
            ))}
          </div>
        </div>
      </section>

      <ClosingCta
        title="Want to be first in line?"
        body="We are launching soon. Join the waitlist and we will message you as soon as we start."
      />

      <PageFooter />
    </div>
  );
}
