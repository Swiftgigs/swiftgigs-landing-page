'use client';

import { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useSpring, useTransform } from 'framer-motion';
import { NigeriaMap } from '@/components/nigeria-map';

/* The footer's dotted Nigeria. As the footer scrolls into view the map rises
   and settles (a gentle parallax), fades in, and its purple glow swells. */
export function FooterBackdrop() {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end end'] });
  const p = useSpring(scrollYProgress, { stiffness: 90, damping: 24, mass: 0.6 });

  const y = useTransform(p, [0, 1], [90, 0]);
  const scale = useTransform(p, [0, 1], [1.12, 1]);
  const opacity = useTransform(p, [0, 0.7], [0, 1]);
  const glow = useTransform(p, [0.2, 1], [0, 1]);

  return (
    <div ref={ref} aria-hidden className="pointer-events-none absolute inset-0">
      <motion.div
        style={reduce ? undefined : { opacity: glow }}
        className="absolute inset-0 bg-[radial-gradient(ellipse_50%_70%_at_75%_55%,rgba(134,87,162,0.22),transparent_70%)]"
      />
      <div className="absolute inset-0 opacity-25 md:opacity-50 [mask-image:linear-gradient(to_bottom,transparent,black_25%,black_80%,transparent)] md:[mask-image:linear-gradient(to_right,transparent_8%,black_55%)]">
        <motion.div style={reduce ? undefined : { y, scale, opacity }} className="absolute inset-0">
          <NigeriaMap
            pinsClassName="hidden"
            dotsClassName="brightness-[1.7] saturate-150"
            className="absolute left-1/2 top-1/2 h-[105%] -translate-x-1/2 -translate-y-1/2 md:left-auto md:right-[-4%] md:h-[145%] lg:right-[-6%] lg:h-[195%] md:translate-x-0"
          />
        </motion.div>
      </div>
    </div>
  );
}
