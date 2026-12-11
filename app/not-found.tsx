import type { Metadata } from 'next';
import Link from 'next/link';
import { Home, ListChecks } from 'lucide-react';
import { PageNav, PageFooter } from '@/components/page-nav';
import { Button } from '@/components/ui/button';
import { TaskIllustration } from '@/components/task-illustration';
import { T } from '@/components/lang';

export const metadata: Metadata = {
  title: 'Page Not Found | Swiftgigs',
  description: "The page you're looking for doesn't exist or has been moved.",
  robots: { index: false, follow: false },
};

export default function NotFound() {
  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col overflow-x-clip">
      <PageNav />

      <main className="relative flex-1 flex items-center justify-center overflow-hidden px-4 py-16 md:py-24">

        <div className="relative text-center max-w-xl">
          <TaskIllustration variant="lost" className="mx-auto mb-6 w-[min(24rem,90%)] h-auto" />
          <span className="inline-block text-sm font-semibold text-primary mb-3">
            Error 404
          </span>
          <h1 className="text-3xl sm:text-4xl font-display font-bold tracking-[-0.015em] leading-[1.1] mb-4">
            <T>{"We cannot find this page"}</T>
          </h1>
          <p className="text-muted-foreground leading-relaxed mb-8">
            <T>{"We cannot find the page you want. It may have been moved. Let us take you back home."}</T>
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
            <Button asChild size="lg" className="rounded-full w-full sm:w-auto">
              <Link href="/">
                <Home /> <T>{"Back to Home"}</T>
              </Link>
            </Button>
            <Button asChild size="lg" variant="outline" className="rounded-full w-full sm:w-auto">
              <Link href="/waitlist">
                <ListChecks /> <T>{"Join the Waitlist"}</T>
              </Link>
            </Button>
          </div>
        </div>
      </main>

      <PageFooter />
    </div>
  );
}
