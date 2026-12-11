import type { BlogPost } from '@/lib/blog-posts';
import { T } from '@/components/lang';

/* Article photography, shown as is: no tint, stickers or overlays. */
export function PostImage({ image, className = '' }: { image: BlogPost['image']; className?: string }) {
  return (
    <div className={`relative overflow-hidden bg-muted ${className}`}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={image.src} alt={image.alt} loading="lazy" decoding="async"
        className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]" />
    </div>
  );
}

export function PullQuote({ children, attribution }: { children: React.ReactNode; attribution?: string }) {
  return (
    <figure className="my-12 text-center">
      <blockquote className="font-display font-bold text-[1.75rem] sm:text-4xl leading-[1.15] tracking-[-0.02em] text-balance text-foreground">
        <T>{children}</T>
      </blockquote>
      {attribution && <figcaption className="mt-4 text-sm text-foreground/50"><T>{attribution}</T></figcaption>}
    </figure>
  );
}

export function StoryCard({
  name, where, service, quote, detail,
}: { name: string; where: string; service: string; quote: string; detail?: string }) {
  return (
    <figure className="my-10 rounded-3xl bg-muted/70 p-7 sm:p-10">
      <blockquote className="text-xl leading-relaxed text-foreground">&ldquo;{quote}&rdquo;</blockquote>
      <figcaption className="mt-6 text-sm leading-relaxed text-foreground/50">
        <span className="block font-semibold text-foreground">{name}</span>
        <T>{where}</T> · <T>{service}</T>
        {detail && <span className="block"><T>{detail}</T></span>}
      </figcaption>
    </figure>
  );
}

export function StatStrip({ items }: { items: { value: string; label: string }[] }) {
  return (
    <dl className="my-12 grid grid-cols-3 divide-x divide-border border-y border-border py-8 text-center">
      {items.map((s) => (
        <div key={s.label} className="flex flex-col-reverse px-2">
          <dt className="text-xs sm:text-[13px] leading-tight text-foreground/50"><T>{s.label}</T></dt>
          <dd className="font-display font-bold text-3xl sm:text-4xl tracking-tight mb-1">{s.value}</dd>
        </div>
      ))}
    </dl>
  );
}
