import { T } from '@/components/lang';
/* The opening block shared by every inner page. */
export function PageHeader({
  eyebrow, title, intro, children, width = 'max-w-6xl',
}: { eyebrow: string; title: React.ReactNode; intro?: React.ReactNode; children?: React.ReactNode; width?: string }) {
  return (
    <header className="px-4 sm:px-6 pt-16 md:pt-28 pb-10 md:pb-16">
      <div className={`${width} mx-auto`}>
        <p className="text-sm font-semibold text-primary mb-3"><T>{eyebrow}</T></p>
        <h1 className="font-display font-bold tracking-[-0.025em] leading-[1.06] text-4xl md:text-[3.5rem] max-w-3xl text-balance">
          <T>{title}</T>
        </h1>
        {intro && <p className="mt-5 text-lg md:text-xl text-foreground/60 max-w-2xl leading-relaxed"><T>{intro}</T></p>}
        {children}
      </div>
    </header>
  );
}
