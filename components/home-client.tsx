'use client';

import { Button } from '@/components/ui/button';
import { AnimateIn } from '@/components/animate-in';
import {
  Accordion, AccordionItem, AccordionTrigger, AccordionContent,
} from '@/components/ui/accordion';
import { CheckCircle, Shield, Menu, X, ArrowRight, Sparkles, Wrench, ShoppingBag, Scissors, Truck, BadgeCheck, Timer, Lock, MapPin, ChevronDown, ChevronRight, ArrowLeft, Phone, Video as VideoIcon, Mic, Paperclip, MoreVertical, Ellipsis, Play, Wifi, Signal, BatteryFull, Maximize2, Minimize2, HelpCircle } from 'lucide-react';
import { WhatsAppIcon } from '@/components/whatsapp-icon';
import { ClosingCta } from '@/components/closing-cta';
import { NigeriaMap } from '@/components/nigeria-map';
import { HeroChat } from '@/components/hero-chat';
import { PostCard } from '@/components/blog-layout';
import { blogPosts } from '@/lib/blog-posts';
import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence, useScroll, useTransform, useReducedMotion, type MotionValue, type Variants } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';
import { howItWorksSteps, faqs } from '@/lib/site-content';
import { SiteFooter } from '@/components/site-footer';
import { T, LanguageSwitcher, LanguagePills } from '@/components/lang';


const steps = howItWorksSteps;

const navLinks = [
  { href: '#how-it-works', label: 'How it works', icon: Play,       desc: 'Three steps, all on WhatsApp' },
  { href: '#services',     label: 'Services',     icon: Sparkles,   desc: 'Everything we can help with' },
  { href: '#workers',      label: 'For workers',  icon: Wrench,     desc: 'Earn money on your own time' },
  { href: '#faq',          label: 'FAQ',          icon: HelpCircle, desc: 'Answers to your questions' },
];

const menuListVariants: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.055, delayChildren: 0.04 } },
};

const menuItemVariants: Variants = {
  hidden: { opacity: 0, y: 10 },
  show: { opacity: 1, y: 0, transition: { duration: 0.32, ease: [0.16, 1, 0.3, 1] as const } },
};

const marqueeItems = [
  { icon: Sparkles,    label: 'House Cleaning' },
  { icon: ShoppingBag, label: 'Errand Running' },
  { icon: Wrench,      label: 'Home & Gadget Repairs' },
  { icon: Truck,       label: 'Moving & Delivery' },
  { icon: Scissors,    label: 'Beauty at Home' },
  { icon: WhatsAppIcon, label: 'Food, Laundry & More' },
];

const stats = [
  { value: '20',   label: 'People who tested it' },
  { value: '15',   label: 'Kinds of jobs' },
  { value: '100%', label: 'Payments kept safe' },
  { value: '0',    label: 'Apps to download' },
];

type Testimonial = { quote: string; author: string; where: string; photo?: string };
const testimonials: Testimonial[] = [
  { quote: 'It is blazing fast. One message and the whole flow ran inside WhatsApp, so there was nothing new to learn.', author: 'Bola Opatudun', where: 'Closed beta tester' },
  { quote: 'The product is lovely and easy to move around. My one ask was stronger identity checks, so putting NIN verification in before launch is the right call.', author: 'Abdulkareem Yakubu', where: 'Closed beta tester' },
  { quote: 'Everything just dey happen for the same WhatsApp wey I dey open every day. E no hard at all, I no need download new app. Wow.', author: 'Aisha Omah', where: 'Closed beta tester' },
];

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 24 },
  show: (i: number = 0) => ({
    opacity: 1, y: 0,
    transition: { duration: 0.6, delay: i * 0.1, ease: [0.16, 1, 0.3, 1] as const },
  }),
};

/* ─────────────────────────────────────────────────────────────────
   Phone frame — used for the hand-built hero chat only.
────────────────────────────────────────────────────────────────── */
function PhoneFrame({ children, className = '' }: { children: React.ReactNode; className?: string }) {
  return (
    <div className={`relative rounded-[2.9rem] p-[11px] bg-ink ring-1 ring-black/20 shadow-[0_28px_80px_-18px_rgba(32,22,48,0.4)] ${className}`}>
      <div className="absolute left-1/2 top-[19px] -translate-x-1/2 h-[19px] w-[80px] rounded-full bg-black z-20" aria-hidden>
        {/* front camera: dark lens, glass ring and a faint blue glint */}
        <span className="absolute right-[7px] top-1/2 -translate-y-1/2 size-[9px] rounded-full bg-[radial-gradient(circle_at_35%_30%,#2b3550_0%,#0b0e17_55%,#000_100%)] ring-[1.5px] ring-[#161b28]">
          <span className="absolute left-[2px] top-[2px] size-[2px] rounded-full bg-[#7fa2ff]/70" />
        </span>
      </div>
      <div className="relative rounded-[2.3rem] overflow-hidden bg-white ring-1 ring-black/10">
        {children}
      </div>
    </div>
  );
}

/* Defers video loading until the element nears the viewport —
   keeps ~9MB of motion design out of the initial page load. */
function LazyVideo({ src, className = '', ...rest }: { src: string; className?: string } & React.VideoHTMLAttributes<HTMLVideoElement>) {
  const ref = useRef<HTMLVideoElement>(null);
  const [active, setActive] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) { setActive(true); io.disconnect(); } },
      { rootMargin: '260px' }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    const el = ref.current;
    if (active && el) { el.load(); el.play().catch(() => {}); }
  }, [active]);

  return (
    <video ref={ref} muted loop playsInline preload="none" className={className} {...rest}>
      {active && <source src={src} type="video/mp4" />}
    </video>
  );
}

/* ─────────────────────────────────────────────────────────────────
   Square motion-design videos: styled card, click to enlarge.
────────────────────────────────────────────────────────────────── */
function VideoCard({ src, caption, onOpen, className = '' }: { src: string; caption: string; onOpen: () => void; className?: string }) {
  return (
    <button type="button" onClick={onOpen}
      className={`group relative block w-full rounded-3xl overflow-hidden border border-border shadow-[0_20px_60px_-20px_rgba(32,22,48,0.35)] cursor-pointer text-left ${className}`}>
      <LazyVideo src={src} className="w-full h-auto aspect-square block bg-[#EDE4F7]" />
      {/* hover veil + play affordance */}
      <div className="absolute inset-0 bg-ink/0 group-hover:bg-ink/25 transition-colors duration-300 flex items-center justify-center">
        <span className="w-14 h-14 sm:w-16 sm:h-16 rounded-full bg-white/95 text-ink flex items-center justify-center shadow-xl opacity-0 scale-75 group-hover:opacity-100 group-hover:scale-100 [@media(hover:none)]:opacity-90 [@media(hover:none)]:scale-100 transition-all duration-300">
          <Play className="w-6 h-6 ml-0.5 fill-current" />
        </span>
      </div>
      <span className="absolute left-4 bottom-4 inline-flex items-center gap-2 bg-ink/80 backdrop-blur text-white text-[12.5px] font-medium rounded-full px-4 py-2">
        <Maximize2 className="w-3 h-3 fill-current" /> <T>{caption}</T>
      </span>
    </button>
  );
}

function VideoModal({ src, onClose }: { src: string | null; onClose: () => void }) {
  return (
    <AnimatePresence>
      {src && (
        <motion.div
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
          className="fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-10"
          onClick={onClose}
        >
          <div className="absolute inset-0 bg-ink/90 backdrop-blur-sm" />
          <motion.div
            initial={{ scale: 0.92, y: 24 }} animate={{ scale: 1, y: 0 }} exit={{ scale: 0.95, y: 12 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="relative w-fit max-w-[92vw] rounded-3xl overflow-hidden shadow-2xl bg-black"
            onClick={(e) => e.stopPropagation()}
          >
            <video key={src} autoPlay loop controls playsInline className="block w-auto h-auto max-w-[92vw] max-h-[80svh]">
              <source src={src} type="video/mp4" />
            </video>
            <button onClick={onClose} aria-label="Close video"
              className="absolute top-3 right-3 w-10 h-10 rounded-full bg-black/60 hover:bg-black/80 text-white flex items-center justify-center transition-colors">
              <Minimize2 className="w-5 h-5" />
            </button>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

/* Floating status chip pinned around the phone */
function FloatChip({ className = '', delay = '0s', children }: { className?: string; delay?: string; children: React.ReactNode }) {
  return (
    <div
      className={`absolute z-30 hidden sm:flex items-center gap-2.5 bg-white/95 backdrop-blur rounded-2xl px-4 py-3 shadow-[0_12px_40px_-8px_rgba(32,22,48,0.28)] border border-black/5 animate-[floaty_5s_ease-in-out_infinite] ${className}`}
      style={{ animationDelay: delay }}
    >
      {children}
    </div>
  );
}


/* Avatar: a real photo when `photo` is set, otherwise tasteful initials. */
function Avatar({ name, photo }: { name: string; photo?: string }) {
  if (photo) {
    return <Image src={photo} alt={name} width={96} height={96} className="size-11 rounded-full object-cover" />;
  }
  const initials = name.split(' ').map((w) => w[0]).slice(0, 2).join('');
  return (
    <span aria-hidden className="flex size-11 shrink-0 items-center justify-center rounded-full bg-primary/10 font-display text-[15px] font-semibold text-primary">
      {initials}
    </span>
  );
}

function TestimonialCard({ t, className = '' }: { t: Testimonial; className?: string }) {
  return (
    <figure className={`flex h-full flex-col rounded-3xl bg-card p-6 sm:p-9 shadow-[0_2px_16px_-6px_rgba(32,22,48,0.1)] ${className}`}>
      <blockquote className="flex-1 text-[17px] lg:text-xl leading-relaxed">&ldquo;{t.quote}&rdquo;</blockquote>
      <figcaption className="mt-7 flex items-center gap-3 text-sm">
        <Avatar name={t.author} photo={t.photo} />
        <span>
          <span className="block font-semibold">{t.author}</span>
          <span className="block text-foreground/50">{t.where}</span>
        </span>
      </figcaption>
    </figure>
  );
}

/* Mobile card stack: each card pins just under the nav and the next one slides
   over it while it settles back. From md up the cards sit in their normal grid.
   The heading above the stack is not pinned, so it scrolls away as the cards
   arrive, and the section ends once the last card has been covered. */
function useIsMobile() {
  const [m, setM] = useState(false);
  useEffect(() => {
    const q = window.matchMedia('(max-width: 767px)');
    const on = () => setM(q.matches);
    on();
    q.addEventListener('change', on);
    return () => q.removeEventListener('change', on);
  }, []);
  return m;
}

function CardStack({ children, className = '', itemClasses = [] }: { children: React.ReactNode; className?: string; itemClasses?: string[] }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 80%', 'end end'] });
  const items = Array.isArray(children) ? children : [children];

  /* On phones every card (bar the last, which nothing covers) takes the height of
     the tallest, so none peeks out from under the next. */
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const mq = window.matchMedia('(max-width: 767px)');
    const measure = () => {
      el.style.setProperty('--stack-h', '0px');
      if (!mq.matches) { el.style.removeProperty('--stack-h'); el.style.removeProperty('--stack-top'); return; }
      const head = el.parentElement?.querySelector<HTMLElement>('[data-stack-head]');
      el.style.setProperty('--stack-top', head ? `${Math.ceil(head.getBoundingClientRect().height) + 68 + 14}px` : '5.5rem');
      const h = Math.max(...Array.from(el.children).slice(0, -1).map((k) => k.getBoundingClientRect().height));
      el.style.setProperty('--stack-h', `${Math.ceil(h)}px`);
    };
    /* when the last card starts scrolling away, carry the pinned title with it */
    const head = el.parentElement?.querySelector<HTMLElement>('[data-stack-head]');
    const last = el.lastElementChild as HTMLElement | null;
    let raf = 0;
    const follow = () => {
      raf = 0;
      if (!head || !last) return;
      if (!mq.matches) { head.style.transform = ''; return; }
      const pinned = parseFloat(getComputedStyle(last).top) || last.getBoundingClientRect().top;
      const delta = Math.max(0, pinned - last.getBoundingClientRect().top);
      head.style.transform = delta ? `translate3d(0, ${-delta}px, 0)` : '';
    };
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(follow); };
    window.addEventListener('scroll', onScroll, { passive: true });
    measure();
    window.addEventListener('resize', measure);
    document.fonts?.ready.then(measure);
    return () => { window.removeEventListener('resize', measure); window.removeEventListener('scroll', onScroll); cancelAnimationFrame(raf); };
  }, []);

  return (
    <div ref={ref} className={className}>
      {items.map((child, i) => (
        <StackItem key={i} i={i} n={items.length} progress={scrollYProgress} className={itemClasses[i]}>
          {child}
        </StackItem>
      ))}
    </div>
  );
}

function StackItem({ children, i, n, progress, className = '' }: { children: React.ReactNode; i: number; n: number; progress: MotionValue<number>; className?: string }) {
  const reduce = useReducedMotion();
  const mobile = useIsMobile();
  const scale = useTransform(progress, [i / n, 1], [1, reduce ? 1 : 1 - (n - 1 - i) * 0.04]);
  return (
    <div className={`sticky mb-4 md:static md:mb-0 md:h-full ${className}`} style={mobile ? { top: `calc(var(--stack-top, 5.5rem) + ${i * 12}px)` } : undefined}>
      <motion.div style={mobile ? { scale, transformOrigin: 'top center' } : undefined} className="h-full rounded-3xl bg-background md:bg-transparent">
        {children}
      </motion.div>
    </div>
  );
}

/* Pins a section while the next one slides over it. A section taller than the
   screen sticks at `viewport - height` (not 0), so all of it is scrolled
   through and its last button is seen before the cover arrives. */
function useStickyStage() {
  const ref = useRef<HTMLElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const update = () => { el.style.top = `${Math.min(0, window.innerHeight - el.offsetHeight)}px`; };
    update();
    const ro = new ResizeObserver(update);
    ro.observe(el);
    window.addEventListener('resize', update);
    return () => { ro.disconnect(); window.removeEventListener('resize', update); };
  }, []);
  return ref;
}

export function HomeClient() {
  const stageRef = useStickyStage();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const isPhone = useIsMobile();
  const [modalSrc, setModalSrc] = useState<string | null>(null);
  const [scrolled, setScrolled] = useState(false);
  const [hoveredLink, setHoveredLink] = useState<number | null>(null);
  const heroRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress: heroProgress } = useScroll({ target: heroRef, offset: ['start start', 'end start'] });
  const phoneY = useTransform(heroProgress, [0, 1], [0, -48]);
  const { scrollYProgress: pageProgress } = useScroll();
  const trailLength = useTransform(pageProgress, [0.02, 0.95], [0, 1]);

  useEffect(() => {
    const hero = heroRef.current;
    if (!hero) return;

    const syncHeroHeight = () => {
      hero.style.setProperty('--hero-height', `${hero.offsetHeight}px`);
    };

    syncHeroHeight();
    const observer = new ResizeObserver(syncHeroHeight);
    observer.observe(hero);
    window.addEventListener('resize', syncHeroHeight);

    return () => {
      observer.disconnect();
      window.removeEventListener('resize', syncHeroHeight);
    };
  }, []);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    // lock scrolling on <html> (not <body>): a scrolling <body> would break the sticky navbar
    document.documentElement.style.overflow = mobileMenuOpen ? 'hidden' : '';
    return () => { document.documentElement.style.overflow = ''; };
  }, [mobileMenuOpen]);

  return (
    <div className="relative min-h-screen bg-background text-foreground overflow-clip">

      {/* <ScrollTrail progress={trailLength} /> */}
      <VideoModal src={modalSrc} onClose={() => setModalSrc(null)} />

      {/* ── Navigation — floating glass pill ── */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-40 bg-ink/30 backdrop-blur-[3px] lg:hidden"
            onClick={() => setMobileMenuOpen(false)}
            aria-hidden
          />
        )}
      </AnimatePresence>

      <div className="sticky top-0 z-50 px-3 sm:px-4 pt-2.5 sm:pt-3.5">
        <nav
          className={`relative max-w-5xl mx-auto border backdrop-blur-2xl backdrop-saturate-150 transition-[border-radius,background-color,border-color,box-shadow] duration-300 ${
            mobileMenuOpen && isPhone ? 'rounded-[1.65rem]' : 'rounded-full'
          } ${
            scrolled || mobileMenuOpen
              ? 'bg-white/65 border-white/70 shadow-[inset_0_1px_0_rgba(255,255,255,0.85),0_14px_44px_-18px_rgba(32,22,48,0.35)]'
              : 'bg-white/35 border-white/60 shadow-[inset_0_1px_0_rgba(255,255,255,0.8),0_8px_32px_-14px_rgba(32,22,48,0.2)]'
          }`}
        >
          <div className="relative pl-3.5 pr-2 sm:pl-4 sm:pr-2.5 h-14 flex items-center justify-between gap-3">
            <a href="#" className="flex items-center shrink-0">
              <Image src="/logo-icon.png" alt="Swiftgigs logo" width={200} height={200}
                className="nav-logo-icon h-10 w-10 object-contain" priority />
              <span className="nav-logo-text -ml-2.5 text-[20px] font-display font-bold tracking-tight leading-none">wiftgigs</span>
            </a>

            {/* Desktop links — sliding hover indicator */}
            <div
              className="hidden lg:flex items-center absolute left-1/2 -translate-x-1/2"
              onMouseLeave={() => setHoveredLink(null)}
            >
              {navLinks.map((link, i) => (
                <a key={link.href} href={link.href} onMouseEnter={() => setHoveredLink(i)}
                  className="relative px-4 py-2 text-[13.5px] font-medium text-foreground/65 hover:text-foreground transition-colors">
                  {hoveredLink === i && (
                    <motion.span
                      layoutId="nav-hover-pill"
                      className="absolute inset-0 rounded-full bg-muted"
                      transition={{ type: 'spring', bounce: 0.28, duration: 0.5 }}
                    />
                  )}
                  <span className="relative"><T>{link.label}</T></span>
                </a>
              ))}
            </div>

            <div className="hidden lg:flex items-center gap-1 shrink-0">
              <LanguageSwitcher />
              <Link href="/waitlist">
                <Button size="sm" className="bg-primary hover:bg-primary/90 text-white rounded-full px-5 font-semibold h-9 group">
                  <WhatsAppIcon className="w-3.5 h-3.5 mr-1" />
                  <T>{"Join the waitlist"}</T>
                  <ArrowRight className="w-3.5 h-3.5 ml-1 -mr-0.5 opacity-60 group-hover:opacity-100 group-hover:translate-x-0.5 transition-all" />
                </Button>
              </Link>
            </div>

            <div className="flex lg:hidden items-center">
              <button
                className={`rounded-full p-2.5 transition-colors border ${mobileMenuOpen ? 'bg-muted border-border' : 'border-border/70 hover:bg-muted'}`}
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)} aria-label="Toggle menu" aria-expanded={mobileMenuOpen}>
                <motion.span
                  key={mobileMenuOpen ? 'close' : 'open'}
                  initial={{ rotate: -90, opacity: 0 }}
                  animate={{ rotate: 0, opacity: 1 }}
                  transition={{ duration: 0.22, ease: 'easeOut' }}
                  className="block"
                >
                  {mobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
                </motion.span>
              </button>
            </div>
          </div>

          {/* Mobile dropdown — staggered sheet inside the pill */}
          <AnimatePresence>
            {mobileMenuOpen && (
              <motion.div
                key={isPhone ? 'phone' : 'tablet'}
                initial={isPhone ? { height: 0, opacity: 0 } : { opacity: 0, scale: 0.95, y: -10 }}
                animate={isPhone ? { height: 'auto', opacity: 1 } : { opacity: 1, scale: 1, y: 0 }}
                exit={isPhone ? { height: 0, opacity: 0 } : { opacity: 0, scale: 0.97, y: -8 }}
                transition={{ duration: isPhone ? 0.32 : 0.24, ease: [0.16, 1, 0.3, 1] }}
                style={isPhone ? undefined : { transformOrigin: 'top right' }}
                className="lg:hidden overflow-hidden md:absolute md:right-0 md:top-[calc(100%+0.625rem)] md:w-[22rem] md:rounded-[1.65rem] md:border md:border-white/70 md:bg-white/70 md:backdrop-blur-2xl md:backdrop-saturate-150 md:shadow-[0_24px_60px_-20px_rgba(32,22,48,0.45)]"
              >
                <motion.div variants={menuListVariants} initial="hidden" animate="show"
                  className="px-2.5 pb-3 pt-1 border-t border-border/60 md:border-t-0 md:pt-2.5">
                  {navLinks.map(({ href, label, icon: Icon, desc }) => (
                    <motion.div variants={menuItemVariants} key={href}>
                      <a href={href} onClick={() => setMobileMenuOpen(false)}
                        className="flex items-center gap-3.5 rounded-2xl px-3 py-3 hover:bg-muted active:bg-muted transition-colors">
                        <span className="w-9 h-9 rounded-xl bg-primary/10 text-primary flex items-center justify-center shrink-0">
                          <Icon className="w-4 h-4" />
                        </span>
                        <span className="flex-1 min-w-0">
                          <span className="block text-[14.5px] font-semibold leading-tight"><T>{label}</T></span>
                          <span className="block text-[12px] text-foreground/45 leading-tight mt-0.5"><T>{desc}</T></span>
                        </span>
                        <ArrowRight className="w-4 h-4 text-foreground/25 shrink-0" />
                      </a>
                    </motion.div>
                  ))}

                  <motion.div variants={menuItemVariants} className="pt-2.5 mt-1.5 border-t border-border/60 px-1">
                    <LanguagePills className="mb-3 justify-center" />
                    <Link href="/waitlist" onClick={() => setMobileMenuOpen(false)}>
                      <Button className="bg-primary hover:bg-primary/90 text-white rounded-full w-full font-semibold h-11">
                        <WhatsAppIcon className="w-4 h-4 mr-1.5" />
                        <T>{"Join the waitlist"}</T>
                      </Button>
                    </Link>
                    <p className="text-center text-[11.5px] text-foreground/45 mt-2.5 mb-0.5">
                      <T>{"Coming soon · For all of Nigeria 🇳🇬"}</T>
                    </p>
                  </motion.div>
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>
        </nav>
      </div>

      {/* ══ Hero — scrolls fully, then pins at its bottom for the content-deck overlap ══ */}
      <div className="relative">
        <header ref={heroRef} className="hero-scroll-pin relative flex flex-col md:min-h-[100svh]">
          {/* below xl the map is a faint backdrop behind the phone; the portraits only fit around it on wide screens */}
          <div className="md:hidden pointer-events-none absolute inset-x-0 bottom-0 top-[42%] overflow-hidden opacity-40" aria-hidden>
            <NigeriaMap className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[135%] max-w-3xl" pinsClassName="hidden" />
          </div>
          <div className="pointer-events-none absolute inset-x-0 bottom-0 -top-[4.5rem] overflow-hidden" aria-hidden><div className="absolute -top-44 right-[-12%] h-[520px] w-[520px] rounded-full bg-primary/[0.08] blur-3xl" /></div>

          <div className="max-w-6xl w-full mx-auto px-4 sm:px-6 pt-9 sm:pt-12 md:pt-16 pb-20 sm:pb-24 md:pb-32 grid lg:grid-cols-[1.05fr_0.95fr] gap-12 sm:gap-16 lg:gap-6 items-center relative flex-1">
            {/* Copy */}
            <div className="max-w-xl md:max-w-3xl lg:max-w-xl mx-auto text-center lg:mx-0 lg:text-left">
              <motion.h1 variants={fadeUp} initial="hidden" animate="show" custom={1}
                className="font-display font-bold text-[clamp(2.35rem,11vw,2.75rem)] leading-[1.04] md:text-[4.25rem] lg:text-[4rem] tracking-[-0.02em] mb-5 sm:mb-6">
                <T>{"Everyday help,"}</T><br />
                <T>{"one WhatsApp"}</T><br className="hidden md:block" />
                <span className="text-primary"> <T>{"message away."}</T></span>
              </motion.h1>

              <motion.p variants={fadeUp} initial="hidden" animate="show" custom={2}
                className="text-base sm:text-lg md:text-[1.25rem] lg:text-lg text-foreground/60 leading-relaxed mb-7 sm:mb-9 max-w-md md:max-w-2xl lg:max-w-md mx-auto lg:mx-0">
                <T>{"Swiftgigs helps you find trusted workers near you for cleaning, errands, repairs and more. Choose a worker, agree the price, and we keep your money safe until the job is done. No app to download."}</T>
              </motion.p>

              <motion.div variants={fadeUp} initial="hidden" animate="show" custom={3}
                className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center lg:justify-start gap-3 mb-10">
                <Link href="/waitlist">
                  <motion.div whileHover={{ y: -2 }} whileTap={{ scale: 0.98 }}>
                    <Button size="lg" className="bg-primary hover:bg-primary/90 text-white rounded-full font-semibold px-7 md:px-9 w-full sm:w-auto h-12 md:h-14 lg:h-12 text-[15px] md:text-[17px] lg:text-[15px] shadow-[0_10px_28px_-10px_rgba(134,87,162,0.65)]">
                      <WhatsAppIcon className="w-4 h-4 mr-2" />
                      <T>{"Join the waitlist"}</T>
                    </Button>
                  </motion.div>
                </Link>
                <a href="#how-it-works">
                  <Button size="lg" variant="ghost" className="rounded-full font-semibold px-6 w-full sm:w-auto h-12 md:h-14 lg:h-12 text-[15px] md:text-[17px] lg:text-[15px] text-foreground/70 hover:text-foreground">
                    <T>{"See how it works"}</T>
                    <ChevronDown className="w-4 h-4 ml-1" />
                  </Button>
                </a>
              </motion.div>

              <motion.div variants={fadeUp} initial="hidden" animate="show" custom={4}
                className="flex flex-col sm:flex-row items-center gap-3 sm:gap-4 justify-center lg:justify-start">
                <div className="flex -space-x-2.5">
                  {['bg-primary/90', 'bg-emerald-500', 'bg-amber-400', 'bg-sky-500'].map((c, i) => (
                    <div key={i} className={`w-9 h-9 rounded-full ${c} border-[3px] border-background flex items-center justify-center text-white text-xs font-bold`}>
                      {['B', 'A', 'P', 'N'][i]}
                    </div>
                  ))}
                </div>
                <div className="text-center sm:text-left">
                  <p className="text-[13px] md:text-base lg:text-[13px] font-semibold leading-tight mb-0.5"><T>{"Test run finished"}</T></p>
                  <p className="text-[13px] md:text-[15px] lg:text-[13px] text-foreground/55 font-medium leading-tight"><T>{"20 people have tried it from start to finish"}</T></p>
                </div>
              </motion.div>
            </div>

            {/* Product visual */}
            <motion.div
              initial={{ opacity: 0, y: 32 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.25, ease: [0.16, 1, 0.3, 1] }}
              style={{ y: phoneY }}
              className="relative mx-auto w-full max-w-[290px] sm:max-w-[320px] lg:max-w-[340px]"
            >
              <NigeriaMap edgesOnly className="hidden md:block absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[min(52rem,96vw)] xl:w-[min(52rem,58vw)]" />

              <PhoneFrame>
                <HeroChat />
              </PhoneFrame>

              <FloatChip className="-left-16 top-24" delay="0s">
                <div className="w-8 h-8 rounded-full bg-emerald-500/15 flex items-center justify-center">
                  <BadgeCheck className="w-4.5 h-4.5 text-emerald-600" />
                </div>
                <div className="leading-tight">
                  <p className="text-[12.5px] font-semibold text-zinc-900"><T>{"Worker checked"}</T></p>
                  <p className="text-[11px] text-zinc-500"><T>{"ID and bank account checked"}</T></p>
                </div>
              </FloatChip>

              <FloatChip className="-right-14 bottom-32" delay="1.4s">
                <div className="w-8 h-8 rounded-full bg-primary/12 flex items-center justify-center">
                  <Timer className="w-4.5 h-4.5 text-primary" />
                </div>
                <div className="leading-tight">
                  <p className="text-[12.5px] font-semibold text-zinc-900"><T>{"Close to you first"}</T></p>
                  <p className="text-[11px] text-zinc-500"><T>{"Close to you first, then farther"}</T></p>
                </div>
              </FloatChip>

              {/* Compact trust chips for small screens where the floating ones are hidden */}
              <div className="sm:hidden mt-4 flex flex-wrap justify-center gap-2">
                <span className="inline-flex items-center gap-1.5 bg-card border border-border rounded-full px-3.5 py-2 text-[12px] font-semibold text-foreground/75">
                  <BadgeCheck className="w-3.5 h-3.5 text-emerald-600" /> <T>{"Worker checked"}</T>
                </span>
                <span className="inline-flex items-center gap-1.5 bg-card border border-border rounded-full px-3.5 py-2 text-[12px] font-semibold text-foreground/75">
                  <Timer className="w-3.5 h-3.5 text-primary" /> <T>{"Workers close to you first"}</T>
                </span>
              </div>
            </motion.div>
          </div>

          {/* Giant faded wordmark anchored at the hero's base */}
          <div aria-hidden className="relative select-none pointer-events-none shrink-0 -mb-1">
            <p className="font-display font-bold text-center whitespace-nowrap leading-[1] pt-[0.04em] -mt-[0.1em] tracking-[-0.045em] text-[19vw] bg-gradient-to-b from-foreground/[0.08] via-foreground/[0.04] to-transparent bg-clip-text text-transparent">
              Swiftgigs
            </p>
          </div>
        </header>

        {/* ══ Content deck — scrolls over the bottom-pinned hero ══ */}
        <div className="relative z-10 bg-background rounded-t-[1.75rem] md:rounded-t-[2.5rem] shadow-[0_-18px_44px_-22px_rgba(24,16,36,0.35)] md:shadow-[0_-28px_60px_-24px_rgba(24,16,36,0.28)]">

          {/* ── Service ticker ── */}
          <section aria-label="Services offered"
            className="hidden md:block rounded-t-[1.75rem] md:rounded-t-[2.5rem] overflow-hidden border-b border-border bg-gradient-to-r from-secondary/70 via-card to-secondary/70 py-6 [mask-image:linear-gradient(90deg,transparent,black_6%,black_94%,transparent)]">
            <div className="flex w-max animate-[marquee_30s_linear_infinite] hover:[animation-play-state:paused]">
              {[0, 1].map((dup) => (
                <div key={dup} className="flex shrink-0 items-center" aria-hidden={dup === 1}>
                  {marqueeItems.map(({ icon: Icon, label }) => (
                    <span key={`${dup}-${label}`} className="flex items-center gap-2.5 sm:gap-3 px-6 sm:px-9 whitespace-nowrap">
                      <span className="w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                        <Icon className="w-4 h-4 text-primary" />
                      </span>
                      <span className="font-display font-semibold text-[15px] sm:text-[17px] text-foreground/75"><T>{label}</T></span>
                      <Sparkles className="w-3.5 h-3.5 text-primary/40 ml-6 sm:ml-9" />
                    </span>
                  ))}
                </div>
              ))}
            </div>
          </section>

          {/* ── What is Swiftgigs + stats ── */}
          <section className="relative overflow-hidden py-14 sm:py-16 md:py-24 px-4 sm:px-6">
            <div className="pointer-events-none absolute -left-24 top-16 size-64 rounded-full bg-primary/[0.08] blur-3xl" aria-hidden />
            <div className="pointer-events-none absolute -right-28 bottom-0 size-72 rounded-full bg-emerald-400/[0.07] blur-3xl" aria-hidden />
            <div className="max-w-6xl mx-auto relative">
              <AnimateIn variant="fade-up">
                <div className="relative overflow-hidden rounded-[1.75rem] sm:rounded-[2.25rem] border border-primary/10 bg-gradient-to-br from-card via-card to-secondary/55 p-6 sm:p-9 md:p-12 shadow-[0_28px_80px_-48px_rgba(72,42,94,0.55)] mb-5">
                  <div className="absolute right-0 top-0 h-full w-1/2 opacity-60 [background-image:radial-gradient(circle_at_center,rgba(134,87,162,0.16)_1px,transparent_1px)] [background-size:18px_18px] [mask-image:linear-gradient(to_left,black,transparent)]" aria-hidden />
                  <div className="relative grid md:grid-cols-[0.85fr_1.15fr] gap-7 md:gap-16 items-center">
                    <div>
                      <p className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.16em] text-primary mb-4">
                        <span className="h-px w-7 bg-primary/60" aria-hidden /> <T>{"About Swiftgigs"}</T>
                      </p>
                      <h2 className="font-display font-bold text-[2rem] sm:text-4xl md:text-[2.75rem] leading-[1.05] tracking-[-0.025em]">
                      <T>{"What is Swiftgigs?"}</T>
                      </h2>
                    </div>
                    <div>
                      <p className="text-base sm:text-lg text-foreground/60 leading-relaxed">
                        <span className="text-foreground/90 font-semibold"><T>{"Swiftgigs helps you find trusted workers near you, all on WhatsApp."}</T></span> <T>{"They can do everyday jobs like cleaning, errands, deliveries and repairs. You do not need to download another app or ask around. Just send one WhatsApp message, choose a worker from the list, and agree the price in the chat."}</T>
                      </p>
                      <div className="mt-6 flex flex-wrap gap-2">
                        {[
                          { icon: WhatsAppIcon, label: 'WhatsApp-first' },
                          { icon: BadgeCheck, label: 'Checked workers' },
                          { icon: Timer, label: 'Workers close to you first' },
                        ].map(({ icon: Icon, label }) => (
                          <span key={label} className="inline-flex items-center gap-2 rounded-full border border-primary/10 bg-background/75 px-3 py-2 text-xs sm:text-[13px] font-semibold text-foreground/70 backdrop-blur">
                            <Icon className="size-3.5 text-primary" /> <T>{label}</T>
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </AnimateIn>

              <AnimateIn variant="fade-up" delay={120}>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-2 sm:gap-3">
                  {stats.map((s, i) => (
                    <div key={s.label} className="rounded-2xl border border-border/80 bg-card/75 px-4 py-5 sm:px-6 sm:py-7 transition-transform duration-300 hover:-translate-y-1">
                      <p className="font-display font-bold text-2xl sm:text-3xl md:text-4xl tracking-tight mb-1 text-primary">{s.value}</p>
                      <p className="text-[11px] sm:text-[13px] text-foreground/50 font-semibold leading-tight"><T>{s.label}</T></p>
                    </div>
                  ))}
                </div>
              </AnimateIn>
            </div>
          </section>

          {/* ── How it works ── */}
          <section id="how-it-works" className="scroll-mt-20 py-14 sm:py-16 md:py-28 px-4 sm:px-6 bg-secondary/40 border-y border-border">
            <div className="max-w-6xl mx-auto">
              <AnimateIn variant="fade-up" className="max-w-2xl mb-10 sm:mb-16">
                <p className="text-sm font-semibold text-primary mb-3"><T>{"How it works"}</T></p>
                <h2 className="font-display font-bold text-3xl md:text-[2.6rem] leading-[1.1] tracking-[-0.01em] mb-4">
                  <T>{"How does Swiftgigs work?"}</T>
                </h2>
                <p className="text-lg text-foreground/60">
                  <T>{"Three easy steps, all on WhatsApp."}</T>
                </p>
              </AnimateIn>

              <div className="grid lg:grid-cols-2 gap-14 lg:gap-24 items-center">
                <div className="relative">
                  <div className="absolute left-[39.5px] sm:left-[47.5px] top-10 bottom-10 w-px bg-border" aria-hidden />
                  <div className="space-y-2">
                    {steps.map((step, idx) => (
                      <AnimateIn key={idx} variant="fade-up" delay={idx * 110}>
                        <div className="relative flex gap-4 sm:gap-8 items-start rounded-2xl p-4 sm:p-6 hover:bg-card active:bg-card transition-colors group">
                          <div className="relative z-10 w-12 h-12 rounded-full bg-card border border-border group-hover:border-primary/40 group-active:border-primary/40 flex items-center justify-center shrink-0 font-display font-bold text-primary transition-colors">
                            {idx + 1}
                          </div>
                          <div className="pt-1.5">
                            <h3 className="font-display font-bold text-xl mb-1.5"><T>{step.title}</T></h3>
                            <p className="text-foreground/60 leading-relaxed max-w-md"><T>{step.desc}</T></p>
                          </div>
                        </div>
                      </AnimateIn>
                    ))}
                  </div>

                  <AnimateIn variant="fade-up" delay={380} className="mt-10 ml-4 sm:ml-[72px]">
                    <Link href="/waitlist"
                      className="inline-flex items-center gap-2 font-semibold text-primary hover:gap-3 transition-all">
                      <T>{"Join the waitlist in 60 seconds"}</T>
                      <ArrowRight className="w-4 h-4" />
                    </Link>
                  </AnimateIn>
                </div>

                <AnimateIn variant="fade-right">
                  <VideoCard
                    src="/request-flow-only.mp4"
                    caption="Watch the booking flow"
                    onOpen={() => setModalSrc('/request-flow-only.mp4')}
                    className="max-w-md mx-auto"
                  />
                </AnimateIn>
              </div>
            </div>
          </section>

          {/* ── Why Swiftgigs — bento grid ── */}
          <section id="services" className="scroll-mt-20 py-14 sm:py-16 md:py-28 px-4 sm:px-6">
            <div className="max-w-6xl mx-auto">
              {/* On phones the label + title stay pinned while the cards stack; the paragraph scrolls away */}
              <div data-stack-head className="sticky top-[4.25rem] z-20 max-w-2xl bg-background pb-2 pt-4 before:pointer-events-none before:absolute before:inset-x-0 before:-top-8 before:h-8 before:bg-gradient-to-t before:from-background before:via-background/80 before:to-transparent after:pointer-events-none after:absolute after:inset-x-0 after:-bottom-3 after:h-3 after:bg-gradient-to-b after:from-background/90 after:to-transparent md:static md:bg-transparent md:p-0 md:before:hidden md:after:hidden">
                <AnimateIn variant="fade-up">
                  <p className="text-sm font-semibold text-primary mb-3"><T>{"Why Swiftgigs"}</T></p>
                  <h2 className="font-display font-bold text-3xl md:text-[2.6rem] leading-[1.1] tracking-[-0.01em] md:mb-4">
                    <T>{"Built on trust, start to finish"}</T>
                  </h2>
                </AnimateIn>
              </div>
              <AnimateIn variant="fade-up" delay={80} className="max-w-2xl mb-10 md:mb-14">
                <p className="text-lg text-foreground/60">
                  <T>{"Letting someone into your home or giving them your errand needs trust. We built every part of Swiftgigs to earn it."}</T>
                </p>
              </AnimateIn>

              <CardStack className="md:grid md:grid-cols-2 lg:grid-cols-3 md:gap-4" itemClasses={['md:col-span-2', '', '', 'md:col-span-2', 'md:col-span-2 lg:col-span-3 md:mt-0']}>
                <AnimateIn variant="fade-up" className="h-full" >
                  <div className="h-full max-md:min-h-[var(--stack-h,25rem)] rounded-3xl bg-secondary/60 border border-primary/10 p-6 sm:p-8 md:p-10 flex flex-col justify-between max-md:justify-start max-md:gap-14 min-h-[250px] sm:min-h-[280px]">
                    <div className="flex items-center gap-3 mb-8 flex-wrap">
                      {[
                        { init: 'A', role: 'Cleaner' },
                        { init: 'E', role: 'Electrician' },
                        { init: 'T', role: 'Errands' },
                        { init: '', role: 'More' },
                      ].map((w) => (
                        <div key={w.init} className="flex items-center gap-2 bg-card rounded-full pl-1.5 pr-3.5 py-1.5 border border-border shadow-sm">
                          <span className="w-7 h-7 rounded-full bg-primary/15 text-primary text-xs font-bold flex items-center justify-center">{w.role === 'More' ? <Ellipsis className="w-3.5 h-3.5" /> : w.init}</span>
                          <span className="text-[13px] font-medium"><T>{w.role}</T></span>
                          {w.role !== 'More' && <BadgeCheck className="w-4 h-4 text-emerald-600" />}
                        </div>
                      ))}
                    </div>
                    <div>
                      <h3 className="font-display font-bold text-2xl mb-2"><T>{"People we have checked"}</T></h3>
                      <p className="text-foreground/60 leading-relaxed max-w-lg">
                        <T>{"Before a worker does their first job, we check their NIN and make sure it matches the name on their bank account. You see their ID photo. Phone numbers are shared only after you have paid and both sides have been checked."}</T>
                      </p>
                    </div>
                  </div>
                </AnimateIn>

                <AnimateIn variant="fade-up" delay={90} className="h-full">
                  <div className="h-full max-md:min-h-[var(--stack-h,25rem)] rounded-3xl bg-[#25D366]/[0.09] border border-[#25D366]/15 p-6 sm:p-8 flex flex-col justify-between max-md:justify-start max-md:gap-14 min-h-[240px] sm:min-h-[280px]">
                    <div className="w-12 h-12 rounded-2xl bg-[#25D366] flex items-center justify-center">
                      <WhatsAppIcon className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <h3 className="font-display font-bold text-2xl mb-2"><T>{"No app needed"}</T></h3>
                      <p className="text-foreground/60 leading-relaxed">
                        <T>{"It all happens on WhatsApp, the app you already open every day."}</T>
                      </p>
                    </div>
                    {/* phones only: the card is stretched to match its neighbours, so show the idea — layered WhatsApp notifications */}
                    <div className="md:hidden relative mt-2 pb-1" aria-hidden>
                      <WhatsAppIcon className="pointer-events-none absolute -right-5 -top-8 size-28 text-[#25D366]/[0.14]" />
                      {[
                        { title: 'Payment confirmed', body: 'Job SG-48213 · ₦4,500 kept safe', time: '2m ago', pull: 'mx-2 scale-[0.97] opacity-90' },
                        { title: 'Swiftgigs Technologies Ltd', body: 'Your provider Amaka is on the way 🚶', time: 'now', pull: '-mt-3' },
                      ].map((n) => (
                        <div key={n.title} className={`relative ${n.pull} flex items-center gap-3 rounded-2xl bg-white/90 p-3 shadow-[0_14px_30px_-14px_rgba(18,140,70,0.55)] ring-1 ring-black/5 backdrop-blur`}>
                          <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-[#25D366]">
                            <WhatsAppIcon className="size-5 text-white" />
                          </span>
                          <span className="min-w-0 flex-1 leading-tight">
                            <span className="flex items-baseline justify-between gap-2">
                              <span className="truncate text-[13px] font-semibold text-foreground"><T>{n.title}</T></span>
                              <span className="shrink-0 text-[11px] text-foreground/40"><T>{n.time}</T></span>
                            </span>
                            <span className="mt-0.5 block truncate text-[12.5px] text-foreground/60"><T>{n.body}</T></span>
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                </AnimateIn>

                <AnimateIn variant="fade-up" delay={60} className="h-full">
                  <div className="h-full max-md:min-h-[var(--stack-h,25rem)] rounded-3xl bg-muted/70 border border-border p-6 sm:p-8 flex flex-col justify-between max-md:justify-start max-md:gap-14 min-h-[230px] sm:min-h-[260px]">
                    <p className="font-display font-bold text-4xl tracking-tight">10%<span className="text-foreground/40 text-xl font-semibold"> <T>{"fee"}</T></span></p>
                    <div>
                      <h3 className="font-display font-bold text-2xl mb-2"><T>{"Fair price"}</T></h3>
                      <p className="text-foreground/60 leading-relaxed">
                        <T>{"There is no fixed price. You and the worker agree on the price in the chat before the job starts. Swiftgigs takes 10% of what the worker earns, and never more than ₦10,000."}</T>
                      </p>
                    </div>
                    {/* phones only: a worked example of the fee */}
                    <div className="md:hidden rounded-2xl bg-card p-4 shadow-sm ring-1 ring-black/5" aria-hidden>
                      <div className="flex items-baseline justify-between">
                        <span className="text-[12px] font-medium text-foreground/50"><T>{"Example job"}</T></span>
                        <span className="font-display text-xl font-bold">₦5,000</span>
                      </div>
                      <div className="mt-3 flex h-2.5 overflow-hidden rounded-full bg-muted">
                        <span className="h-full w-[90%] rounded-full bg-primary" />
                        <span className="h-full w-[10%] bg-[#25D366]" />
                      </div>
                      <dl className="mt-3 space-y-2 text-[13px]">
                        <div className="flex items-center justify-between">
                          <dt className="flex items-center gap-2 text-foreground/65"><span className="size-2 rounded-full bg-primary" /><T>{"Worker gets"}</T></dt>
                          <dd className="font-semibold">₦4,500</dd>
                        </div>
                        <div className="flex items-center justify-between">
                          <dt className="flex items-center gap-2 text-foreground/65"><span className="size-2 rounded-full bg-[#25D366]" /><T>{"Swiftgigs fee (10%)"}</T></dt>
                          <dd className="font-semibold">₦500</dd>
                        </div>
                      </dl>
                    </div>
                  </div>
                </AnimateIn>

                <AnimateIn variant="fade-up" delay={120} className="h-full" >
                  <div className="h-full max-md:min-h-[var(--stack-h,25rem)] rounded-3xl bg-ink text-white p-6 sm:p-8 md:p-10 flex flex-col justify-between max-md:justify-start gap-10 min-h-[250px] sm:min-h-[260px] relative overflow-hidden">
                    <div className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-primary/30 blur-3xl" aria-hidden />
                    <div className="inline-flex items-start sm:items-center gap-2.5 bg-white/[0.07] border border-white/10 rounded-2xl sm:rounded-full px-4 py-2.5 self-start backdrop-blur">
                      <Lock className="w-4 h-4 text-emerald-400" />
                      <span className="text-[13px] font-medium text-white/85"><T>{"₦4,500 kept safe · paid when you say the job is done"}</T></span>
                    </div>
                    <div className="relative">
                      <h3 className="font-display font-bold text-2xl mb-2"><T>{"Pay only when you are happy"}</T></h3>
                      <p className="text-white/55 leading-relaxed max-w-lg">
                        <T>{"We keep your money safe. The worker does not get it until you say the job is done. If you do not reply, we pay the worker after 3 hours. If something goes wrong, tell us and our support team will listen to both sides and sort it out."}</T>
                      </p>
                    </div>
                  </div>
                </AnimateIn>
                <AnimateIn variant="fade-up" delay={150} className="h-full" >
                <div className="h-full max-md:min-h-[var(--stack-h,25rem)] rounded-3xl border border-border bg-card p-6 sm:p-8 md:p-10">
                  <div className="flex flex-wrap items-center justify-between gap-4 mb-7">
                    <h3 className="font-display font-bold text-2xl"><T>{"What can we help you with?"}</T></h3>
                    <Link href="/waitlist"
                      className="text-sm font-semibold text-primary inline-flex items-center gap-1.5 hover:gap-2.5 transition-all">
                      <T>{"Join the waitlist"}</T> <ArrowRight className="w-4 h-4" />
                    </Link>
                  </div>
                  <div className="flex flex-wrap gap-2.5">
                    {['House Cleaning', 'Errand Running', 'Grocery Shopping', 'Quick Repairs', 'Plumbing', 'Moving Assistance', 'Deliveries', 'Beauty at Home', 'Laundry Pickup', 'Handyman Jobs', 'Personal Assistance'].map((s) => (
                      <span key={s} className="rounded-full border border-border bg-muted/50 px-4 py-2 text-[13.5px] font-medium text-foreground/70 hover:border-primary/40 hover:text-foreground transition-colors cursor-default">
                        <T>{s}</T>
                      </span>
                    ))}
                  </div>
                </div>
              </AnimateIn>
              </CardStack>
            </div>
          </section>

          {/* ══ Sticky stack: Workers slides up over The Experience ══ */}
          <div className="relative">
            {/* ── The experience — copy beside the full motion design ── */}
            <section ref={stageRef} className="lg:sticky lg:top-0 lg:min-h-[100svh] flex items-center bg-ink text-white py-20 px-4 sm:px-6 overflow-hidden">
              <div className="max-w-6xl mx-auto w-full grid lg:grid-cols-2 gap-16 items-center">
                <div className="max-w-md md:max-w-xl md:mx-auto md:text-center lg:mx-0 lg:max-w-md lg:text-left">
                  <p className="text-sm font-semibold text-[#C9A5E8] mb-3"><T>{"The experience"}</T></p>
                  <h2 className="font-display font-bold text-[2rem] sm:text-3xl md:text-[2.6rem] leading-[1.1] tracking-[-0.015em] mb-5">
                    <T>{"From “I need help”"}</T><br /><T>{"to help at your door."}</T>
                  </h2>
                  <p className="text-white/60 text-base sm:text-lg leading-relaxed mb-8">
                    <T>{"One message, a trusted worker and safe payment, all in the app you already use."}</T>
                  </p>
                  <ol className="mb-10 border-t border-white/10 text-left">
                    {['Tell us what you need, in your own words', 'Choose a worker near you and see their rating', 'Pay safely. The worker gets paid after the job is done'].map((line, i) => (
                      <li key={line} className="flex gap-5 border-b border-white/10 py-4 text-sm sm:text-[15px] leading-relaxed">
                        <span className="font-semibold text-[#C9A5E8] tabular-nums">{i + 1}</span>
                        <span className="text-white/80"><T>{line}</T></span>
                      </li>
                    ))}
                  </ol>
                  <div className="flex flex-col sm:flex-row items-center md:justify-center lg:justify-start gap-5 sm:gap-8">
                    <Link href="/waitlist"
                      className="inline-flex h-12 w-full sm:w-auto items-center justify-center rounded-full bg-white px-7 text-[15px] font-semibold text-ink hover:bg-white/90 transition-colors">
                      <T>{"Join the waitlist"}</T>
                    </Link>
                    <button type="button" onClick={() => setModalSrc('/compiled-scenes-main.mp4')}
                      className="inline-flex items-center gap-2 text-[15px] font-semibold text-[#C9A5E8] hover:underline underline-offset-4 cursor-pointer">
                      <Play className="w-3.5 h-3.5 fill-current" />
                      <T>{"Watch the full flow"}</T>
                    </button>
                  </div>
                </div>

                {/* square video, never taller than the pinned screen */}
                <div className="hidden lg:block justify-self-end w-full max-w-[min(34rem,calc(100svh-11rem))]">
                  <VideoCard
                    src="/compiled-scenes-main.mp4"
                    caption="Expand"
                    onOpen={() => setModalSrc('/compiled-scenes-main.mp4')}
                    className="border-white/10!"
                  />
                </div>
              </div>
            </section>

            {/* ── For workers — slides over the video stage ── */}
            <section id="workers"
              className="scroll-mt-20 relative z-10 [clip-path:inset(-120px_0_0_0)] bg-background lg:rounded-t-[3rem] lg:shadow-[0_-40px_60px_-24px_rgba(10,6,18,0.5)] lg:min-h-[100svh] flex items-center pt-16 pb-28 sm:pt-20 sm:pb-32 px-4 sm:px-6">
              <div className="max-w-6xl mx-auto grid lg:grid-cols-2 gap-10 sm:gap-16 items-center w-full">
                <AnimateIn variant="fade-left" className="order-2 lg:order-1">
                  <VideoCard
                    src="/worker-flow-only.mp4"
                    caption="Watch the worker flow"
                    onOpen={() => setModalSrc('/worker-flow-only.mp4')}
                    className="max-w-md mx-auto"
                  />
                </AnimateIn>

                <AnimateIn variant="fade-right" className="order-1 lg:order-2 md:text-center lg:text-left">
                  <p className="text-sm font-semibold text-primary mb-3"><T>{"For workers"}</T></p>
                  <h2 className="font-display font-bold text-3xl md:text-[2.6rem] leading-[1.1] tracking-[-0.01em] mb-5">
                    <T>{"Turn your skills into steady income"}</T>
                  </h2>
                  <p className="text-lg text-foreground/60 mb-10 leading-relaxed max-w-md md:mx-auto lg:mx-0">
                    <T>{"Join Swiftgigs and start earning in your area, on your own time."}</T>
                  </p>

                  <div className="space-y-6 mb-10 max-w-md text-left md:mx-auto lg:mx-0">
                    {[
                      { title: 'Flexible work', desc: 'Work when you want. Take only the jobs you like.' },
                      { title: 'Get paid fast', desc: 'You get your money as soon as the customer says the job is done.' },
                      { title: 'Build a reputation', desc: 'Do good work and get good ratings. Good ratings bring you more jobs.' },
                    ].map((b, i) => (
                      <div key={i} className="flex gap-4">
                        <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center shrink-0">
                          <CheckCircle className="w-5 h-5 text-primary" />
                        </div>
                        <div>
                          <p className="font-display font-bold mb-0.5"><T>{b.title}</T></p>
                          <p className="text-[15px] text-foreground/55 leading-relaxed"><T>{b.desc}</T></p>
                        </div>
                      </div>
                    ))}
                  </div>

                  <Link href="/waitlist" className="inline-block">
                    <motion.div whileHover={{ y: -2 }} whileTap={{ scale: 0.98 }} className="inline-block">
                      <Button size="lg" className="bg-ink text-white hover:bg-ink/90 rounded-full font-semibold px-7 h-12">
                        <T>{"Join the worker waitlist"}</T>
                        <ArrowRight className="w-4 h-4 ml-1.5" />
                      </Button>
                    </motion.div>
                  </Link>
                </AnimateIn>
              </div>
            </section>
          </div>

          {/* ── Testimonials ── */}
          <section className="py-16 md:py-28 px-4 sm:px-6">
            <div className="max-w-6xl mx-auto">
              <AnimateIn variant="fade-up" className="max-w-2xl mb-10 md:mb-14 md:mx-auto md:text-center lg:mx-0 lg:text-left">
                <p className="text-sm font-semibold text-primary mb-3"><T>{"Reviews"}</T></p>
                <h2 className="font-display font-bold text-3xl md:text-[2.6rem] leading-[1.1] tracking-[-0.015em] mb-4">
                  <T>{"What did our beta testers say?"}</T>
                </h2>
                <p className="text-lg text-foreground/60">
                  <T>{"Words from the 20 people who tested Swiftgigs before launch."}</T>
                </p>
              </AnimateIn>

              <div className="grid lg:grid-cols-3 gap-5 max-w-2xl mx-auto lg:max-w-none">
                {testimonials.map((t, idx) => (
                  <AnimateIn key={t.author} variant="fade-up" delay={idx * 100}>
                    <TestimonialCard t={t} />
                  </AnimateIn>
                ))}
              </div>
            </div>
          </section>

          {/* ── From the blog ── */}
          <section aria-labelledby="home-blog" className="px-4 sm:px-6 py-16 md:py-28">
            <div className="max-w-6xl mx-auto">
              <AnimateIn variant="fade-up" className="flex flex-wrap items-end justify-between gap-4 mb-10 md:mb-14">
                <div>
                  <p className="text-sm font-semibold text-primary mb-3"><T>{"From the blog"}</T></p>
                  <h2 id="home-blog" className="font-display font-bold text-3xl md:text-[2.6rem] leading-[1.1] tracking-[-0.015em]">
                    <T>{"Guides and stories."}</T>
                  </h2>
                </div>
                <Link href="/blog" className="inline-flex items-center gap-0.5 text-[15px] font-semibold text-primary hover:underline underline-offset-4">
                  <T>{"All articles"}</T> <ChevronRight className="w-4 h-4" />
                </Link>
              </AnimateIn>

              <div className="flex lg:grid lg:grid-cols-3 gap-4 lg:gap-5 overflow-x-auto overflow-y-hidden lg:overflow-visible snap-x snap-mandatory scroll-px-4 -mx-4 px-4 lg:mx-0 lg:px-0 pt-1 pb-6 -mb-4 lg:pb-0 lg:mb-0 lg:pt-0 overscroll-x-contain [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
                {blogPosts.map((post, i) => (
                  <AnimateIn key={post.slug} variant="fade-up" delay={i * 100} className="h-auto w-[82%] sm:w-[46%] shrink-0 snap-start lg:w-auto">
                    <PostCard post={post} compact heading="h3" />
                  </AnimateIn>
                ))}
              </div>

              <p className="mt-10 text-center text-[15px] text-foreground/55">
                <T>{"Want to know who is behind it?"}</T>{' '}
                <Link href="/about" className="font-semibold text-primary hover:underline underline-offset-4"><T>{"Meet the founder"}</T></Link>.
              </p>
            </div>
          </section>

          {/* ── FAQ ── */}
          <section id="faq" className="scroll-mt-20 py-14 sm:py-16 md:py-28 px-4 sm:px-6">
            <div className="max-w-6xl mx-auto grid md:grid-cols-[1fr_1.5fr] gap-8 md:gap-20 items-start">
              <AnimateIn variant="fade-up">
                <p className="text-sm font-semibold text-primary mb-3"><T>{"FAQ"}</T></p>
                <h2 className="font-display font-bold text-3xl md:text-[2.6rem] leading-[1.1] tracking-[-0.01em] mb-4">
                  <T>{"Questions people ask"}</T>
                </h2>
                <p className="text-foreground/55 leading-relaxed mb-6">
                  <T>{"Answers to the things people ask us most."}</T>
                </p>
                <a href="/waitlist"
                  className="inline-flex items-center gap-2 text-sm font-semibold text-primary hover:gap-3 transition-all">
                  <T>{"Still curious? Join the waitlist"}</T> <ArrowRight className="w-4 h-4" />
                </a>
              </AnimateIn>

              <AnimateIn variant="fade-up" delay={100}>
                <Accordion type="single" collapsible>
                  {faqs.map((item, idx) => (
                    <AccordionItem key={idx} value={`item-${idx}`}>
                      <AccordionTrigger className="text-left font-semibold text-[15.5px] hover:no-underline py-5"><T>{item.q}</T></AccordionTrigger>
                      <AccordionContent className="text-foreground/60 leading-relaxed text-[15px]">
                        <p><T>{item.a}</T></p>
                        {item.link && (
                          <Link href={item.link.href}
                            className="mt-3 inline-flex items-center gap-1.5 font-semibold text-primary hover:gap-2.5 transition-all">
                            <T>{item.link.label}</T> <ArrowRight className="w-3.5 h-3.5" />
                          </Link>
                        )}
                      </AccordionContent>
                    </AccordionItem>
                  ))}
                </Accordion>
              </AnimateIn>
            </div>
          </section>

          {/* ── Final CTA ── */}
          <AnimateIn variant="fade-in">
            <ClosingCta
              title={<><T>{"One message."}</T><br /><T>{"That's all it takes."}</T></>}
              body="No forms. No stress. Just send us a WhatsApp message."
              secondary={{ href: '#how-it-works', label: 'See how it works' }}
            />
          </AnimateIn>

          {/* ── Footer ── */}
          <SiteFooter />
        </div>
      </div>
    </div>
  );
}
