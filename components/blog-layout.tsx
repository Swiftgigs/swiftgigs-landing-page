import Link from 'next/link';
import { AnimateIn } from '@/components/animate-in';
import { PostImage } from '@/components/blog-visuals';
import { blogPosts, type BlogPost } from '@/lib/blog-posts';
import { T } from '@/components/lang';

/* Shared building blocks for the blog index and its articles. */

export function PostCard({
  post, featured = false, compact = false, heading: Heading = 'h2',
}: { post: BlogPost; featured?: boolean; compact?: boolean; heading?: 'h2' | 'h3' }) {
  return (
    <Link href={`/blog/${post.slug}`}
      className={`group h-full overflow-hidden rounded-3xl bg-card shadow-[0_2px_16px_-6px_rgba(32,22,48,0.1)] hover:shadow-[0_18px_44px_-18px_rgba(32,22,48,0.25)] transition-shadow duration-500 ${
        featured ? 'grid md:grid-cols-[1.35fr_1fr]' : 'flex flex-col'
      }`}>
      <PostImage image={post.image} className={featured ? 'aspect-[16/10] md:aspect-auto md:min-h-[26rem]' : 'aspect-[16/10]'} />
      <div className={`flex flex-col flex-1 ${featured ? 'justify-center p-7 sm:p-10' : 'p-6 sm:p-8'}`}>
        <p className="text-[13px] font-semibold text-primary mb-3"><T>{post.category}</T></p>
        <Heading className={`font-display font-bold tracking-[-0.015em] leading-[1.15] text-balance mb-3 ${featured ? 'text-[1.75rem] md:text-[2.25rem]' : 'text-[1.4rem]'}`}>
          <T>{post.title}</T>
        </Heading>
        {!compact && <p className="text-[15px] text-foreground/60 leading-relaxed mb-6"><T>{post.excerpt}</T></p>}
        <p className="mt-auto pt-2 text-[13px] text-foreground/45">
          {post.date} · <T>{post.readTime}</T>
        </p>
      </div>
    </Link>
  );
}

export function PostHeader({ slug }: { slug: string }) {
  const post = blogPosts.find((p) => p.slug === slug)!;
  return (
    <header className="px-4 sm:px-6 pt-14 md:pt-24">
      <div className="max-w-2xl mx-auto">
        <p className="text-sm font-semibold text-primary mb-4"><T>{post.category}</T></p>
        <h1 className="font-display font-bold tracking-[-0.025em] leading-[1.08] text-[2.1rem] sm:text-5xl text-balance mb-6">
          <T>{post.title}</T>
        </h1>
        <p className="text-sm text-foreground/50"><T>Swiftgigs Team ·</T> {post.date} · <T>{post.readTime}</T></p>
      </div>
      <PostImage image={post.image} className="mt-10 md:mt-12 max-w-4xl mx-auto aspect-[16/10] sm:aspect-[2/1] rounded-3xl" />
    </header>
  );
}

export function NumberedList({ items }: { items: { num: string; title: string; body: string }[] }) {
  return (
    <ol className="my-10 border-t border-border">
      {items.map((it, i) => (
        <li key={it.num} className="border-b border-border">
          <AnimateIn variant="fade-up" delay={i * 60} className="grid grid-cols-[2.5rem_1fr] sm:grid-cols-[3.5rem_1fr] gap-x-3 py-8">
            <span className="font-display font-bold text-xl text-primary tabular-nums">{it.num}</span>
            <div>
              <h2 className="font-display font-bold text-xl sm:text-2xl leading-snug tracking-[-0.01em] mb-2"><T>{it.title}</T></h2>
              <p className="text-foreground/65 leading-relaxed"><T>{it.body}</T></p>
            </div>
          </AnimateIn>
        </li>
      ))}
    </ol>
  );
}

export function MoreFromBlog({ current }: { current: string }) {
  return (
    <section className="px-4 sm:px-6 pb-16 md:pb-24">
      <div className="max-w-4xl mx-auto">
        <div className="flex items-baseline justify-between gap-4 mb-6">
          <p className="font-display font-bold text-2xl">Keep reading</p>
          <Link href="/blog" className="text-sm font-semibold text-primary hover:underline underline-offset-4">All articles</Link>
        </div>
        <div className="grid sm:grid-cols-2 gap-5">
          {blogPosts.filter((p) => p.slug !== current).map((p) => <PostCard key={p.slug} post={p} />)}
        </div>
      </div>
    </section>
  );
}
