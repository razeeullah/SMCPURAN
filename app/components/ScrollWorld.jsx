"use client";

/*
  Shifa Medical Complex — scroll-world video scrub engine.
  Ported from the scroll-world skill (scrub-engine.js) for Next.js App Router:
  - Interleaved dive + connector video chain (blob URLs for universal seekability)
  - Lazy prefetching, rAF smoothing, lingerEase mid-scene dwell
  - Mobile variants (-m.mp4), seek-coalescing, iOS first-gesture priming,
    poster-until-seeked anti-flash, and height-only mobile resize guard
  - Sticky viewport stage so Navbar and sections below flow naturally
  - Reduced-motion static poster fallback
*/

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useReducedMotion } from "framer-motion";
import { CONTACT } from "../data/hospital";

const SCENES = [
  {
    id: "arrival",
    label: "Arrival",
    still: "/posters/dive1.jpg",
    clip: "/videos/dive1.mp4",
    clipMobile: "/videos/dive1-m.mp4",
    accent: "#14b8a6",
    scroll: 3.0,
    linger: 0.42,
    eyebrow: "Shifa Medical Complex · Puran, Shangla",
    title: "Care close to home.",
    body: "A licensed hospital on Main Mingora Road, Bangalai, Aloch Puran — established 2023, with 30 licensed beds. Scroll to fly through the hospital tour.",
    tags: ["Established 2023", "30 licensed beds", "KP Health Care Commission"],
  },
  {
    id: "reception",
    label: "Reception",
    still: "/posters/dive2.jpg",
    clip: "/videos/dive2.mp4",
    clipMobile: "/videos/dive2-m.mp4",
    accent: "#0d9488",
    scroll: 2.8,
    linger: 0.45,
    eyebrow: "Welcome & registration",
    title: "Reception confirms your visit.",
    body: "Book online, then staff confirm your appointment — the form alone does not confirm it. Bring your CNIC, previous reports, and current medicines.",
    tags: ["Book online", "Staff confirmation", "Sehat Card Plus"],
  },
  {
    id: "clinics",
    label: "OPD & Pediatrics",
    still: "/posters/dive3.jpg",
    clip: "/videos/dive3.mp4",
    clipMobile: "/videos/dive3-m.mp4",
    accent: "#2dd4bf",
    scroll: 3.0,
    linger: 0.45,
    eyebrow: "Outpatient clinics",
    title: "Specialists for the whole family.",
    body: "Consultations in pediatrics, cardiology, gynecology & obstetrics, general & laparoscopic surgery, ENT, gastroenterology, and internal medicine.",
    tags: ["Pediatrics", "Cardiology", "Gynecology", "ENT"],
  },
  {
    id: "diagnostics",
    label: "Laboratory",
    still: "/posters/dive4.jpg",
    clip: "/videos/dive4.mp4",
    clipMobile: "/videos/dive4-m.mp4",
    accent: "#38bdf8",
    scroll: 3.1,
    linger: 0.45,
    eyebrow: "24/7 Diagnostics",
    title: "Laboratory, X-ray and ECG.",
    body: "24/7 laboratory testing alongside X-ray imaging and ECG heart monitoring — confirm specific test availability with reception before visiting.",
    tags: ["24/7 Laboratory", "X-ray", "ECG"],
  },
  {
    id: "operation-theatre",
    label: "Operation theatre",
    still: "/posters/dive5.jpg",
    clip: "/videos/dive5.mp4",
    clipMobile: "/videos/dive5-m.mp4",
    accent: "#14b8a6",
    scroll: 3.6,
    linger: 0.48,
    eyebrow: "Surgical care",
    title: "Modern operation theatres.",
    body: "General, laparoscopic, and bariatric surgery consultations supported by dedicated surgical suites and post-operative recovery.",
    tags: ["General surgery", "Laparoscopic", "Recovery bay"],
  },
  {
    id: "inpatient",
    label: "ICU & booking",
    still: "/posters/dive6.jpg",
    clip: "/videos/dive6.mp4",
    clipMobile: "/videos/dive6-m.mp4",
    accent: "#0f766e",
    scroll: 3.2,
    linger: 0.5,
    eyebrow: "24/7 Care & follow-up",
    title: "Emergency, inpatient care & booking.",
    body: "Round-the-clock emergency support, monitored inpatient wards, and hospital pharmacy. For urgent care, call reception directly.",
    tags: ["24/7 Emergency", "Inpatient care", "Pharmacy"],
    cta: { label: "Book appointment", href: "/#booking" },
    ctaPhone: { label: `Call ${CONTACT.phoneDisplay}`, href: CONTACT.phoneHref },
    ctaAlt: { label: "Chat on WhatsApp", href: CONTACT.whatsapp },
  },
];

const CONNECTORS = [
  "/videos/conn1.mp4",
  "/videos/conn2.mp4",
  "/videos/conn3.mp4",
  "/videos/conn4.mp4",
  "/videos/conn5.mp4",
];

const CONNECTORS_MOBILE = [
  "/videos/conn1-m.mp4",
  "/videos/conn2-m.mp4",
  "/videos/conn3-m.mp4",
  "/videos/conn4-m.mp4",
  "/videos/conn5-m.mp4",
];

const DIVE_SCROLL = 3.0;
const CONN_SCROLL = 1.5;
const CROSSFADE = 0.24; // viewport-heights seam dissolve

const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const smooth = (x) => {
  const t = clamp(x);
  return t * t * (3 - 2 * t);
};
const lingerEase = (x, L) => {
  const k = clamp(L);
  const c = x - 0.5;
  return (1 - k) * x + k * (4 * c * c * c + 0.5);
};

function SceneCopy({ scene, active }) {
  return (
    <div className="max-w-xl border-l-4 border-teal-400 bg-navy/82 p-5 text-white shadow-2xl backdrop-blur-md sm:p-8">
      <p className="mb-2.5 text-xs font-semibold uppercase tracking-[.22em] text-teal-200">
        {scene.eyebrow}
      </p>
      <h2 className="font-display text-3xl leading-[1.06] sm:text-5xl">{scene.title}</h2>
      <p className="mt-3.5 text-sm leading-relaxed text-slate-200 sm:text-base">{scene.body}</p>
      <ul className="mt-4 flex flex-wrap gap-2" aria-label={`${scene.label} highlights`}>
        {scene.tags.map((t) => (
          <li
            key={t}
            className="border border-white/25 bg-white/5 px-3 py-1 text-xs font-semibold tracking-wide text-slate-100"
          >
            {t}
          </li>
        ))}
      </ul>
      {scene.cta && (
        <div
          className="mt-6 flex flex-wrap gap-3"
          style={{ pointerEvents: active ? "auto" : "none" }}
        >
          <Link
            href={scene.cta.href}
            tabIndex={active ? 0 : -1}
            className="bg-red-700 px-5 py-3 text-sm font-semibold text-white transition hover:bg-red-800 sm:px-6 sm:py-3.5 sm:text-base"
          >
            {scene.cta.label}
          </Link>
          {scene.ctaPhone && (
            <a
              href={scene.ctaPhone.href}
              tabIndex={active ? 0 : -1}
              className="bg-white px-5 py-3 text-sm font-semibold text-navy transition hover:bg-teal-50 sm:px-6 sm:py-3.5 sm:text-base"
            >
              {scene.ctaPhone.label}
            </a>
          )}
          {scene.ctaAlt && (
            <a
              href={scene.ctaAlt.href}
              target="_blank"
              rel="noopener"
              tabIndex={active ? 0 : -1}
              className="border border-white/40 px-5 py-3 text-sm font-semibold text-white transition hover:bg-white/10 sm:px-6 sm:py-3.5 sm:text-base"
            >
              {scene.ctaAlt.label}
            </a>
          )}
        </div>
      )}
    </div>
  );
}

function StaticWorld() {
  return (
    <div className="bg-navy">
      {SCENES.map((scene) => (
        <section key={scene.id} aria-label={scene.label} className="relative border-b border-white/10">
          <div className="relative h-[68dvh] min-h-[400px]">
            <Image
              src={scene.still}
              alt={`${scene.label} at Shifa Medical Complex`}
              fill
              sizes="100vw"
              className="object-cover"
            />
            <div aria-hidden="true" className="absolute inset-0 bg-navy/30" />
          </div>
          <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6">
            <SceneCopy scene={scene} active />
          </div>
        </section>
      ))}
    </div>
  );
}

export default function ScrollWorld() {
  const reduce = useReducedMotion();
  const trackRef = useRef(null);
  const stageRef = useRef(null);
  const progressBarRef = useRef(null);
  const scrollPctRef = useRef(null);
  const hintRef = useRef(null);
  const sceneElsRef = useRef([]);
  const stillElsRef = useRef([]);
  const copyElsRef = useRef([]);
  const jumpToRef = useRef(null);

  const [active, setActive] = useState(0);
  const [loadedClips, setLoadedClips] = useState(0);
  const [totalClips] = useState(SCENES.length + CONNECTORS.length);

  useEffect(() => {
    if (reduce) return;

    const track = trackRef.current;
    const stage = stageRef.current;
    if (!track || !stage) return;

    const coarse = window.matchMedia("(hover: none) and (pointer: coarse)").matches;
    const smallMQ = window.matchMedia("(max-width: 860px)");
    const isMobile = () => coarse || smallMQ.matches;

    // Build interleaved segment chain: dive0, conn0, dive1, ... diveN-1
    const segments = [];
    const diveSegments = [];
    SCENES.forEach((s, i) => {
      const dive = {
        kind: "dive",
        si: i,
        clip: s.clip,
        clipM: s.clipMobile,
        still: s.still,
        w: s.scroll || DIVE_SCROLL,
        linger: s.linger || 0,
        start: 0,
        end: 0,
        video: null,
        blobUrl: null,
        hasClip: false,
        loading: false,
        ready: false,
        cur: 0,
        target: 0,
        visible: false,
      };
      segments.push(dive);
      diveSegments[i] = dive;

      if (i < SCENES.length - 1 && CONNECTORS[i]) {
        segments.push({
          kind: "conn",
          si: i,
          clip: CONNECTORS[i],
          clipM: CONNECTORS_MOBILE[i],
          still: SCENES[i + 1].still,
          w: CONN_SCROLL,
          linger: 0,
          start: 0,
          end: 0,
          video: null,
          blobUrl: null,
          hasClip: false,
          loading: false,
          ready: false,
          cur: 0,
          target: 0,
          visible: false,
        });
      }
    });

    const NSEG = segments.length;
    let stageH = stage.clientHeight || Math.max(420, window.innerHeight - 72);
    let totalW = 0;
    let activeIdx = -1;
    let ticking = false;
    let laidOutW = window.innerWidth;
    let destroyed = false;
    let userReady = false;
    let rafId = 0;

    function primeVideo(v) {
      if (!isMobile() || !v) return;
      try {
        const p = v.play();
        if (p && p.then) {
          p.then(() => {
            try {
              v.pause();
            } catch {}
          }).catch(() => {});
        }
      } catch {}
    }

    function onFirstGesture() {
      if (userReady) return;
      userReady = true;
      segments.forEach((s) => primeVideo(s.video));
    }

    function loadClip(s, idx) {
      if (destroyed || s.loading || !s.clip) return;
      s.loading = true;
      const url = isMobile() && s.clipM ? s.clipM : s.clip;

      fetch(url)
        .then((r) => (r.ok ? r.blob() : Promise.reject(new Error(`HTTP ${r.status}`))))
        .then((blob) => {
          if (destroyed) return;
          const sceneEl = sceneElsRef.current[idx];
          if (!sceneEl) return;

          const blobUrl = URL.createObjectURL(blob);
          const v = document.createElement("video");
          v.className = "absolute inset-0 z-[1] h-full w-full object-cover";
          v.muted = true;
          v.playsInline = true;
          v.preload = "auto";
          v.setAttribute("muted", "");
          v.setAttribute("playsinline", "");
          v.setAttribute("aria-hidden", "true");
          v.src = blobUrl;

          v.addEventListener("loadedmetadata", () => {
            if (destroyed) return;
            s.ready = true;
            // Nudge initial seek so the first seeked event paints a frame on desktop & iOS
            try {
              v.currentTime = Math.max(0.001, clamp(s.cur, 0, 0.999) * (v.duration || 1));
            } catch {}
            read();
          });

          // Reveal the video (hide poster) only once a real frame has painted
          v.addEventListener(
            "seeked",
            () => {
              if (!destroyed && sceneEl) sceneEl.classList.add("has-clip");
            },
            { once: true },
          );

          v.addEventListener("loadeddata", () => {
            if (destroyed) return;
            try {
              v.pause();
            } catch {}
            if (userReady) primeVideo(v);
          });

          sceneEl.appendChild(v);
          s.video = v;
          s.blobUrl = blobUrl;
          s.hasClip = true;
          setLoadedClips((c) => c + 1);
        })
        .catch(() => {
          s.loading = false;
        });
    }

    function unloadClip(s, idx) {
      if (!s.hasClip && !s.video && !s.blobUrl) return;
      const sceneEl = sceneElsRef.current[idx];
      if (sceneEl) sceneEl.classList.remove("has-clip");
      if (s.video && s.video.parentNode) s.video.parentNode.removeChild(s.video);
      if (s.blobUrl) URL.revokeObjectURL(s.blobUrl);
      s.video = null;
      s.blobUrl = null;
      s.hasClip = false;
      s.loading = false;
      s.ready = false;
      setLoadedClips((c) => Math.max(0, c - 1));
    }

    function layout() {
      stageH = stage.clientHeight || Math.max(420, window.innerHeight - 72);
      laidOutW = window.innerWidth;
      let off = 0;
      segments.forEach((s) => {
        s.start = off * stageH;
        off += s.w;
        s.end = off * stageH;
      });
      totalW = off;
      // +stageH so the sticky stage spans the full scroll distance before unsticking
      track.style.height = `${Math.round(totalW * stageH + stageH)}px`;
      read();
    }

    function read() {
      if (destroyed) return;
      const trackTop = track.getBoundingClientRect().top + window.scrollY;
      // Scroll position relative to when the sticky stage locks beneath the 72px navbar
      const y = clamp(window.scrollY - (trackTop - 72), 0, totalW * stageH);
      const fade = CROSSFADE * stageH;

      let ci = 0;
      for (let i = 0; i < NSEG; i++) {
        if (y >= segments[i].start) ci = i;
      }

      // Prioritize loading the active segment first, then prefetch neighbors
      loadClip(segments[ci], ci);

      for (let i = 0; i < NSEG; i++) {
        const s = segments[i];
        if (i !== ci && y > s.start - 1.5 * stageH && y < s.end + 1.5 * stageH) {
          loadClip(s, i);
        } else if (i !== ci && (y < s.start - 4.5 * stageH || y > s.end + 4.5 * stageH)) {
          unloadClip(s, i);
        }

        const local = clamp((y - s.start) / (s.end - s.start), 0, 1);
        s.target = s.linger ? lingerEase(local, s.linger) : local;

        let outside = 0;
        if (y < s.start) outside = s.start - y;
        else if (y > s.end) outside = y - s.end;

        const op = i === 0 && y <= 0 ? 1 : i === NSEG - 1 && y >= totalW * stageH ? 1 : smooth(1 - outside / fade);
        const sceneEl = sceneElsRef.current[i];
        const stillEl = stillElsRef.current[i];

        if (sceneEl) {
          sceneEl.style.opacity = String(op);
          sceneEl.style.zIndex = i === ci ? "12" : String(10 + Math.round(op * 2));
        }
        s.visible = op > 0.001;

        if (stillEl && (!s.hasClip || !s.ready)) {
          const sc = 1.02 + local * 0.12;
          stillEl.style.transform = `scale(${sc.toFixed(3)})`;
        }
      }

      // Continuous copy windows: each scene's text owns its dive plus half of each
      // adjacent connector, crossfading smoothly around connector midpoints so
      // there is never a blank "no text" stretch while scrolling.
      const copyBand = Math.max(0.25 * stageH, CROSSFADE * stageH);
      for (let i = 0; i < SCENES.length; i++) {
        const seg = diveSegments[i];
        const prevConn = i > 0 ? segments[segments.indexOf(seg) - 1] : null;
        const nextConn = i < SCENES.length - 1 ? segments[segments.indexOf(seg) + 1] : null;
        const winStart =
          i === 0 ? 0 : prevConn && prevConn.kind === "conn" ? (prevConn.start + prevConn.end) * 0.5 : seg.start;
        const winEnd =
          i === SCENES.length - 1
            ? totalW * stageH
            : nextConn && nextConn.kind === "conn"
              ? (nextConn.start + nextConn.end) * 0.5
              : seg.end;

        const fadeIn = i === 0 ? 1 : smooth((y - (winStart - copyBand * 0.5)) / copyBand);
        const fadeOut =
          i === SCENES.length - 1 ? 1 : smooth((winEnd + copyBand * 0.5 - y) / copyBand);
        const cop = Math.min(fadeIn, fadeOut);

        const pr = clamp((y - seg.start) / (seg.end - seg.start), 0, 1);
        const copyEl = copyElsRef.current[i];
        if (copyEl) {
          copyEl.style.opacity = String(cop);
          copyEl.style.transform = `translate3d(0, ${((0.5 - pr) * 16).toFixed(1)}px, 0)`;
          copyEl.style.pointerEvents = cop > 0.45 ? "auto" : "none";
        }
      }

      const cur = segments[ci];
      const near = clamp(
        cur.kind === "dive"
          ? cur.si
          : (y - cur.start) / (cur.end - cur.start) > 0.5
            ? cur.si + 1
            : cur.si,
        0,
        SCENES.length - 1,
      );

      if (near !== activeIdx) {
        activeIdx = near;
        setActive(near);
      }

      const ratio = totalW > 0 ? clamp(y / (totalW * stageH)) : 0;
      if (scrollPctRef.current) {
        scrollPctRef.current.textContent = `${Math.round(ratio * 100)}%`;
      }
      if (progressBarRef.current) {
        progressBarRef.current.style.transform = `scaleX(${ratio})`;
      }
      if (hintRef.current) {
        hintRef.current.style.opacity = String(clamp(1 - y / (0.45 * stageH)));
      }
      ticking = false;
    }

    function raf() {
      if (destroyed) return;
      const eps = isMobile() ? 0.02 : 0.008;
      for (let i = 0; i < NSEG; i++) {
        const s = segments[i];
        if (!s.hasClip || !s.ready || !s.video) continue;
        // Seek-coalescing: never pile up seeks while decoder is busy
        if (s.video.seeking) continue;
        if (!s.visible && Math.abs(s.cur - s.target) < 0.002) continue;

        s.cur += (s.target - s.cur) * 0.08;
        const dur = s.video.duration || 1;
        const t = clamp(s.cur, 0, 0.998) * dur;
        if (Math.abs(s.video.currentTime - t) > eps) {
          try {
            s.video.currentTime = t;
          } catch {}
        }
      }
      rafId = requestAnimationFrame(raf);
    }

    jumpToRef.current = (i) => {
      const seg = diveSegments[i];
      if (!seg) return;
      const trackTop = track.getBoundingClientRect().top + window.scrollY;
      const targetOffset = i === 0 ? 0 : seg.start + (seg.end - seg.start) * 0.48;
      window.scrollTo({
        top: trackTop - 72 + targetOffset,
        behavior: "smooth",
      });
    };

    function onScroll() {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(read);
      }
    }

    function onResize() {
      // Ignore height-only mobile browser URL-bar collapse resizes
      if (coarse && window.innerWidth === laidOutW) return;
      layout();
    }

    window.addEventListener("pointerdown", onFirstGesture, { once: true, passive: true });
    window.addEventListener("touchstart", onFirstGesture, { once: true, passive: true });
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onResize);
    window.addEventListener("orientationchange", layout);

    layout();
    rafId = requestAnimationFrame(raf);

    return () => {
      destroyed = true;
      cancelAnimationFrame(rafId);
      window.removeEventListener("pointerdown", onFirstGesture);
      window.removeEventListener("touchstart", onFirstGesture);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
      window.removeEventListener("orientationchange", layout);
      segments.forEach((s) => {
        if (s.video && s.video.parentNode) s.video.parentNode.removeChild(s.video);
        if (s.blobUrl) URL.revokeObjectURL(s.blobUrl);
      });
    };
  }, [reduce]);

  if (reduce) return <StaticWorld />;

  // Mirror segment order for declarative JSX containers so refs map 1:1
  const segmentSpecs = [];
  SCENES.forEach((s, i) => {
    segmentSpecs.push({ key: `dive-${s.id}`, still: s.still, alt: `${s.label} at Shifa Medical Complex` });
    if (i < SCENES.length - 1 && CONNECTORS[i]) {
      segmentSpecs.push({
        key: `conn-${i}`,
        still: SCENES[i + 1].still,
        alt: "",
      });
    }
  });

  return (
    <div ref={trackRef} className="relative bg-navy">
      <div
        ref={stageRef}
        className="sticky top-[72px] h-[calc(100dvh-72px)] min-h-[460px] overflow-hidden bg-navy"
      >
        {/* Top scrub progress bar */}
        <div
          aria-hidden="true"
          className="absolute inset-x-0 top-0 z-30 h-[3px] bg-white/10"
        >
          <span
            ref={progressBarRef}
            className="block h-full w-full origin-left scale-x-0 bg-teal-400"
          />
        </div>

        {/* Top HUD: Counter + Quick Section Pills */}
        <div className="pointer-events-none absolute inset-x-0 top-4 z-20 mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 sm:px-6">
          <div className="pointer-events-auto flex items-center gap-3 bg-navy/75 px-3.5 py-2 text-xs font-semibold tracking-[.18em] text-white backdrop-blur-md">
            <span>
              {String(active + 1).padStart(2, "0")} / {String(SCENES.length).padStart(2, "0")}
            </span>
            <span className="text-teal-300">·</span>
            <span>{SCENES[active].label.toUpperCase()}</span>
            {loadedClips < totalClips && (
              <span className="hidden text-[10px] font-normal tracking-normal text-slate-300 sm:inline">
                ({loadedClips}/{totalClips} clips)
              </span>
            )}
          </div>

          <nav
            aria-label="Tour chapters"
            className="pointer-events-auto hidden items-center gap-1 rounded-full border border-white/15 bg-navy/70 p-1 backdrop-blur-md lg:flex"
          >
            {SCENES.map((scene, i) => (
              <button
                key={scene.id}
                type="button"
                onClick={() => jumpToRef.current?.(i)}
                className={`rounded-full px-3 py-1.5 text-xs font-semibold transition ${
                  active === i
                    ? "bg-teal-600 text-white"
                    : "text-slate-300 hover:bg-white/10 hover:text-white"
                }`}
              >
                {scene.label}
              </button>
            ))}
          </nav>

          <div
            ref={scrollPctRef}
            className="hidden text-xs font-semibold tracking-[.16em] text-white/80 sm:block lg:hidden"
          >
            0%
          </div>
        </div>

        {/* Video + Poster Stage */}
        <div className="pointer-events-none absolute inset-0 z-10">
          {segmentSpecs.map((seg, idx) => (
            <div
              key={seg.key}
              ref={(el) => {
                sceneElsRef.current[idx] = el;
              }}
              className="sw-vid-scene absolute inset-0 opacity-0 will-change-[opacity]"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                ref={(el) => {
                  stillElsRef.current[idx] = el;
                }}
                src={seg.still}
                alt={seg.alt}
                decoding="async"
                className="sw-vid-still absolute inset-0 h-full w-full object-cover transition-opacity duration-300 will-change-transform"
              />
            </div>
          ))}
        </div>

        {/* Scrim gradients for legible typography while keeping enhanced video vivid */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-[15] bg-gradient-to-r from-navy/55 via-navy/15 to-transparent"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 z-[15] h-40 bg-gradient-to-t from-navy/65 to-transparent"
        />

        {/* Pinned per-scene editorial copy */}
        <div className="pointer-events-none absolute inset-0 z-20">
          <div className="relative mx-auto h-full max-w-7xl px-4 sm:px-6">
            {SCENES.map((scene, i) => (
              <div
                key={scene.id}
                className="pointer-events-none absolute inset-x-4 bottom-16 sm:inset-x-6 sm:bottom-auto sm:top-1/2 sm:-translate-y-1/2"
              >
                <article
                  ref={(el) => {
                    copyElsRef.current[i] = el;
                  }}
                  className={`will-change-[opacity,transform] ${i === 0 ? "" : "opacity-0"}`}
                >
                  <SceneCopy scene={scene} active={active === i} />
                </article>
              </div>
            ))}
          </div>
        </div>

        {/* Right-hand interactive route rail */}
        <nav
          aria-label="Hospital tour scenes"
          className="absolute right-3 top-1/2 z-30 hidden -translate-y-1/2 flex-col gap-1 sm:right-5 sm:flex"
        >
          {SCENES.map((scene, i) => (
            <button
              key={scene.id}
              type="button"
              onClick={() => jumpToRef.current?.(i)}
              aria-label={`Go to ${scene.label}`}
              aria-current={active === i ? "true" : undefined}
              className="group flex items-center justify-end gap-3 py-1.5"
            >
              <span
                className={`rounded-full px-2.5 py-1 text-xs font-semibold tracking-wide backdrop-blur-sm transition ${
                  active === i
                    ? "bg-navy/80 text-white"
                    : "bg-navy/60 text-white/0 group-hover:text-white/90"
                }`}
              >
                {scene.label}
              </span>
              <span
                aria-hidden="true"
                className={`block transition-all ${
                  active === i
                    ? "h-8 w-1.5 bg-teal-400"
                    : "h-2.5 w-1.5 bg-white/50 group-hover:bg-white"
                }`}
              />
            </button>
          ))}
        </nav>

        {/* Scroll-to-fly-in hint */}
        <div
          ref={hintRef}
          aria-hidden="true"
          className="pointer-events-none absolute bottom-4 left-1/2 z-20 flex -translate-x-1/2 flex-col items-center gap-2 text-[11px] font-semibold uppercase tracking-[.22em] text-white/85"
        >
          <span>Scroll to fly through</span>
          <span className="relative h-7 w-4 rounded-full border border-white/40">
            <span className="absolute left-1/2 top-1.5 h-1.5 w-1 -translate-x-1/2 animate-bounce rounded-full bg-teal-300" />
          </span>
        </div>
      </div>

      <style jsx>{`
        .sw-vid-scene.has-clip .sw-vid-still {
          opacity: 0;
        }
      `}</style>
    </div>
  );
}
