"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useInView, useReducedMotion, useScroll, useTransform, AnimatePresence } from "framer-motion";

/* Section reveal — fade + rise once, disabled for reduced motion */
export function Reveal({ children, delay = 0, className }) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      className={className}
      initial={reduce ? false : { opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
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
  const renderRow = (prefix) =>
    items.map((item, i) => (
      <span key={`${prefix}-${item}-${i}`} className="inline-flex items-center">
        <span className="px-5">{item}</span>
        <span aria-hidden="true" className="text-slate-300">•</span>
      </span>
    ));

  if (reduce) {
    return (
      <div ref={ref} className="overflow-hidden border-y border-slate-200 bg-slate-50 py-4 text-center text-base font-semibold tracking-wide text-slate-500">
        {renderRow("static")}
      </div>
    );
  }
  return (
    <div ref={ref} className="overflow-hidden border-y border-slate-200 bg-slate-50 py-4">
      <motion.div style={{ x }} className="whitespace-nowrap text-base font-semibold tracking-wide text-slate-500">
        {renderRow("a")}
        {renderRow("b")}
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
  const opacity = useTransform(scrollYProgress, [0, 1], [0.12, 0.05]);
  return { ref, scale, opacity };
}
