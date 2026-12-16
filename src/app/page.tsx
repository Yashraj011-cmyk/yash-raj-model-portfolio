"use client";

import Image from "next/image";
import { ArrowDown, ArrowDownRight, ArrowRight, Menu, X } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useEffect, useState } from "react";
import Lenis from "lenis";
import { gsap } from "gsap";

const photographs = [
  {
    src: "/images/model/IMG_8629.JPG.jpeg",
    alt: "Yash Raj seated against a terracotta studio backdrop",
    name: "Still, in colour",
    number: "01",
    className: "portfolio-image--one",
  },
  {
    src: "/images/model/IMG_8633.JPG.jpeg",
    alt: "Yash Raj in a thoughtful portrait",
    name: "A quiet study",
    number: "02",
    className: "portfolio-image--two",
  },
  {
    src: "/images/model/IMG_8637.JPG.jpeg",
    alt: "Yash Raj in a full length studio portrait",
    name: "Form & space",
    number: "03",
    className: "portfolio-image--three",
  },
];

const navigation = [
  ["HOME", "#home"],
  ["PORTFOLIO", "#portfolio"],
  ["ABOUT", "#about"],
  ["DIGITALS", "#digitals"],
  ["CONTACT", "#contact"],
] as const;

const experienceAreas = [
  ["01", "Digital & social", "Digital marketing, social media management and content creation shaped around platform, audience and brand."],
  ["02", "Creative production", "Shoot coordination and creative production, from planning through to the moment a story is captured."],
  ["03", "Post-production", "Video editing supervision, content checks and publishing with attention to detail."],
  ["04", "Communication", "Public relations, event-based communication and brand collaborations."],
  ["05", "Campus media", "University digital media activities, promotional campaigns, event coverage and creative team coordination."],
  ["06", "Social storytelling", "Instagram content creation, trend research and relatable short-form concepts for social audiences."],
] as const;

const experienceHighlights = [
  "Short-form Instagram content with high audience reach",
  "Campus media, promotional campaigns and event coverage",
  "Creative workflows from shoot planning to publishing",
  "Relatable concepts for social media audiences",
] as const;

const measurements = [
  ["Height", "To be updated"],
  ["Chest", "To be updated"],
  ["Waist", "To be updated"],
  ["Hips", "To be updated"],
  ["Shoe size", "To be updated"],
  ["Hair colour", "To be updated"],
  ["Eye colour", "To be updated"],
  ["Location", "India"],
] as const;

const digitals = [
  { label: "Front headshot", src: "/images/model/IMG_8629.JPG.jpeg", alt: "Yash Raj in a front-facing studio portrait", imageClass: "digital-headshot" },
  { label: "Side profile", src: null, alt: "Side profile photograph to be updated", imageClass: "" },
  { label: "Full-length front", src: "/images/model/IMG_8637.JPG.jpeg", alt: "Yash Raj in a full-length studio portrait", imageClass: "digital-full" },
  { label: "Full-length side", src: null, alt: "Full-length side photograph to be updated", imageClass: "" },
  { label: "Natural expression", src: "/images/model/IMG_8613.PNG", alt: "Yash Raj in a natural portrait", imageClass: "digital-natural" },
] as const;

const equipment = [
  ["Cameras", "Sony A7 IV · Sony A7 III"],
  ["Lenses", "85mm · 50mm · 35mm · 20mm"],
  ["Lighting", "Godox 500R LC · Simpax 500R LC · Simpax 250W · Snoot"],
  ["Other", "Digital microphone · DJI Ronin RS4 Gimbal"],
] as const;

function Preloader() {
  const [progress, setProgress] = useState(0);
  const [visible, setVisible] = useState(true);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    const start = performance.now();
    const duration = reduceMotion ? 160 : 780;
    let frame = 0;
    let timeout: ReturnType<typeof setTimeout>;
    const tick = (now: number) => {
      const next = Math.min(100, Math.round(((now - start) / duration) * 100));
      setProgress(next);
      if (next < 100) frame = requestAnimationFrame(tick);
      else timeout = setTimeout(() => setVisible(false), reduceMotion ? 0 : 220);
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
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, y: "-3%" }}
          transition={{ duration: 0.55, ease: [0.76, 0, 0.24, 1] }}
          aria-label="Loading Yash Raj portfolio"
          aria-live="polite"
        >
          <div className="preloader-brand">YASH RAJ<span>®</span></div>
          <div className="preloader-bottom">
            <span>THE ART OF PRESENCE.</span>
            <span className="preloader-number">{progress}<small>%</small></span>
          </div>
          <div className="preloader-line"><motion.span animate={{ scaleX: progress / 100 }} /></div>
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
        {navigation.map(([label, href]) => <a key={label} href={href}>{label}</a>)}
      </nav>
      <button className="menu-toggle" type="button" aria-label={open ? "Close navigation" : "Open navigation"} aria-expanded={open} aria-controls="mobile-navigation" onClick={() => setOpen(!open)}>
        {open ? <X size={21} strokeWidth={1.4} /> : <Menu size={21} strokeWidth={1.4} />}
      </button>
      <AnimatePresence>
        {open && (
          <motion.nav id="mobile-navigation" className="mobile-nav" aria-label="Mobile navigation" initial={{ opacity: 0, y: -12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -12 }} transition={{ duration: 0.2 }}>
            {navigation.map(([label, href], index) => <a key={label} href={href} onClick={() => setOpen(false)}><span>0{index + 1}</span>{label}<ArrowDownRight size={17} /></a>)}
            <p>THE ART OF PRESENCE.</p>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}

function Experience() {
  const reduceMotion = useReducedMotion();
  useEffect(() => {
    const reveal = gsap.utils.toArray<HTMLElement>("[data-reveal]");
    if (reduceMotion) {
      gsap.set(reveal, { opacity: 1, y: 0 });
      return;
    }
    const lenis = new Lenis({ duration: 1.05, smoothWheel: true, anchors: true });
    let frame = 0;
    const raf = (time: number) => { lenis.raf(time); frame = requestAnimationFrame(raf); };
    frame = requestAnimationFrame(raf);
    const animations = reveal.map((element) => gsap.fromTo(element, { y: 28, opacity: 0 }, {
      y: 0, opacity: 1, duration: 0.85, ease: "power2.out",
      paused: true,
    }));
    // IntersectionObserver keeps the reveals lightweight and works without a GSAP plugin.
    const observer = new IntersectionObserver((entries) => entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const index = reveal.indexOf(entry.target as HTMLElement);
        animations[index]?.play();
        observer.unobserve(entry.target);
      }
    }), { threshold: 0.15 });
    reveal.forEach((element) => observer.observe(element));
    return () => { cancelAnimationFrame(frame); lenis.destroy(); observer.disconnect(); animations.forEach((animation) => animation.kill()); };
  }, [reduceMotion]);
  return null;
}

function Hero() {
  const reduceMotion = useReducedMotion();
  return (
    <section className="hero" id="home" aria-labelledby="hero-title">
      <div className="hero-image-wrap">
        <Image src="/images/model/IMG_8629.JPG.jpeg" alt="Yash Raj in a considered studio portrait" fill priority sizes="(max-width: 700px) 100vw, 68vw" className="hero-image" />
      </div>
      <div className="hero-shade" />
      <div className="hero-meta"><span>MODEL <i>/</i> INDIA</span><span>YASH RAJ — THE MODEL</span></div>
      <div className="hero-copy">
        <motion.p className="eyebrow hero-eyebrow" initial={reduceMotion ? false : { opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: reduceMotion ? 0 : 0.9 }}>THE ART OF PRESENCE.</motion.p>
        <motion.h1 id="hero-title" initial={reduceMotion ? false : { opacity: 0, y: 25 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: reduceMotion ? 0 : 1, duration: reduceMotion ? 0 : 0.85, ease: [0.22, 1, 0.36, 1] }}>YASH<br /><span>RAJ</span></motion.h1>
      </div>
      <div className="hero-foot"><span>AN EXERCISE IN PRESENCE</span><a href="#about" aria-label="Scroll to introduction"><span>SCROLL TO EXPLORE</span><ArrowDown size={15} strokeWidth={1.3} /></a><span>01 — 04</span></div>
      <span className="hero-index" aria-hidden="true">Y.R / 26</span>
    </section>
  );
}

function About() {
  return (
    <section className="about section-pad" id="about">
      <div className="section-kicker" data-reveal><span>01 / ABOUT YASH</span><span>CREATIVE PRACTICE</span></div>
      <div className="about-content about-content--phase-two" data-reveal>
        <div className="about-primary"><h2 className="about-title">A creative eye<br />for <em>what connects.</em></h2><p className="about-biography">Yash Raj is a creative professional working across digital marketing, content creation, social media management and public relations.</p></div>
        <div className="about-side"><span className="silver-rule" /><p>From cinematic video production and shoot coordination to content publishing and brand communication, his work brings ideas into focus.</p><p>He enjoys short-form storytelling, exploring social trends and creating visual stories that connect with audiences. His approach is grounded in creativity, consistency and attention to detail.</p><a href="#experience" className="text-link">EXPLORE THE PRACTICE <ArrowRight size={16} /></a></div>
      </div>
    </section>
  );
}

function CreativeExperience() {
  return (
    <section className="experience section-pad" id="experience">
      <div className="section-kicker" data-reveal><span>02 / CREATIVE EXPERIENCE</span><span>SELECTED PRACTICE</span></div>
      <div className="experience-intro" data-reveal><h2>Ideas into<br /><em>experience.</em></h2><p>Creative work across social platforms, production and communication.</p></div>
      <div className="experience-list">
        {experienceAreas.map(([number, title, detail]) => <article className="experience-row" key={number} data-reveal><span className="experience-number">{number}</span><h3>{title}</h3><p>{detail}</p><ArrowDownRight size={18} strokeWidth={1.2} aria-hidden="true" /></article>)}
      </div>
      <div className="highlights" data-reveal><div className="highlights-heading"><span>SELECTED HIGHLIGHTS</span><span>—</span></div><ul>{experienceHighlights.map((highlight, index) => <li key={highlight}><span>0{index + 1}</span><p>{highlight}</p></li>)}</ul></div>
    </section>
  );
}

function Portfolio() {
  return (
    <section className="portfolio section-pad" id="portfolio">
      <div className="section-kicker" data-reveal><span>02 / SELECTED IMAGES</span><span>STUDIO PORTRAITS</span></div>
      <div className="portfolio-heading" data-reveal><h2>In the<br /><em>frame.</em></h2><p>A first look at the portfolio.<br />More to come.</p></div>
      <div className="portfolio-grid">
        {photographs.map((photo) => (
          <figure className={`portfolio-card ${photo.className}`} key={photo.number} data-reveal>
            <div className="portfolio-image-wrap"><Image src={photo.src} alt={photo.alt} fill sizes="(max-width: 700px) 88vw, (max-width: 1000px) 43vw, 32vw" className="portfolio-image" /></div>
            <figcaption><span>{photo.number} / {photo.name}</span><span>Y.R</span></figcaption>
          </figure>
        ))}
      </div>
      <p className="digital-note" data-reveal><span>03 / DIGITALS</span><span>Portraits shown in their original studio setting.</span></p>
    </section>
  );
}

function ModelDigitals() {
  return (
    <section className="digitals-section section-pad" id="digitals">
      <div className="section-kicker" data-reveal><span>03 / MODEL DIGITALS</span><span>FOR CASTING & AGENCIES</span></div>
      <div className="digitals-heading" data-reveal><div><span className="eyebrow">YASH RAJ / INDIA</span><h2>In natural<br /><em>light.</em></h2></div><p>Simple, unretouched views for casting reference. Additional digitals and measurements will be added as they become available.</p></div>
      <div className="digitals-grid">
        {digitals.map((item, index) => <figure className={`digital-card digital-card--${index + 1}`} key={item.label} data-reveal><div className={`digital-photo ${item.src ? "" : "digital-photo--pending"}`}>
          {item.src ? <Image src={item.src} alt={item.alt} fill sizes="(max-width: 700px) 88vw, (max-width: 1000px) 43vw, 30vw" className={item.imageClass} /> : <span>IMAGE TO BE UPDATED</span>}
        </div><figcaption><span>{item.label}</span><span>0{index + 1}</span></figcaption></figure>)}
      </div>
      <div className="measurements" data-reveal><div className="measurements-heading"><span>MODEL INFORMATION</span><span>DETAILS TO BE CONFIRMED</span></div><dl>{measurements.map(([label, value]) => <div className="measurement" key={label}><dt>{label}</dt><dd>{value}</dd></div>)}</dl></div>
    </section>
  );
}

function CreativeProduction() {
  return (
    <section className="production section-pad" aria-labelledby="production-title">
      <div className="section-kicker" data-reveal><span>04 / BEHIND THE FRAME</span><span>CREATIVE PRODUCTION</span></div>
      <div className="production-layout" data-reveal><div><span className="eyebrow">A SECONDARY PRACTICE</span><h2 id="production-title">Tools for<br /><em>the story.</em></h2></div><div className="equipment-list">{equipment.map(([label, value]) => <div className="equipment-row" key={label}><span>{label}</span><p>{value}</p></div>)}</div></div>
    </section>
  );
}

function Contact() {
  return (
    <section className="contact section-pad" id="contact">
      <div className="section-kicker" data-reveal><span>05 / CONTACT</span><span>BOOKING & CASTING</span></div>
      <div className="contact-main" data-reveal><span className="eyebrow">FOR BOOKINGS & CASTINGS</span><a className="contact-title" href="mailto:?subject=Enquiry%20for%20Yash%20Raj">Let&apos;s<br /><em>begin.</em><ArrowDownRight className="contact-arrow" strokeWidth={1} /></a><p>For work, collaborations and enquiries.</p></div>
      <footer className="footer"><a className="wordmark" href="#home">YASH RAJ<span>®</span></a><span>THE MODEL · INDIA</span><a href="#home" className="back-top">BACK TO TOP ↑</a><span>© 2026</span></footer>
    </section>
  );
}

export default function Home() {
  const reduceMotion = useReducedMotion();
  return (
    <main>
      <Preloader />
      <Experience />
      <Navigation />
      <Hero />
      <About />
      <CreativeExperience />
      <Portfolio />
      <ModelDigitals />
      <CreativeProduction />
      <Contact />
      {reduceMotion && <style jsx global>{`html { scroll-behavior: auto !important; }`}</style>}
    </main>
  );
}
