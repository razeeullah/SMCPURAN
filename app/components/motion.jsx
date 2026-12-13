"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useInView, useMotionValueEvent, useReducedMotion, useScroll, useSpring, useTransform, AnimatePresence } from "framer-motion";

/* Section reveal — fade + rise/slide/scale once, disabled for reduced motion.
   `from`: "up" (default) | "left" | "right" | "scale" */
export function Reveal({ children, delay = 0, className, from = "up" }) {
  const reduce = useReducedMotion();
  const offsets = {
    up: { y: 28 },
    left: { x: -36 },
    right: { x: 36 },
    scale: { scale: 0.96, y: 16 },
  };
  return (
    <motion.div
      className={className}
      initial={reduce ? false : { opacity: 0, ...offsets[from] }}
      whileInView={{ opacity: 1, x: 0, y: 0, scale: 1 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}

/* Reading-progress bar pinned to the top of the viewport */
export function ScrollProgress() {
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 30, mass: 0.3 });
  if (reduce) return null;
  return (
    <motion.div
      aria-hidden="true"
      style={{ scaleX }}
      className="fixed inset-x-0 top-0 z-[60] h-1 origin-left bg-teal-600"
    />
  );
}

/* Gentle vertical parallax — wrap in an overflow-hidden container and
   scale the child slightly (e.g. scale-110 on an image) so edges stay covered */
export function Parallax({ children, className, amount = 18 }) {
  const ref = useRef(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [-amount, amount]);
  if (reduce) return <div className={className}>{children}</div>;
  return (
    <div ref={ref} className={className}>
      <motion.div style={{ y }}>{children}</motion.div>
    </div>
  );
}

/* Back-to-top button — appears after scrolling, bottom-left so it never
   collides with the WhatsApp button at bottom-right */
export function BackToTop() {
  const reduce = useReducedMotion();
  const { scrollY } = useScroll();
  const [show, setShow] = useState(false);
  useMotionValueEvent(scrollY, "change", (v) => setShow(v > 600));
  return (
    <AnimatePresence>
      {show && (
        <motion.button
          type="button"
          aria-label="Back to top"
          initial={reduce ? false : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          exit={reduce ? { opacity: 0 } : { opacity: 0, y: 16 }}
          transition={{ duration: 0.3, ease: "easeOut" }}
          onClick={() => window.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" })}
          className="fixed bottom-5 left-5 z-50 flex items-center gap-2 rounded-full bg-navy px-4 py-3 text-sm font-semibold text-white shadow-lg transition hover:bg-teal-700"
        >
          <span aria-hidden="true">↑</span> Top
        </motion.button>
      )}
    </AnimatePresence>
  );
}

/* Blur Reveal (21st.dev @tom_ui) — headline sharpens character by character */
export function BlurReveal({ text, className, delay = 0 }) {
  const reduce = useReducedMotion();
  if (reduce) return <span className={className}>{text}</span>;
  return (
    <span className={className} aria-label={text}>
      {text.split("").map((ch, i) => (
        <motion.span
          key={i}
          aria-hidden
          initial={{ opacity: 0, filter: "blur(8px)" }}
          animate={{ opacity: 1, filter: "blur(0px)" }}
          transition={{ duration: 0.6, delay: delay + i * 0.035, ease: "easeOut" }}
          className="inline-block whitespace-pre"
        >
          {ch}
        </motion.span>
      ))}
    </span>
  );
}

/* Word Fade In (21st.dev @dillionverma) — sentence fades in word by word */
export function WordFadeIn({ text, className }) {
  const reduce = useReducedMotion();
  const words = text.split(" ");
  if (reduce) return <span className={className}>{text}</span>;
  return (
    <span className={className}>
      {words.map((w, i) => (
        <motion.span
          key={i}
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: i * 0.06, ease: "easeOut" }}
          className="mr-[0.3em] inline-block"
        >
          {w}
        </motion.span>
      ))}
    </span>
  );
}

/* Number Ticker (21st.dev @danielpetho, basic-number-ticker) — counts up once in view */
export function NumberTicker({ value, suffix = "", className }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-40px" });
  const reduce = useReducedMotion();
  const [n, setN] = useState(0);
  useEffect(() => {
    if (!inView) return;
    if (reduce) {
      setN(value);
      return;
    }
    const start = performance.now();
    const dur = 1400;
    let raf;
    const tick = (now) => {
      const p = Math.min(1, (now - start) / dur);
      setN(Math.round(value * (1 - Math.pow(1 - p, 3))));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView, value, reduce]);
  return (
    <span ref={ref} className={className}>
      {n.toLocaleString("en-US")}
      {suffix}
    </span>
  );
}

/* Text Rotate (21st.dev @danielpetho) — slow rotating specialty word, 3s each */
export function TextRotate({ words, className }) {
  const reduce = useReducedMotion();
  const [i, setI] = useState(0);
  useEffect(() => {
    if (reduce) return;
    const id = setInterval(() => setI((v) => (v + 1) % words.length), 3000);
    return () => clearInterval(id);
  }, [words.length, reduce]);
  if (reduce) return <span className={className}>{words[0]}</span>;
  return (
    <span className={className}>
      <AnimatePresence mode="wait">
        <motion.span
          key={words[i]}
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -14 }}
          transition={{ duration: 0.45, ease: "easeOut" }}
          className="inline-block"
        >
          {words[i]}
        </motion.span>
      </AnimatePresence>
    </span>
  );
}

/* Parallax text strip (21st.dev @uniquesonu) — slow horizontal drift, no skew */
export function ParallaxStrip({ items }) {
  const ref = useRef(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const x = useTransform(scrollYProgress, [0, 1], ["0%", "-12%"]);
  const row = items.join("  •  ") + "  •  ";
  if (reduce) {
    return (
      <div ref={ref} className="overflow-hidden border-y border-slate-200 bg-slate-50 py-3 text-center text-sm font-semibold tracking-wide text-slate-500">
        {row}
      </div>
    );
  }
  return (
    <div ref={ref} className="overflow-hidden border-y border-slate-200 bg-slate-50 py-3">
      <motion.div style={{ x }} className="whitespace-nowrap text-sm font-semibold tracking-wide text-slate-500">
        {row}
        {row}
      </motion.div>
    </div>
  );
}

/* Logo Marquee pattern (21st.dev @grootstudio) — slow loop, paused on hover.
   No invented partners: only verified trust items. */
export function TrustMarquee({ items }) {
  const row = items.map((t) => (
    <span key={t} className="mx-6 inline-flex items-center gap-2 whitespace-nowrap text-sm font-semibold text-slate-600">
      <span className="text-teal-700">✓</span> {t}
    </span>
  ));
  return (
    <div className="group overflow-hidden border-y border-slate-200 bg-white py-4 [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]">
      <div className="flex w-max animate-[marquee_30s_linear_infinite] group-hover:[animation-play-state:paused]">
        {row}
        {row}
      </div>
    </div>
  );
}

/* Scroll expansion for the hero image (21st.dev @arunachalam) */
export function useHeroScale() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const scale = useTransform(scrollYProgress, [0, 1], [1, 1.12]);
  const opacity = useTransform(scrollYProgress, [0, 1], [0.4, 0.25]);
  return { ref, scale, opacity };
}
