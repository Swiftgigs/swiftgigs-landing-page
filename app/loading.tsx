import { TaskIllustration } from '@/components/task-illustration';

export default function Loading() {
  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed inset-0 z-[200] flex flex-col items-center justify-center gap-6 bg-background text-foreground px-6"
    >
      <div className="pointer-events-none absolute left-1/2 top-1/3 h-72 w-72 -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary/[0.10] blur-3xl" aria-hidden />
      <TaskIllustration className="relative w-[min(22rem,85vw)] h-auto" />
      <div className="relative text-center">
        <p className="font-display font-bold text-xl tracking-[-0.01em]">Swiftgigs</p>
        <p className="mt-1 text-sm text-muted-foreground">
          Getting things ready
          <span aria-hidden>
            {[0, 0.2, 0.4].map((d) => (
              <span key={d} className="sg-dot" style={{ animationDelay: `${d}s` }}>.</span>
            ))}
          </span>
        </p>
      </div>
    </div>
  );
}
