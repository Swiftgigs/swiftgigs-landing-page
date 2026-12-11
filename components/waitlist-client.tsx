'use client';

import Link from 'next/link';
import Image from 'next/image';
import { useEffect, useState } from 'react';
import { motion, AnimatePresence, type Variants } from 'framer-motion';
import {
  ArrowLeft, ArrowRight, Mail, Wallet, Timer, PartyPopper, Loader2,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { WhatsAppIcon } from '@/components/whatsapp-icon';
import { NigeriaMap } from '@/components/nigeria-map';
import { T, LanguageSwitcher } from '@/components/lang';

const STORAGE_KEY = 'sg-waitlist-entry';

/* ─────────────────────────────────────────────────────────────────
   Temporary Google Form backend (until the real API deploys).

   To wire it up:
   1. Create a Google Form with two short-answer questions:
      "Contact method" and "Email or WhatsApp number".
   2. Open the form's "Get pre-filled link", fill dummy answers, and
      copy the generated URL — it contains entry.XXXXXXXXX ids.
   3. Paste the form id + entry ids below and set enabled: true.
   Submissions appear in the Form's Responses tab / linked Sheet.
────────────────────────────────────────────────────────────────── */
const GOOGLE_FORM = {
  enabled: true,
  action: 'https://docs.google.com/forms/d/e/1FAIpQLSebjpRjBakPB6WaqyfCk89IsFtbj2vtENk6dvDOfqACE8ytOA/formResponse',
  fields: {
    method: 'entry.479373886', // "Contact method" question
    value: 'entry.50111773',   // "Email or WhatsApp number" question
  },
};

async function submitToGoogleForm(method: Method, value: string) {
  const body = new URLSearchParams({
    [GOOGLE_FORM.fields.method]: method,
    [GOOGLE_FORM.fields.value]: value,
  });
  // no-cors: the response is opaque (Google doesn't send CORS headers),
  // but the submission still lands in the form.
  await fetch(GOOGLE_FORM.action, {
    method: 'POST',
    mode: 'no-cors',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body,
  });
}

type Method = 'whatsapp' | 'email';

type Entry = { method: Method; value: string };

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 24 },
  show: (i: number = 0) => ({
    opacity: 1, y: 0,
    transition: { duration: 0.6, delay: i * 0.1, ease: [0.16, 1, 0.3, 1] as const },
  }),
};

function loadEntry(): Entry | null {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? (JSON.parse(raw) as Entry) : null;
  } catch {
    return null;
  }
}

function validate(method: Method, value: string): string | null {
  const v = value.trim();
  if (!v) return method === 'email' ? 'Please enter your email address.' : 'Please enter your WhatsApp number.';
  if (method === 'email') {
    return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v) ? null : 'That email does not look right. Please check it.';
  }
  const digits = v.replace(/[\s\-()]/g, '');
  return /^\+?\d{10,14}$/.test(digits) ? null : 'Enter a valid WhatsApp number, e.g. 0803 123 4567.';
}

export function WaitlistClient() {
  const [method, setMethod] = useState<Method>('whatsapp');
  const [value, setValue] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [entry, setEntry] = useState<Entry | null>(null);

  useEffect(() => {
    setEntry(loadEntry());
  }, []);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    const problem = validate(method, value);
    if (problem) {
      setError(problem);
      return;
    }
    setError(null);
    setSubmitting(true);

    // Temporary: record the signup in a Google Form until the real
    // backend (in review) is deployed — then swap this for the API call.
    try {
      if (GOOGLE_FORM.enabled) {
        await submitToGoogleForm(method, value.trim());
      } else {
        await new Promise((r) => setTimeout(r, 900));
      }
    } catch {
      /* opaque/no-cors failures are indistinguishable — treat as sent */
    }
    const saved: Entry = {
      method,
      value: value.trim(),
    };
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(saved));
    } catch { /* storage unavailable — session-only */ }

    setSubmitting(false);
    setEntry(saved);
  };

  return (
    <div className="relative min-h-svh bg-background text-foreground overflow-clip flex flex-col">

      {/* ── Map backdrop: faint, behind the form, and clipped to the page so it can never widen it ── */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden opacity-50" aria-hidden>
        <NigeriaMap edgesOnly
          className="absolute left-1/2 -translate-x-1/2 top-[14.5svh] w-full lg:w-[min(72rem,135svh,96vw)]"
          dotsClassName="[mask-image:radial-gradient(ellipse_44%_52%_at_50%_44%,rgba(0,0,0,0.18)_45%,black_100%)]"
          pinsClassName="hidden lg:block" />
      </div>

      {/* ── Minimal floating nav ── */}
      <div className="sticky top-0 z-50 px-3 sm:px-4 pt-2.5 sm:pt-3.5">
        <nav className="relative max-w-5xl mx-auto rounded-full border border-border/70 bg-background/80 backdrop-blur-xl shadow-[0_14px_44px_-22px_rgba(32,22,48,0.3)]">
          <div className="pl-3.5 pr-2.5 h-14 flex items-center justify-between gap-3">
            <Link href="/" className="flex items-center shrink-0">
              <Image src="/logo-icon.png" alt="Swiftgigs logo" width={200} height={200}
                className="nav-logo-icon h-10 w-10 object-contain" priority />
              <span className="nav-logo-text -ml-2.5 text-[20px] font-display font-bold tracking-tight leading-none">wiftgigs</span>
            </Link>
            <div className="flex items-center gap-1">
              <LanguageSwitcher />
            <Link href="/"
              className="inline-flex items-center gap-1.5 text-[13.5px] font-medium text-foreground/60 hover:text-foreground rounded-full px-4 py-2 hover:bg-muted transition-colors group">
              <ArrowLeft className="w-3.5 h-3.5 group-hover:-translate-x-0.5 transition-transform" />
              <T>{"Back to home"}</T>
            </Link>
            </div>
          </div>
        </nav>
      </div>

      {/* ── Hero ── */}
      <main className="relative flex-1 flex items-center px-4 sm:px-6 py-12 lg:py-8">
        <div className="w-full max-w-2xl mx-auto text-center">
          <motion.div variants={fadeUp} initial="hidden" animate="show" custom={0}
            className="inline-flex items-center gap-2 rounded-full border border-border bg-card/70 backdrop-blur px-3.5 py-1.5 mb-5 sm:mb-6 text-[12.5px] sm:text-[13px] font-medium text-foreground/75">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-500 opacity-60" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
            </span>
            <T>{"We open for workers soon 🇳🇬"}</T>
          </motion.div>

          <motion.h1 variants={fadeUp} initial="hidden" animate="show" custom={1}
            className="font-display font-bold text-[clamp(2.3rem,9.5vw,2.7rem)] md:text-[3.4rem] leading-[1.05] tracking-[-0.02em] mb-5">
            <T>{"Be"}</T> <span className="text-primary"><T>{"first in line"}</T></span> <T>{"to"}</T><br className="hidden sm:block" />{' '}<T>{"earn on Swiftgigs."}</T>
          </motion.h1>

          <motion.p variants={fadeUp} initial="hidden" animate="show" custom={2}
            className="text-base sm:text-lg text-foreground/60 leading-relaxed mb-7 max-w-md mx-auto">
            <T>{"Join the worker waitlist and we will message you the moment we open in your area. Work when you want and get paid safely, all on WhatsApp."}</T>
          </motion.p>

          {/* ── Form / success card ── */}
          <motion.div variants={fadeUp} initial="hidden" animate="show" custom={3}
            className="max-w-md mx-auto">
            <AnimatePresence mode="wait">
              {entry ? (
                <motion.div key="done"
                  initial={{ opacity: 0, scale: 0.94, y: 12 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                  className="bg-card border border-border rounded-3xl p-7 sm:p-8 shadow-[0_28px_70px_-38px_rgba(32,22,48,0.45)] text-left"
                >
                  <div className="flex items-center gap-3 mb-4">
                    <span className="w-11 h-11 rounded-full bg-emerald-500/12 flex items-center justify-center">
                      <PartyPopper className="w-5 h-5 text-emerald-600" />
                    </span>
                    <div>
                      <p className="font-display font-bold text-lg leading-tight"><T>{"You're on the list! 🎉"}</T></p>
                      <p className="text-[13px] text-foreground/55"><T>{"We will reach you at"}</T> <span className="font-semibold text-foreground/80 break-all">{entry.value}</span></p>
                    </div>
                  </div>
                  <p className="text-sm text-foreground/60 leading-relaxed mb-5">
                    <T>{"We will send you one message when we open for workers in your area. No spam, ever. Want to start sooner?"}</T>
                  </p>
                  <a href="/waitlist">
                    <Button className="bg-primary hover:bg-primary/90 text-white rounded-full w-full font-semibold h-11">
                      <WhatsAppIcon className="w-4 h-4 mr-1.5" />
                      <T>{"Message us on WhatsApp"}</T>
                    </Button>
                  </a>
                </motion.div>
              ) : (
                <motion.form key="form" onSubmit={submit} noValidate
                  exit={{ opacity: 0, scale: 0.96, y: -8 }}
                  transition={{ duration: 0.25 }}
                  className="bg-card border border-border rounded-3xl p-4 sm:p-5 shadow-[0_28px_70px_-38px_rgba(32,22,48,0.45)]"
                >
                  {/* Segmented control */}
                  <div className="relative grid grid-cols-2 bg-muted rounded-full p-1 mb-4">
                    {(['whatsapp', 'email'] as const).map((m) => (
                      <button key={m} type="button"
                        onClick={() => { setMethod(m); setError(null); }}
                        className={`relative h-9 rounded-full text-[13.5px] font-semibold transition-colors ${method === m ? 'text-foreground' : 'text-foreground/50 hover:text-foreground/75'}`}
                        aria-pressed={method === m}
                      >
                        {method === m && (
                          <motion.span layoutId="waitlist-method" className="absolute inset-0 rounded-full bg-card shadow-sm border border-border/70"
                            transition={{ type: 'spring', bounce: 0.25, duration: 0.5 }} />
                        )}
                        <span className="relative inline-flex items-center gap-1.5">
                          {m === 'whatsapp'
                            ? <><WhatsAppIcon className="w-3.5 h-3.5 text-[#25D366]" /> WhatsApp</>
                            : <><Mail className="w-3.5 h-3.5 text-primary" /> Email</>}
                        </span>
                      </button>
                    ))}
                  </div>

                  <div className="flex flex-col sm:flex-row gap-2.5">
                    <label className="sm:flex-1 flex shrink-0 sm:shrink items-center gap-2.5 h-12 rounded-full border border-border bg-background px-4 focus-within:border-primary/50 focus-within:ring-[3px] focus-within:ring-primary/15 transition-all">
                      {method === 'whatsapp'
                        ? <WhatsAppIcon className="w-4 h-4 text-[#25D366] shrink-0" />
                        : <Mail className="w-4 h-4 text-primary shrink-0" />}
                      <input
                        type={method === 'email' ? 'email' : 'tel'}
                        inputMode={method === 'email' ? 'email' : 'tel'}
                        autoComplete={method === 'email' ? 'email' : 'tel'}
                        placeholder={method === 'email' ? 'you@example.com' : '0803 123 4567'}
                        value={value}
                        onChange={(e) => { setValue(e.target.value); if (error) setError(null); }}
                        className="w-full bg-transparent outline-none text-[16px] placeholder:text-foreground/35 min-w-0"
                        aria-label={method === 'email' ? 'Email address' : 'WhatsApp number'}
                      />
                    </label>
                    <Button type="submit" disabled={submitting}
                      className="bg-primary hover:bg-primary/90 text-white rounded-full font-semibold h-12 px-6 shrink-0 shadow-[0_10px_28px_-10px_rgba(134,87,162,0.65)]">
                      {submitting
                        ? <Loader2 className="w-4 h-4 animate-spin" />
                        : <><T>{"Join the waitlist"}</T> <ArrowRight className="w-4 h-4 ml-1" /></>}
                    </Button>
                  </div>

                  <AnimatePresence>
                    {error && (
                      <motion.p initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={{ opacity: 0, height: 0 }}
                        className="text-[12.5px] text-red-500 font-medium text-left px-2 pt-2.5">
                        <T>{error}</T>
                      </motion.p>
                    )}
                  </AnimatePresence>

                  <p className="text-[11.5px] text-foreground/40 mt-3.5">
                    <T>{"Just one message from us. No spam. Stop anytime."}</T>
                  </p>
                </motion.form>
              )}
            </AnimatePresence>
          </motion.div>

          <motion.p variants={fadeUp} initial="hidden" animate="show" custom={4}
            className="mt-6 text-[13px] text-foreground/50">
            <T>{"Test run finished · Now signing up our first workers"}</T>
          </motion.p>
        </div>
      </main>

      <p className="relative text-center text-[12px] text-foreground/40 pt-4 pb-5 px-4">
        &copy; 2026 Swiftgigs Technologies LTD ·{' '}
        <Link href="/terms" className="hover:text-foreground/70 transition-colors"><T>{"Terms"}</T></Link> ·{' '}
        <Link href="/privacy" className="hover:text-foreground/70 transition-colors"><T>{"Privacy"}</T></Link> ·{' '}
        <Link href="/data-deletion" className="hover:text-foreground/70 transition-colors"><T>{"Data Deletion"}</T></Link>
      </p>
    </div>
  );
}
