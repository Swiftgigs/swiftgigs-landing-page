'use client';

import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import Image from 'next/image';
import {
  ArrowLeft, Phone, Mic, Paperclip, MoreVertical,
  Wifi, Signal, BatteryFull, BadgeCheck, Lock, MapPin, Play, List as ListIcon, SquareArrowOutUpRight,
} from 'lucide-react';

/* WhatsApp brand colours, per the motion design */
const WA = {
  green: '#25D366',
  greenDark: '#1DA851',
  wallpaper: '#EFEAE2',
  out: '#D9FDD3',
  tick: '#53BDEB',
  inputBar: '#F0F2F5',
};

function StatusBar() {
  return (
    <div style={{ backgroundColor: WA.wallpaper }} className="flex items-center justify-between px-5 pt-2.5 pb-0.5 text-[#111B21] relative z-10">
      <span className="text-[11px] font-semibold tracking-wide">9:41</span>
      <span className="flex items-center gap-1.5">
        <Signal className="w-3 h-3" />
        <Wifi className="w-3.5 h-3.5" />
        <BatteryFull className="w-4 h-4" />
      </span>
    </div>
  );
}

function WAHeader() {
  return (
    <div style={{ backgroundColor: WA.wallpaper }} className="flex items-center gap-2 text-[#111B21] px-2.5 pt-2 pb-2.5 shrink-0 relative z-10">
      <ArrowLeft className="w-4 h-4 text-[#54656F] shrink-0" />
      <div className="w-8 h-8 rounded-full bg-white overflow-hidden shrink-0">
        <Image src="/logo-icon.png" alt="Swiftgigs" width={96} height={96} className="size-full object-cover scale-[1.7]" />
      </div>
      <div className="min-w-0 flex-1">
        <p className="font-semibold text-[11.5px] tracking-tight flex items-center gap-0.5 leading-tight">
          <span className="truncate">Swiftgigs Technologies Ltd</span>
          <BadgeCheck className="w-3 h-3 fill-[#25D366] text-white shrink-0" />
        </p>
        <p className="text-[10.5px] text-black/45 leading-tight">online</p>
      </div>
            <Phone className="w-4 h-4 text-[#54656F] shrink-0" />
      <MoreVertical className="w-4 h-4 text-[#54656F] shrink-0" />
    </div>
  );
}

function WAInputBar() {
  return (
    <div style={{ backgroundColor: WA.inputBar }} className="flex items-center gap-1.5 px-2 py-1.5 shrink-0 relative z-10">
      <div className="flex-1 h-9 bg-white rounded-full flex items-center px-3.5 gap-2 text-black/35">
        <span className="text-[12.5px]">Message</span>
        <Paperclip className="w-3.5 h-3.5 ml-auto" />
      </div>
      <div style={{ backgroundColor: WA.green }} className="w-9 h-9 rounded-full flex items-center justify-center shrink-0">
        <Mic className="w-4 h-4 text-white" />
      </div>
    </div>
  );
}

/* Interactive reply buttons. `link` is a CTA URL button (opens a page, so it
   carries WhatsApp's "open" icon); `list` opens an interactive list. */
function WAButtonRow({ label, kind }: { label: string; kind?: 'link' | 'list' }) {
  return (
    <div style={{ color: WA.greenDark }}
      className="border-t border-black/8 py-2 text-[12.5px] font-semibold flex items-center justify-center gap-1.5">
      {kind === 'link' && <SquareArrowOutUpRight className="w-3.5 h-3.5" />}
      {kind === 'list' && <ListIcon className="w-3.5 h-3.5" />}
      {label}
    </div>
  );
}

const botBubble = 'mr-auto max-w-[88%] bg-white rounded-lg rounded-tl-[3px] shadow-sm overflow-hidden';
const userBubble = 'ml-auto w-fit max-w-[78%] rounded-lg rounded-tr-[3px] shadow-sm';
const time = 'text-right text-[9px] text-black/35 mt-1';

const wave = [5, 9, 14, 8, 17, 11, 6, 15, 10, 18, 7, 12, 16, 9, 5, 13, 8, 11, 6, 9];

/* ─────────────────────────────────────────────────────────────────
   The conversation, mirroring the real Swiftgigs bot flow.
────────────────────────────────────────────────────────────────── */
const messages = {
  notice: (
    <div className="mx-auto w-fit bg-[#FFF3C7] text-black/60 rounded-md px-2.5 py-1 text-[9.5px] font-medium flex items-center gap-1 shadow-sm">
      <Lock className="w-2.5 h-2.5 shrink-0" /> Messages are end-to-end encrypted
    </div>
  ),
  welcome: (
    <div className={botBubble}>
      <div className="px-2.5 pt-2 pb-1.5">
        <p className="font-semibold mb-0.5">Welcome to Swiftgigs 👋</p>
        <p className="text-black/70">We help you find trusted workers near you. What do you want to do?</p>
        <p className={time}>2:14 PM</p>
      </div>
      <WAButtonRow label="🧺 Request a service" />
      <WAButtonRow label="🛠 Become a Worker" />
    </div>
  ),
  request: (
    <div style={{ backgroundColor: WA.out }} className={`${userBubble} px-2.5 py-1.5`}>
      <p>Request a service</p>
      <p className="text-right text-[9px] text-black/35 mt-0.5">2:14 PM <span style={{ color: WA.tick }}>✓✓</span></p>
    </div>
  ),
  location: (
    <div className={`${botBubble} max-w-[85%]`}>
      <div className="px-2.5 pt-2 pb-1.5">
        <p className="font-semibold mb-0.5">📍 Share your location</p>
        <p className="text-black/70">This helps us find workers close to you.</p>
        <p className={time}>2:15 PM</p>
      </div>
      <WAButtonRow label="Send Location" />
    </div>
  ),
  pin: (
    <div style={{ backgroundColor: WA.out }} className={`${userBubble} w-[58%] p-1`}>
      <div className="h-16 rounded-md bg-[radial-gradient(circle_at_30%_40%,#CDE8D8,#B8D8C6)] relative overflow-hidden">
        <div className="absolute inset-0 opacity-30 bg-[linear-gradient(90deg,transparent_48%,#96BCA6_48%,#96BCA6_52%,transparent_52%),linear-gradient(0deg,transparent_58%,#96BCA6_58%,#96BCA6_62%,transparent_62%)]" />
        <MapPin className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-full w-5 h-5 text-red-500 fill-red-500" />
      </div>
      <p className="px-1.5 py-1 text-[10.5px] text-black/60">Lekki, Lagos</p>
    </div>
  ),
  describe: (
    <div className={botBubble}>
      <div className="px-2.5 pt-2 pb-1.5">
        <p className="font-semibold mb-0.5">Describe your task</p>
        <p className="text-black/70">Type it out or send a voice note. Add photos if they help.</p>
        <p className={time}>2:14 PM</p>
      </div>
    </div>
  ),
  voice: (
    <div style={{ backgroundColor: WA.out }} className={`${userBubble} w-[74%] px-2 py-1.5`}>
      <div className="flex items-center gap-2">
        <span className="size-7 rounded-full bg-[#1DA851] text-white flex items-center justify-center shrink-0">
          <Play className="w-3 h-3 fill-current ml-0.5" />
        </span>
        <span className="flex-1 flex items-center gap-[2px] h-5">
          {wave.map((h, i) => (
            <span key={i} style={{ height: h }} className={`w-[2px] rounded-full ${i < 6 ? 'bg-[#1DA851]' : 'bg-black/25'}`} />
          ))}
        </span>
        <Mic className="w-3.5 h-3.5 text-[#53BDEB] shrink-0" />
      </div>
      <p className="flex justify-between text-[9px] text-black/40 mt-0.5 pl-9">
        <span>0:07</span>
        <span>2:15 PM <span style={{ color: WA.tick }}>✓✓</span></span>
      </p>
    </div>
  ),
  pay: (
    <div className={`${botBubble} max-w-[90%]`}>
      <div className="px-2.5 pt-2 pb-2">
        <p className="text-black/70">Pay <span className="font-semibold text-black/80">₦4,500</span> now to confirm this job. Your worker is paid <span className="font-semibold text-black/80">only after you say the work is done</span>. Always pay through Swiftgigs, so your money stays safe.</p>
        <p className={time}>2:17 PM</p>
      </div>
      <WAButtonRow label="Pay Now" kind="link" />
    </div>
  ),
  confirmed: (
    <div className={`${botBubble} max-w-[90%]`}>
      <div className="px-2.5 pt-2 pb-2">
        <p className="font-semibold mb-0.5">Payment confirmed ✅</p>
        <p className="text-black/70">Job ID: <span className="font-semibold text-black/80">SG-48213</span></p>
        <p className="text-black/70 mb-2">We will keep your ₦4,500 safe until you say the job is done.</p>
        <div className="border-t border-black/8 pt-2 text-black/70">
          <p className="font-semibold text-black/80 mb-0.5">Your provider</p>
          <p className="flex items-center gap-1">Amaka O. · Cleaner <BadgeCheck className="w-3 h-3 fill-[#25D366] text-white shrink-0" /></p>
          <p>📞 +234 803 ••• ••67</p>
          <p className="mt-2">Meeting code: <span className="font-bold text-black">4821</span>. Share it when Amaka arrives.</p>
        </div>
        <p className={time}>2:18 PM</p>
      </div>
    </div>
  ),
  rating: (
    <div className={`${botBubble} max-w-[90%]`}>
      <div className="px-2.5 pt-2 pb-1.5">
        <p className="font-semibold mb-0.5">Job completed 🎉</p>
        <p className="text-black/70">How was Amaka’s work? Your rating helps keep Swiftgigs safe for everyone.</p>
        <p className={time}>5:30 PM</p>
      </div>
      <WAButtonRow label="⭐ Rate your provider" kind="list" />
    </div>
  ),
} as const;

type Key = keyof typeof messages;
const fromUser: Key[] = ['request', 'pin', 'voice'];

/* [message, ms to wait before it appears, show the typing dots first?] */
const script: [Key, number, boolean][] = [
  ['notice', 600, false],
  ['welcome', 700, false],
  ['request', 1800, false],
  ['describe', 1100, true],
  ['voice', 2000, false],
  ['location', 1300, true],
  ['pin', 1700, false],
  ['pay', 1500, true],
  ['confirmed', 3000, true],
  ['rating', 3400, true],
];
const HOLD = 5000;

function Typing() {
  return (
    <div className="mr-auto w-fit bg-white rounded-lg rounded-tl-[3px] shadow-sm px-3 py-2.5 flex gap-1">
      {[0, 1, 2].map((i) => (
        <span key={i} className="size-1.5 rounded-full bg-black/35 animate-bounce" style={{ animationDelay: `${i * 140}ms` }} />
      ))}
    </div>
  );
}

export function HeroChat() {
  const reduced = useReducedMotion();
  const [shown, setShown] = useState<Key[]>([]);
  const [typing, setTyping] = useState(false);
  const [fading, setFading] = useState(false);
  const [visible, setVisible] = useState(true);
  const stage = useRef<HTMLDivElement>(null);
  const list = useRef<HTMLDivElement>(null);
  const [offset, setOffset] = useState(0);

  /* only play while the phone is on screen */
  useEffect(() => {
    const el = stage.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { threshold: 0.15 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  /* the conversation, on a loop */
  useEffect(() => {
    if (reduced) { setShown(Object.keys(messages) as Key[]); return; }
    if (!visible) return;
    let dead = false;
    const timers: ReturnType<typeof setTimeout>[] = [];
    const later = (fn: () => void, ms: number) => { timers.push(setTimeout(() => { if (!dead) fn(); }, ms)); };

    const play = (i: number) => {
      if (i >= script.length) {
        later(() => setFading(true), HOLD);
        later(() => { setShown([]); setFading(false); play(0); }, HOLD + 700);
        return;
      }
      const [key, wait, withTyping] = script[i];
      const dots = withTyping ? 1100 : 0;
      if (withTyping) later(() => setTyping(true), wait - dots);
      later(() => { setTyping(false); setShown((s) => (s.includes(key) ? s : [...s, key])); play(i + 1); }, wait);
    };
    // always start from a clean chat (the effect re-runs on scroll in/out and in dev strict mode)
    setShown([]); setTyping(false); setFading(false);
    play(0);
    return () => { dead = true; timers.forEach(clearTimeout); };
  }, [reduced, visible]);

  /* scroll the conversation up as it grows, like a real chat */
  useLayoutEffect(() => {
    const view = stage.current, content = list.current;
    if (!view || !content) return;
    const measure = () => setOffset(Math.max(0, content.offsetHeight - view.offsetHeight));
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(content); ro.observe(view);
    return () => ro.disconnect();
  }, []);

  return (
    <div className="flex flex-col h-[560px] md:h-[620px] text-[12.5px] leading-snug">
      <StatusBar />
      <WAHeader />

      <div ref={stage} style={{ backgroundColor: WA.wallpaper }}
        className="relative flex-1 overflow-hidden">
        <motion.div
          ref={list}
          animate={{ y: -offset, opacity: fading ? 0 : 1 }}
          transition={{ y: { type: 'spring', stiffness: 140, damping: 26 }, opacity: { duration: 0.5 } }}
          className="px-2.5 pt-3 pb-3 space-y-2"
        >
          <AnimatePresence initial={false}>
            {shown.map((key) => (
              <motion.div key={key}
                initial={reduced ? false : { opacity: 0, y: 16, scale: 0.96 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                style={{ transformOrigin: fromUser.includes(key) ? 'right' : 'left' }}>
                {messages[key]}
              </motion.div>
            ))}
            {typing && (
              <motion.div key="typing" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.2 }}>
                <Typing />
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      </div>

      <WAInputBar />
    </div>
  );
}
