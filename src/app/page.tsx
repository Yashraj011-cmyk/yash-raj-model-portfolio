"use client";

import Image from "next/image";
import { ArrowDown, ArrowDownRight, ArrowRight, Menu, X } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import Lenis from "lenis";
import { gsap } from "gsap";

const basePath = process.env.NODE_ENV === "development" ? "" : "/yash-raj-model-portfolio";
const image = (file: string) => `${basePath}/assets/images/${file}`;
const poster = (file: string) => `${basePath}/assets/library/posters/${file}`;
const workHref = (slug: string) => `${basePath}/work/${slug}/`;

const navigation = [
  ["HOME", "#home"],
  ["SELECTED WORKS", "#selected-works"],
  ["FILMS", "#films"],
  ["MOVEMENT", "#movement"],
  ["EDITORIAL", "#editorial"],
  ["ABOUT", "#about"],
  ["CONTACT", "#contact"],
] as const;

const practice = [
  ["Creative direction", "Storytelling, content concepts and short-form visual ideas."],
  ["Production", "Shoot coordination, video-editing supervision and publishing checks."],
  ["Social & communication", "Social media strategy, trend research, public relations and brand communication."],
  ["Campus media", "University digital media activities, promotion, event coverage and creative-team coordination."],
] as const;

const equipment = [
  ["CAMERAS", "Sony A7 IV · Sony A7 III"],
  ["LENSES", "85mm · 50mm · 35mm · 20mm"],
  ["LIGHTING", "Godox 500R LC · Simpax 500R LC · Simpax 250W · Snoot"],
  ["OTHER", "Digital microphone · DJI Ronin RS4 Gimbal"],
] as const;

const practiceHighlights = [
  "Short-form Instagram content created for high audience reach.",
  "Campus media, promotional campaigns and event coverage.",
  "Creative workflows coordinated from shoot planning to publishing.",
  "Relatable content concepts developed for social audiences.",
] as const;

function Preloader() {
  const [progress, setProgress] = useState(0);
  const [visible, setVisible] = useState(true);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    const start = performance.now();
    const duration = reduceMotion ? 100 : 620;
    let frame = 0;
    let timeout: ReturnType<typeof setTimeout>;
    const tick = (now: number) => {
      const next = Math.min(100, Math.round(((now - start) / duration) * 100));
      setProgress(next);
      if (next < 100) frame = requestAnimationFrame(tick);
      else timeout = setTimeout(() => setVisible(false), reduceMotion ? 0 : 160);
    };
    frame = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(frame);
      clearTimeout(timeout);
    };
  }, [reduceMotion]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          className="preloader"
          aria-label="Loading Yash Raj portfolio"
          aria-live="polite"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, y: "-3%" }}
          transition={{ duration: reduceMotion ? 0 : 0.42, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="preloader-brand">YASH RAJ<span>®</span></div>
          <div className="preloader-bottom">
            <span>BEYOND THE FRAME.</span>
            <span className="preloader-number">{progress}<small>%</small></span>
          </div>
          <div className="preloader-line">
            <motion.span animate={{ scaleX: progress / 100 }} />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

function Navigation() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, [open]);

  return (
    <header className="site-header">
      <a className="wordmark" href="#home" aria-label="Yash Raj, home">YASH RAJ<span>®</span></a>
      <nav className="desktop-nav" aria-label="Main navigation">
        {navigation.map(([label, href]) => (
          <a key={label} href={href}>{label}</a>
        ))}
      </nav>
      <button
        className="menu-toggle"
        type="button"
        aria-label={open ? "Close navigation" : "Open navigation"}
        aria-expanded={open}
        aria-controls="mobile-navigation"
        onClick={() => setOpen(!open)}
      >
        {open ? <X size={21} /> : <Menu size={21} />}
      </button>
      <AnimatePresence>
        {open && (
          <motion.nav
            id="mobile-navigation"
            className="mobile-nav"
            aria-label="Mobile navigation"
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.22 }}
          >
            {navigation.map(([label, href], index) => (
              <a key={label} href={href} onClick={() => setOpen(false)}>
                <span>0{index + 1}</span>
                {label}
                <ArrowDownRight size={17} />
              </a>
            ))}
            <p>BEYOND THE FRAME.</p>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}

function Experience() {
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    const reveals = gsap.utils.toArray<HTMLElement>("[data-reveal]");
    if (reduceMotion) {
      gsap.set(reveals, { opacity: 1, y: 0 });
      return;
    }
    const lenis = new Lenis({ duration: 1.0, smoothWheel: true, anchors: true });
    const handleLightbox = (event: Event) => {
      const detail = (event as CustomEvent<{ open: boolean }>).detail;
      if (detail?.open) lenis.stop();
      else lenis.start();
    };
    window.addEventListener("portfolio:lightbox", handleLightbox);
    let frame = 0;
    const raf = (time: number) => {
      lenis.raf(time);
      frame = requestAnimationFrame(raf);
    };
    frame = requestAnimationFrame(raf);
    const animations = reveals.map((element) =>
      gsap.fromTo(element, { y: 24, opacity: 0 }, { y: 0, opacity: 1, duration: 0.72, ease: "power2.out", paused: true }),
    );
    const observer = new IntersectionObserver(
      (entries) =>
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          animations[reveals.indexOf(entry.target as HTMLElement)]?.play();
          observer.unobserve(entry.target);
        }),
      { threshold: 0.1 },
    );
    reveals.forEach((element) => observer.observe(element));
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("portfolio:lightbox", handleLightbox);
      lenis.destroy();
      observer.disconnect();
      animations.forEach((animation) => animation.kill());
    };
  }, [reduceMotion]);

  return null;
}

function Hero() {
  const reduceMotion = useReducedMotion();
  return (
    <section className="hero" id="home" aria-labelledby="hero-title">
      <div className="hero-atmosphere" aria-hidden="true" />
      <div className="hero-image-wrap">
        <Image
          src={image("hero-red-portrait.webp")}
          alt="Yash Raj in a burgundy shirt seated against a sculptural terracotta-red studio backdrop"
          fill
          preload
          sizes="(max-width: 760px) 100vw, 56vw"
          className="hero-image"
        />
      </div>
      <div className="hero-shade" aria-hidden="true" />
      <div className="hero-meta">
        <span>MODEL <i>/</i> PERFORMER <i>/</i> INDIA</span>
        <span>EDITION 01 — PORTFOLIO</span>
      </div>
      <div className="hero-copy">
        <motion.p
          className="eyebrow hero-eyebrow"
          initial={reduceMotion ? false : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: reduceMotion ? 0 : 0.45, duration: reduceMotion ? 0 : 0.6 }}
        >
          <span className="hero-rule" aria-hidden="true" />
          BEYOND THE FRAME.
        </motion.p>
        <motion.h1
          id="hero-title"
          initial={reduceMotion ? false : { opacity: 0, y: 26 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: reduceMotion ? 0 : 0.56, duration: reduceMotion ? 0 : 0.82, ease: [0.22, 1, 0.36, 1] }}
        >
          YASH<br /><span>RAJ</span>
        </motion.h1>
        <motion.p
          className="hero-subline"
          initial={reduceMotion ? false : { opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: reduceMotion ? 0 : 0.72, duration: reduceMotion ? 0 : 0.65 }}
        >
          Fashion portraits, music films &amp; editorial presence.
        </motion.p>
        <motion.a
          href="#selected-works"
          className="hero-cta"
          initial={reduceMotion ? false : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: reduceMotion ? 0 : 0.84, duration: reduceMotion ? 0 : 0.55 }}
        >
          <span>EXPLORE ARCHIVE</span>
          <ArrowRight size={14} />
        </motion.a>
      </div>
      <div className="hero-foot">
        <span>MODEL / PERFORMER / CREATIVE PERSONALITY</span>
        <a href="#introduction" aria-label="Scroll to introduction">
          <span>SCROLL TO EXPLORE</span>
          <ArrowDown size={14} />
        </a>
        <span>01 — 08</span>
      </div>
      <span className="hero-index" aria-hidden="true">Y.R / 26</span>
    </section>
  );
}

function Intro() {
  return (
    <section className="intro-section section-pad" id="introduction">
      <div className="section-kicker" data-reveal>
        <span>01 / INTRODUCTION</span>
        <span>MODEL · PERFORMER · CREATIVE</span>
      </div>
      <div className="intro-layout" data-reveal>
        <p className="intro-display">
          Presence is a story told in <em>stillness, movement,</em> and the moments between.
        </p>
        <div className="intro-note">
          <span className="silver-rule" />
          <p>A considered portfolio of selected images, moving pictures and creative work.</p>
        </div>
      </div>
    </section>
  );
}

const featuredLandscapeWork = {
  slug: "cinematic-reels",
  number: "01",
  label: "CINEMATIC REEL · 16:9",
  title: "Cinematic reels",
  src: poster("tuuuu-landscape.webp"),
  alt: "Yash Raj outdoors in a suit during a golden-hour cinematic reel",
};

const selectedPortraitWorks = [
  {
    slug: "brand-campaigns",
    number: "02",
    label: "PROMOTIONAL FILM",
    title: "Brand &\npromotion",
    src: poster("video-18.webp"),
    alt: "Yash Raj at a studio microphone beneath a cyan spotlight during a brand film",
  },
  {
    slug: "modelling",
    number: "03",
    label: "MODEL PORTFOLIO",
    title: "Form &\npresence",
    src: `${basePath}/assets/library/images/photo-08.webp`,
    alt: "Yash Raj in a pale blue kurta, arms folded in a softly lit corridor",
  },
];

function SelectedWorks() {
  return (
    <section className="selected-works section-pad" id="selected-works">
      <div className="section-kicker" data-reveal>
        <span>02 / SELECTED WORKS</span>
        <span>A CURATED EDIT</span>
      </div>
      <div className="selected-heading" data-reveal>
        <h2>Selected<br /><em>works.</em></h2>
        <p>A small window into the wider archive.</p>
      </div>
      <div className="selected-grid">
        <a
          className="selected-work selected-work--landscape"
          href={workHref(featuredLandscapeWork.slug)}
          data-reveal
        >
          <span className="selected-work-image">
            <Image
              src={featuredLandscapeWork.src}
              alt={featuredLandscapeWork.alt}
              fill
              sizes="(max-width: 760px) 92vw, 76vw"
            />
          </span>
          <span className="selected-work-index">
            {featuredLandscapeWork.number} <i>/</i> {featuredLandscapeWork.label}
          </span>
          <span className="selected-work-title">{featuredLandscapeWork.title}</span>
          <span className="selected-work-arrow" aria-hidden="true">
            <ArrowDownRight size={20} />
          </span>
        </a>
        <div className="selected-portrait-row">
          {selectedPortraitWorks.map((item) => (
            <a
              className="selected-work selected-work--portrait"
              href={workHref(item.slug)}
              key={item.number}
              data-reveal
            >
              <span className="selected-work-image">
                <Image
                  src={item.src}
                  alt={item.alt}
                  fill
                  sizes="(max-width: 760px) 92vw, 38vw"
                />
              </span>
              <span className="selected-work-index">
                {item.number} <i>/</i> {item.label}
              </span>
              <span className="selected-work-title">
                {item.title.split("\n").map((line) => (
                  <span key={line}>{line}</span>
                ))}
              </span>
              <span className="selected-work-arrow" aria-hidden="true">
                <ArrowDownRight size={20} />
              </span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

function FeaturedFilms() {
  const films = [
    { slug: "sawal", title: "SAWAAL", src: image("sawal-poster.webp"), alt: "SAWAAL music-film poster featuring Yash Raj", tag: "Music film · Emotional" },
    { slug: "nazdikiyan", title: "NAZDIKIYAN", src: image("nazdikiyan-poster.webp"), alt: "NAZDIKIYAN music-film poster featuring Yash Raj", tag: "Music film · Romance" },
  ];
  return (
    <section className="music-section" id="films">
      <div className="section-kicker" data-reveal>
        <span>03 / FEATURED MUSIC FILMS</span>
        <span>SELECTED FILM ARCHIVE</span>
      </div>
      <div className="music-heading" data-reveal>
        <span className="eyebrow">IN MOTION</span>
        <h2>Stories<br /><em>unfold.</em></h2>
        <p>Each film opens into its own archive of moving images and behind-the-scenes moments.</p>
      </div>
      <div className="music-grid">
        {films.map((film, index) => (
          <a className="music-card" href={workHref(film.slug)} key={film.slug} data-reveal aria-label={`Explore ${film.title}`}>
            <span className="music-disc" aria-hidden="true"><span /></span>
            <span className="music-poster">
              <Image src={film.src} alt={film.alt} fill sizes="(max-width: 760px) 92vw, 42vw" />
              <span className="music-play" aria-hidden="true">▶</span>
            </span>
            <span className="music-meta">
              <span className="music-title">{film.title}</span>
              <span className="music-tag">{film.tag}</span>
              <span className="music-eq" aria-hidden="true">{[0,1,2,3,4,5,6].map((b) => <i key={b} style={{ animationDelay: `${b * 0.13 + index * 0.2}s` }} />)}</span>
              <span className="music-open">EXPLORE PROJECT <ArrowRight size={14} /></span>
            </span>
          </a>
        ))}
      </div>
    </section>
  );
}

function Movement() {
  const frames = [
    { src: poster("video-31.webp"), alt: "Yash Raj framed by bougainvillea blossoms during a movement shoot", title: "Still presence", route: "still-presence" },
    { src: poster("video-29.webp"), alt: "Yash Raj outdoors in a white shirt during a walking reel", title: "In motion", route: "in-motion" },
    { src: poster("video-32.webp"), alt: "Yash Raj walking across campus in casual wear", title: "A walk through", route: "a-walk-through" },
  ];
  return (
    <section className="movement-section section-pad" id="movement">
      <div className="section-kicker" data-reveal>
        <span>04 / MODELLING &amp; MOVEMENT</span>
        <span>FORM IN MOTION</span>
      </div>
      <div className="movement-heading" data-reveal>
        <h2>Presence<br />in <em>motion.</em></h2>
        <a className="text-link" href={workHref("movement")}>EXPLORE MOVEMENT <ArrowRight size={15} /></a>
      </div>
      <div className="movement-rail">
        {frames.map((frame, index) => (
          <a className={`movement-frame movement-frame--${index + 1}`} href={workHref(frame.route)} key={frame.title} data-reveal>
            <span className="movement-frame-image">
              <Image src={frame.src} alt={frame.alt} fill sizes="(max-width: 760px) 75vw, 32vw" />
            </span>
            <span className="movement-frame-caption">
              <span>{frame.title}</span>
              <span>0{index + 1}</span>
            </span>
          </a>
        ))}
      </div>
    </section>
  );
}



function OrbitGallery() {
  const frames = [
    { src: image("editorial-portrait.webp"), alt: "Editorial portrait of Yash Raj" },
    { src: image("modelling-red-full.webp"), alt: "Yash Raj modelling against a red background" },
    { src: image("editorial-outdoor.webp"), alt: "Outdoor portrait of Yash Raj" },
    { src: image("editorial-full-length.webp"), alt: "Full-length editorial photograph of Yash Raj" },
    { src: `${basePath}/assets/library/images/model-headshot.webp`, alt: "Model headshot of Yash Raj" },
    { src: `${basePath}/assets/library/images/photo-23.webp`, alt: "Yash Raj modelling photograph" },
  ];
  const [progress, setProgress] = useState(0);
  const [full, setFull] = useState<number | null>(null);
  const state = useRef({ dragging: false, startX: 0, startProgress: 0, velocity: 0, moved: 0, lastX: 0 });
  useEffect(() => {
    let frame = 0;
    const tick = () => {
      if (!state.current.dragging && full === null) {
        state.current.velocity *= 0.96;
        setProgress((v) => v + 0.0022 + state.current.velocity);
      }
      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [full]);
  const n = frames.length;
  const active = ((Math.round(progress) % n) + n) % n;
  return (
    <section className="orbit-section" aria-label="Orbit photo gallery">
      <div
        className="orbit-stage"
        onPointerDown={(e) => { state.current = { dragging: true, startX: e.clientX, startProgress: progress, velocity: 0, moved: 0, lastX: e.clientX }; }}
        onPointerMove={(e) => {
          if (!state.current.dragging) return;
          const dx = e.clientX - state.current.startX;
          state.current.moved = Math.max(state.current.moved, Math.abs(dx));
          state.current.velocity = (state.current.lastX - e.clientX) / 9000;
          state.current.lastX = e.clientX;
          setProgress(state.current.startProgress - dx / 190);
        }}
        onPointerUp={() => { state.current.dragging = false; }}
        onPointerLeave={() => { state.current.dragging = false; }}
      >
        <div className="orbit-glow" aria-hidden="true" />
        {frames.map((frame, i) => {
          let d = i - progress;
          d = ((d % n) + n * 1.5) % n - n / 2;
          const angle = (d * 360) / n;
          const rad = (angle * Math.PI) / 180;
          const depth = Math.cos(rad);
          return (
            <button
              type="button"
              key={frame.src}
              className="orbit-card"
              aria-label={`${frame.alt}. Click for full view`}
              onClick={() => { if (state.current.moved < 8) setFull(i); }}
              style={{
                transform: `translate(${Math.sin(rad) * 330}px, ${depth * -34}px) rotateY(${-Math.sin(rad) * 38}deg) scale(${0.72 + depth * 0.3})`,
                zIndex: Math.round(20 + depth * 10),
                filter: `brightness(${0.55 + depth * 0.45})`,
                opacity: depth < -0.55 ? 0 : 1,
              }}
            >
              <Image src={frame.src} alt={frame.alt} fill sizes="(max-width: 760px) 55vw, 26vw" />
            </button>
          );
        })}
        <span className="orbit-count">{String(active + 1).padStart(2, "0")} / {String(n).padStart(2, "0")}</span>
      </div>
      {full !== null && (
        <div className="full-view" role="dialog" aria-label="Full view photo" onClick={() => setFull(null)}>
          <button type="button" className="full-view-close" aria-label="Close full view">✕</button>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={frames[full].src} alt={frames[full].alt} />
        </div>
      )}
    </section>
  );
}

function VideoRibbon() {
  const clips = [48, 29, 31, 32, 20, 22].map((num) => ({
    src: `${basePath}/assets/library/video/video-${num}.mp4`,
    poster: poster(`video-${num}.webp`),
    label: `Yash Raj reel ${num}`,
  }));
  const [progress, setProgress] = useState(0);
  const [full, setFull] = useState<number | null>(null);
  const state = useRef({ dragging: false, startX: 0, startProgress: 0, velocity: 0, moved: 0, lastX: 0 });
  useEffect(() => {
    let frame = 0;
    const tick = () => {
      if (!state.current.dragging && full === null) {
        state.current.velocity *= 0.96;
        setProgress((v) => v + 0.0016 + state.current.velocity);
      }
      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [full]);
  const n = clips.length;
  return (
    <section className="video-ribbon-section" aria-label="Reels gallery">
      <div className="section-kicker"><span>REELS IN MOTION</span><span>SWIPE · CLICK FOR FULL VIEW</span></div>
      <div
        className="video-ribbon-stage"
        onPointerDown={(e) => { state.current = { dragging: true, startX: e.clientX, startProgress: progress, velocity: 0, moved: 0, lastX: e.clientX }; }}
        onPointerMove={(e) => {
          if (!state.current.dragging) return;
          const dx = e.clientX - state.current.startX;
          state.current.moved = Math.max(state.current.moved, Math.abs(dx));
          state.current.velocity = (state.current.lastX - e.clientX) / 9000;
          state.current.lastX = e.clientX;
          setProgress(state.current.startProgress - dx / 210);
        }}
        onPointerUp={() => { state.current.dragging = false; }}
        onPointerLeave={() => { state.current.dragging = false; }}
      >
        {clips.map((clip, i) => {
          let d = i - progress;
          d = ((d % n) + n * 1.5) % n - n / 2;
          const ad = Math.abs(d);
          return (
            <button
              type="button"
              key={clip.src}
              className="video-ribbon-card"
              aria-label={`${clip.label}. Click for full view`}
              onClick={() => { if (state.current.moved < 8) setFull(i); }}
              style={{
                transform: `translateX(${d * 64}%) translateZ(${-Math.pow(ad, 1.5) * 110}px) rotateY(${d * -16}deg) scale(${1 - ad * 0.08})`,
                zIndex: 20 - Math.round(ad),
                filter: `brightness(${1 - ad * 0.2})`,
                opacity: ad > 2.2 ? 0 : 1,
                pointerEvents: ad > 2.2 ? "none" : "auto",
              }}
            >
              <video src={clip.src} poster={clip.poster} muted loop autoPlay playsInline preload="metadata" />
            </button>
          );
        })}
      </div>
      {full !== null && (
        <div className="full-view" role="dialog" aria-label="Full view video" onClick={() => setFull(null)}>
          <button type="button" className="full-view-close" aria-label="Close full view">✕</button>
          <video src={clips[full].src} poster={clips[full].poster} controls autoPlay playsInline onClick={(e) => e.stopPropagation()} />
        </div>
      )}
    </section>
  );
}

function Editorial() {
  const frames = [
    { src: image("editorial-monochrome.webp"), alt: "Black-and-white portrait of Yash Raj", className: "editorial-stack--back" },
    { src: image("editorial-portrait.webp"), alt: "Editorial portrait of Yash Raj", className: "editorial-stack--middle" },
    { src: image("editorial-outdoor.webp"), alt: "Outdoor portrait of Yash Raj", className: "editorial-stack--front" },
  ];
  return (
    <section className="editorial-section section-pad" id="editorial">
      <div className="section-kicker" data-reveal>
        <span>05 / EDITORIAL PHOTOGRAPHY</span>
        <span>PORTRAIT · FORM · LIGHT</span>
      </div>
      <div className="editorial-layout">
        <div className="editorial-copy" data-reveal>
          <span className="eyebrow">SELECTED FRAMES</span>
          <h2>Seen in<br /><em>stillness.</em></h2>
          <p>A selected edit from portrait, full-body and editorial photographs.</p>
          <a className="text-link" href={workHref("editorial")}>ENTER THE GALLERY <ArrowRight size={15} /></a>
        </div>
        <a href={workHref("editorial")} className="editorial-stack" aria-label="Explore editorial photography">
          {frames.map((frame) => (
            <span className={`editorial-stack-image ${frame.className}`} key={frame.className} data-reveal>
              <Image src={frame.src} alt={frame.alt} fill sizes="(max-width: 760px) 62vw, 31vw" />
            </span>
          ))}
          <span className="editorial-stack-index">YR / EDITION 01</span>
        </a>
      </div>
    </section>
  );
}


function AlbumBook() {
  const pages = [
    { title: "WISH LIST", src: image("editorial-portrait.webp"), alt: "Editorial portrait of Yash Raj" },
    { title: "January", src: image("modelling-red-full.webp"), alt: "Yash Raj modelling against a red background" },
    { title: "February", src: image("editorial-outdoor.webp"), alt: "Outdoor portrait of Yash Raj" },
    { title: "March", src: image("editorial-full-length.webp"), alt: "Full-length editorial photograph of Yash Raj" },
    { title: "April", src: `${basePath}/assets/library/images/model-headshot.webp`, alt: "Model headshot of Yash Raj" },
    { title: "May", src: `${basePath}/assets/library/images/photo-23.webp`, alt: "Yash Raj modelling photograph" },
  ];
  const [idx, setIdx] = useState(0);
  const [flip, setFlip] = useState<{ dir: number; next: number } | null>(null);
  const [full, setFull] = useState<number | null>(null);
  const drag = useRef<{ x: number; moved: number } | null>(null);
  const turn = (dir: number) => {
    if (flip) return;
    const next = idx + dir;
    if (next < 0 || next >= pages.length) return;
    setFlip({ dir, next });
    setTimeout(() => { setIdx(next); setFlip(null); }, 1750);
  };
  useEffect(() => {
    if (full !== null) return;
    const timer = setInterval(() => {
      setIdx((v) => {
        const next = v + 1 >= pages.length ? 0 : v + 1;
        setFlip({ dir: 1, next });
        setTimeout(() => setFlip(null), 1750);
        return next;
      });
    }, 5200);
    return () => clearInterval(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [full]);
  const page = (i: number) => {
    if (i < 0 || i >= pages.length) return <div className="album-page album-page--blank" />;
    return (
      <div className="album-page">
        <span className="album-page-title">{pages[i].title}</span>
        <span className="album-page-sub">YASH RAJ · 2026</span>
        <span className="album-page-photo">
          <Image src={pages[i].src} alt={pages[i].alt} fill sizes="(max-width: 760px) 42vw, 22vw" />
        </span>
        <span className="album-page-note">beyond the frame…</span>
        <span className="album-page-num">{i + 1}</span>
      </div>
    );
  };
  const leftIdx = flip && flip.dir < 0 ? flip.next - 1 : idx - 1;
  const rightIdx = flip && flip.dir > 0 ? flip.next + 1 : idx;
  return (
    <section className="album-section" aria-label="Album book gallery">
      <div className="album-head">
        <span className="album-year">2026 📎</span>
        <span className="album-count">✒ {pages.length} Pages</span>
      </div>
      <div
        className="album-book"
        onPointerDown={(e) => { drag.current = { x: e.clientX, moved: 0 }; }}
        onPointerMove={(e) => { if (drag.current) drag.current.moved = Math.max(drag.current.moved, Math.abs(e.clientX - drag.current.x)); }}
        onPointerUp={(e) => {
          if (!drag.current) return;
          const dx = e.clientX - drag.current.x;
          if (dx < -40) turn(1);
          else if (dx > 40) turn(-1);
          else if (drag.current.moved < 8) setFull(idx);
          drag.current = null;
        }}
      >
        <div className="album-spread" />
        <div className="album-left">{page(leftIdx)}</div>
        <div className="album-right">{page(rightIdx)}</div>
        {flip && (
          <div className={`album-flip ${flip.dir > 0 ? "album-flip--next" : "album-flip--prev"}`}>
            <div className="album-flip-front">{page(flip.dir > 0 ? idx : flip.next)}</div>
            <div className="album-flip-back">{page(flip.dir > 0 ? flip.next : idx)}</div>
          </div>
        )}
      </div>
      <div className="album-controls">
        <button type="button" onClick={() => turn(-1)} aria-label="Previous page">←</button>
        <span>Page {idx + 1} / {pages.length}</span>
        <button type="button" onClick={() => turn(1)} aria-label="Next page">→</button>
      </div>
      <div className="album-dots">
        {pages.map((pg, i) => (
          <button key={pg.title} type="button" aria-label={`Go to page ${i + 1}`} className={i === idx ? "active" : ""} onClick={() => { if (!flip) setIdx(i); }} />
        ))}
      </div>
      {full !== null && (
        <div className="full-view" role="dialog" aria-label="Full view photo" onClick={() => setFull(null)}>
          <button type="button" className="full-view-close" aria-label="Close full view">✕</button>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={pages[full].src} alt={pages[full].alt} />
        </div>
      )}
    </section>
  );
}


function GalleryHub() {
  const tabs = [
    { id: "orbit", label: "Orbit" },
    { id: "reels", label: "Reels" },
    { id: "album", label: "Album" },
    { id: "editorial", label: "Editorial" },
  ] as const;
  const [tab, setTab] = useState<(typeof tabs)[number]["id"]>("orbit");
  return (
    <section className="gallery-hub" id="gallery">
      <div className="section-kicker" data-reveal>
        <span>05 / GALLERY</span>
        <span>ONE PLACE · FOUR VIEWS</span>
      </div>
      <div className="gallery-hub-tabs" role="tablist" aria-label="Gallery views">
        {tabs.map((t) => (
          <button key={t.id} type="button" role="tab" aria-selected={tab === t.id} className={tab === t.id ? "active" : ""} onClick={() => setTab(t.id)}>
            {t.label}
          </button>
        ))}
      </div>
      <div key={tab} className="gallery-hub-panel">
        {tab === "orbit" && <OrbitGallery />}
        {tab === "reels" && <VideoRibbon />}
        {tab === "album" && <AlbumBook />}
        {tab === "editorial" && <Editorial />}
      </div>
    </section>
  );
}

function BehindFrame() {
  return (
    <section className="behind-section section-pad" id="behind-the-frame">
      <div className="section-kicker" data-reveal>
        <span>06 / BEHIND THE FRAME</span>
        <span>PROCESS &amp; PEOPLE</span>
      </div>
      <div className="behind-feature" data-reveal>
        <div className="behind-feature-copy">
          <span className="eyebrow">THE VIEW BEYOND THE TAKE</span>
          <span className="behind-feature-title">Behind<br /><em>the frame.</em></span>
          <p>Project-specific behind-the-scenes footage stays with the work it belongs to.</p>
          <a className="text-link" href={workHref("behind-the-frame")}>EXPLORE PROJECT NOTES <ArrowRight size={15} /></a>
        </div>
        <div className="behind-project-links" aria-label="Projects with behind-the-scenes footage">
          <a className="behind-project-card" href={workHref("sawal")}>
            <span className="behind-project-image">
              <Image src={image("bts-session-poster.webp")} alt="Behind-the-scenes session still from the SAWAAL shoot" fill sizes="(max-width: 760px) 92vw, 42vw" />
            </span>
            <span className="behind-project-meta"><span>01 / SAWAAL</span><span>VIEW FILM &amp; BTS <ArrowRight size={15} /></span></span>
          </a>
          <a className="behind-project-card" href={workHref("nazdikiyan")}>
            <span className="behind-project-image">
              <Image src={image("nazdikiyan-poster.webp")} alt="NAZDIKIYAN music-film poster featuring Yash Raj" fill sizes="(max-width: 760px) 92vw, 42vw" />
            </span>
            <span className="behind-project-meta"><span>02 / NAZDIKIYAN</span><span>VIEW FILM &amp; BTS <ArrowRight size={15} /></span></span>
          </a>
        </div>
      </div>
      <div className="archive-links" data-reveal aria-label="More creative work">
        <a href={workHref("creative-reels")}><span>01 / OTHER CREATIVE REELS</span><ArrowRight size={16} /></a>
        <a href={workHref("campus-events")}><span>02 / CAMPUS &amp; TEAM STORIES</span><ArrowRight size={16} /></a>
      </div>
      <div className="production-ribbon" data-reveal>
        <div className="production-ribbon-label">
          <span>CREATIVE PRODUCTION</span>
          <span>TOOLS / SELECTED</span>
        </div>
        <div className="production-ribbon-list">
          {equipment.map(([label, value]) => (
            <div key={label}>
              <span>{label}</span>
              <p>{value}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function About() {
  return (
    <section className="about section-pad" id="about">
      <div className="section-kicker" data-reveal>
        <span>07 / ABOUT YASH</span>
        <span>CREATIVE PRACTICE</span>
      </div>
      <div className="about-content about-content--phase-two" data-reveal>
        <div className="about-primary">
          <span className="eyebrow">CREATIVITY · CONSISTENCY · DETAIL</span>
          <h2 className="about-title">A creative eye<br />for <em>what connects.</em></h2>
          <p className="about-biography">
            Yash Raj is a creative professional working across digital marketing, content creation, social media management and public relations.
          </p>
        </div>
        <div className="about-side">
          <span className="silver-rule" />
          <p>Height 5&apos;8&quot; · Based in Bareilly, India · Available for modelling, shoots and collaborations.</p>
          <p>His work spans creative storytelling, cinematic video production, shoot coordination, editing supervision, content publishing and brand communication.</p>
          <p>He enjoys developing engaging short-form content, exploring social media trends and creating visual stories that connect with audiences. His approach combines creativity, consistency and attention to detail.</p>
          <a href="#contact" className="text-link">GET IN TOUCH <ArrowRight size={16} /></a>
        </div>
      </div>
      <div className="practice-grid">
        {practice.map(([title, description], index) => (
          <article key={title} data-reveal>
            <span>0{index + 1}</span>
            <h3>{title}</h3>
            <p>{description}</p>
          </article>
        ))}
      </div>
      <div className="practice-highlights" data-reveal>
        <span className="eyebrow">SELECTED CREATIVE HIGHLIGHTS</span>
        <ul>
          {practiceHighlights.map((item, index) => (
            <li key={item}>
              <span>0{index + 1}</span>
              <p>{item}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function Contact() {
  return (
    <section className="contact section-pad" id="contact">
      <div className="section-kicker" data-reveal>
        <span>08 / CONTACT</span>
        <span>BOOKING &amp; CASTING</span>
      </div>
      <div className="contact-main" data-reveal>
        <span className="eyebrow">FOR BOOKINGS &amp; CASTINGS</span>
        <a
          className="contact-title magnetic-link"
          href="mailto:yraj47630@gmail.com?subject=Enquiry%20for%20Yash%20Raj"
          onPointerMove={(event) => {
            if (window.matchMedia("(pointer: coarse), (prefers-reduced-motion: reduce)").matches) return;
            const rect = event.currentTarget.getBoundingClientRect();
            event.currentTarget.style.setProperty("--magnetic-x", `${(event.clientX - rect.left - rect.width / 2) * 0.035}px`);
            event.currentTarget.style.setProperty("--magnetic-y", `${(event.clientY - rect.top - rect.height / 2) * 0.035}px`);
          }}
          onPointerLeave={(event) => {
            event.currentTarget.style.setProperty("--magnetic-x", "0px");
            event.currentTarget.style.setProperty("--magnetic-y", "0px");
          }}
        >
          Let&apos;s<br /><em>begin.</em>
          <ArrowDownRight className="contact-arrow" strokeWidth={1} />
        </a>
        <p>For work, collaborations and enquiries.</p>
        <div className="contact-details" aria-label="Booking contact details">
          <a className="contact-detail" href="mailto:yraj47630@gmail.com?subject=Enquiry%20for%20Yash%20Raj">
            <span>BOOKING EMAIL</span>
            <span>yraj47630@gmail.com</span>
          </a>
          <a className="contact-detail" href="tel:+919068833741">
            <span>PHONE</span>
            <span>+91 90688 33741</span>
          </a>
          <a className="contact-detail contact-whatsapp" href="https://wa.me/919068833741" target="_blank" rel="noreferrer">
            <span>WHATSAPP</span>
            <span>START A CONVERSATION <ArrowRight size={14} /></span>
          </a>
          <a className="contact-detail" href="https://www.instagram.com/yashraj_3009" target="_blank" rel="noreferrer">
            <span>INSTAGRAM</span>
            <span>@yashraj_3009 <ArrowRight size={14} /></span>
          </a>
        </div>
      </div>
      <footer className="footer">
        <a className="wordmark" href="#home">YASH RAJ<span>®</span></a>
        <span>BEYOND THE FRAME · INDIA</span>
        <a href="#home" className="back-top">BACK TO TOP ↑</a>
        <span>© 2026</span>
      </footer>
    </section>
  );
}

export default function Home() {
  return (
    <main>
      <Preloader />
      <Experience />
      <Navigation />
      <Hero />
      <Intro />
      <SelectedWorks />
      <FeaturedFilms />
      <Movement />
      <GalleryHub />
      <BehindFrame />
      <About />
      <Contact />
    </main>
  );
}
