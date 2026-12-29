"use client";

import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowDownRight, ArrowLeft, ArrowRight, ArrowUpRight, Play, X } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";

const basePath = process.env.NODE_ENV === "development" ? "" : "/yash-raj-model-portfolio";
const assetPath = (path: string) => `${basePath}${path}`;

function filmLabel(video: GalleryVideo, index: number) {
  if (video.duration > 100) return "FULL MUSIC VIDEO";
  if (video.source.toLowerCase().includes("bts")) return `BEHIND THE SCENES / ${String(index + 1).padStart(2, "0")}`;
  if (video.categories.includes("creative-reels")) return `CREATIVE REEL / ${String(index + 1).padStart(2, "0")}`;
  if (video.categories.includes("campus-events")) return `CAMPUS / TEAM / ${String(index + 1).padStart(2, "0")}`;
  if (video.categories.includes("movement")) return `MOVEMENT REEL / ${String(index + 1).padStart(2, "0")}`;
  if (video.source.includes("MusicShorts") || video.source.includes("song-shorts")) return `SHORT-FORM FILM / ${String(index + 1).padStart(2, "0")}`;
  if (video.source.includes("Cinematic-Reels")) return `CINEMATIC REEL / ${String(index + 1).padStart(2, "0")}`;
  if (video.source.includes("Brand-Promotions")) return `PROMOTIONAL FILM / ${String(index + 1).padStart(2, "0")}`;
  if (video.source.includes("Modeling-Videos")) return `MODELLING FILM / ${String(index + 1).padStart(2, "0")}`;
  if (video.source.includes("Walking-Reels")) return `MOVEMENT REEL / ${String(index + 1).padStart(2, "0")}`;
  return `SELECTED STUDY / ${String(index + 1).padStart(2, "0")}`;
}

export type GalleryImage = {
  src: string;
  source: string;
  alt: string;
  categories: string[];
  width: number;
  height: number;
};

export type GalleryVideo = {
  src: string;
  poster: string;
  source: string;
  title: string;
  categories: string[];
  duration: number;
  width: number;
  height: number;
  aspectRatio: number;
};

export type PortfolioProject = {
  slug: string;
  title: string;
  category: string;
  description: string;
  cover: string;
  heroVideo?: { src: string; poster: string };
  images: GalleryImage[];
  videos: GalleryVideo[];
};

const PORTRAIT_COVER_SLUGS = new Set([
  "sawal",
  "nazdikiyan",
  "brand-campaigns",
  "modelling",
  "movement",
  "editorial",
  "behind-the-frame",
  "creative-reels",
  "campus-events",
]);

function Reveal({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  const reduceMotion = useReducedMotion();
  return (
    <motion.div
      className={className}
      initial={reduceMotion ? false : { opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.08 }}
      transition={{ duration: reduceMotion ? 0 : 0.65, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}

function VideoFrame({ video, index }: { video: GalleryVideo; index: number }) {
  const [playing, setPlaying] = useState(false);
  const portrait = video.height > video.width;
  const title = filmLabel(video, index);
  return (
    <Reveal className={`gallery-video-card ${portrait ? "gallery-video-card--portrait" : "gallery-video-card--landscape"}`}>
      <div className="gallery-video-frame" style={{ aspectRatio: `${video.width} / ${video.height}` }}>
        {playing ? (
          <video
            src={assetPath(video.src)}
            poster={assetPath(video.poster)}
            controls
            autoPlay
            playsInline
            preload="none"
            aria-label={title}
          />
        ) : (
          <button
            type="button"
            className="gallery-video-trigger"
            onClick={() => setPlaying(true)}
            aria-label={`Play ${title}`}
          >
            <Image
              src={assetPath(video.poster)}
              alt=""
              fill
              sizes={portrait ? "(max-width: 760px) 46vw, 22vw" : "(max-width: 760px) 92vw, 46vw"}
              className="gallery-video-poster"
            />
            <span className="gallery-video-play" aria-hidden="true">
              <Play size={16} fill="currentColor" strokeWidth={1.5} />
            </span>
            <span className="gallery-video-caption">
              <span>{title}</span>
              <span>{Math.round(video.duration)} SEC</span>
            </span>
          </button>
        )}
      </div>
    </Reveal>
  );
}

function PhotographGallery({ images, title }: { images: GalleryImage[]; title: string }) {
  const [active, setActive] = useState<number | null>(null);
  const triggerRef = useRef<HTMLButtonElement | null>(null);
  const closeRef = useRef<HTMLButtonElement | null>(null);
  const touchX = useRef<number | null>(null);
  const reduceMotion = useReducedMotion();
  const close = useCallback(() => setActive(null), []);
  const isOpen = active !== null;

  useEffect(() => {
    if (!isOpen) return;
    const oldOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.dispatchEvent(new CustomEvent("portfolio:lightbox", { detail: { open: true } }));
    closeRef.current?.focus();
    const keydown = (event: KeyboardEvent) => {
      if (event.key === "Escape") close();
      if (event.key === "ArrowRight") setActive((current) => (current === null ? current : (current + 1) % images.length));
      if (event.key === "ArrowLeft") setActive((current) => (current === null ? current : (current - 1 + images.length) % images.length));
      if (event.key === "Tab") {
        const buttons = document.querySelectorAll<HTMLButtonElement>(".project-lightbox button");
        const first = buttons[0];
        const last = buttons[buttons.length - 1];
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last?.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first?.focus();
        }
      }
    };
    window.addEventListener("keydown", keydown);
    return () => {
      document.body.style.overflow = oldOverflow;
      window.dispatchEvent(new CustomEvent("portfolio:lightbox", { detail: { open: false } }));
      window.removeEventListener("keydown", keydown);
      triggerRef.current?.focus();
    };
  }, [close, images.length, isOpen]);

  return (
    <>
      <div className="gallery-photo-grid">
        {images.map((item, index) => (
          <Reveal className={`gallery-photo-card gallery-photo-card--${(index % 5) + 1}`} key={item.source}>
            <button
              type="button"
              ref={active === null && index === 0 ? triggerRef : undefined}
              onClick={(event) => {
                triggerRef.current = event.currentTarget;
                setActive(index);
              }}
              aria-label={`Open ${title} image ${index + 1}`}
            >
              <span className="gallery-photo-frame" style={{ aspectRatio: `${item.width} / ${item.height}` }}>
                <Image
                  src={assetPath(item.src)}
                  alt={`Yash Raj, ${title.toLowerCase()} photograph ${index + 1}`}
                  fill
                  sizes="(max-width: 760px) 88vw, (max-width: 1024px) 44vw, 30vw"
                />
              </span>
              <span className="gallery-photo-caption">
                <span>{title} / {String(index + 1).padStart(2, "0")}</span>
                <ArrowDownRight size={15} aria-hidden="true" />
              </span>
            </button>
          </Reveal>
        ))}
      </div>
      <AnimatePresence>
        {active !== null && (
          <motion.div
            className="lightbox-backdrop project-lightbox"
            role="presentation"
            onMouseDown={(event) => {
              if (event.target === event.currentTarget) close();
            }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: reduceMotion ? 0 : 0.2 }}
          >
            <div className="lightbox-dialog" role="dialog" aria-modal="true" aria-label={`${title} photograph viewer`}>
              <div className="lightbox-header">
                <span>YASH RAJ <i>/</i> {title}</span>
                <span>{String(active + 1).padStart(2, "0")} <i>/</i> {String(images.length).padStart(2, "0")}</span>
                <button className="lightbox-close" type="button" aria-label="Close image viewer" ref={closeRef} onClick={close}>
                  <X size={20} />
                </button>
              </div>
              <button
                className="lightbox-nav lightbox-prev"
                type="button"
                aria-label="Previous photograph"
                onClick={() => setActive((active - 1 + images.length) % images.length)}
              >
                <ArrowLeft size={19} />
              </button>
              <motion.figure
                className="lightbox-figure"
                key={images[active].src}
                onTouchStart={(event) => {
                  touchX.current = event.changedTouches[0]?.clientX ?? null;
                }}
                onTouchEnd={(event) => {
                  if (touchX.current === null) return;
                  const delta = (event.changedTouches[0]?.clientX ?? touchX.current) - touchX.current;
                  if (Math.abs(delta) > 45) setActive((active + (delta < 0 ? 1 : -1) + images.length) % images.length);
                  touchX.current = null;
                }}
                initial={reduceMotion ? false : { opacity: 0, scale: 0.99 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: reduceMotion ? 0 : 0.2 }}
              >
                <div className="lightbox-image-wrap">
                  <Image src={assetPath(images[active].src)} alt={images[active].alt} fill sizes="100vw" quality={85} />
                </div>
                <figcaption>
                  <span>{title} / {String(active + 1).padStart(2, "0")}</span>
                  <span>ARROW KEYS OR SWIPE</span>
                </figcaption>
              </motion.figure>
              <button
                className="lightbox-nav lightbox-next"
                type="button"
                aria-label="Next photograph"
                onClick={() => setActive((active + 1) % images.length)}
              >
                <ArrowRight size={19} />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

function Digitals({ images }: { images: GalleryImage[] }) {
  const sourceImage = (name: string) => images.find((item) => item.source.endsWith(name));
  const digitals = [
    { label: "Front headshot", item: sourceImage("IMG_2369.HEIC"), src: "/assets/library/images/model-headshot.webp", pos: "center 20%" },
    { label: "Side profile", item: sourceImage("IMG_2302.HEIC"), pos: "center 22%" },
    { label: "Full-length front", item: sourceImage("IMG_2368.HEIC"), pos: "center 38%" },
    { label: "Full-length side", item: sourceImage("IMG_2372.HEIC"), pos: "center 38%" },
    { label: "Natural expression", item: sourceImage("IMG_8613.PNG"), pos: "center 24%" },
  ];
  const measurements = [
    ["Height", "5'8\" (5 feet 8 inches)"],
    ["Weight", "65 kg"],
    ["Chest", "To be updated"],
    ["Waist", "To be updated"],
    ["Hips", "To be updated"],
    ["Shoe size", "To be updated"],
    ["Hair colour", "To be updated"],
    ["Eye colour", "To be updated"],
    ["Location", "India"],
  ];
  return (
    <section className="project-digitals" aria-labelledby="digitals-title">
      <div className="project-subheading">
        <div>
          <span className="eyebrow">FOR CASTING &amp; AGENCIES</span>
          <h2 id="digitals-title">Model<br /><em>digitals.</em></h2>
        </div>
        <p>Selected natural references. Measurements not supplied are marked for update.</p>
      </div>
      <div className="digitals-grid">
        {digitals.map(({ label, item, src, pos }, index) => (
          <figure className={`digital-card digital-card--${index + 1}`} key={label}>
            <div className={`digital-photo ${item ? "" : "digital-photo--pending"}`}>
              {item ? (
                <Image
                  src={assetPath(src ?? item.src)}
                  alt={label === "Natural expression" ? "Yash Raj in a natural portrait" : `${label} reference of Yash Raj`}
                  fill
                  sizes="(max-width: 760px) 88vw, 30vw"
                  style={{ objectPosition: pos }}
                />
              ) : (
                <span>IMAGE TO BE UPDATED</span>
              )}
            </div>
            <figcaption>
              <span>{label}</span>
              <span>0{index + 1}</span>
            </figcaption>
          </figure>
        ))}
      </div>
      <div className="measurements">
        <div className="measurements-heading">
          <span>MODEL INFORMATION</span>
          <span>VERIFIED &amp; TO BE CONFIRMED</span>
        </div>
        <dl>
          {measurements.map(([label, value]) => (
            <div className="measurement" key={label}>
              <dt>{label}</dt>
              <dd>{value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

function AlbumBook() {
  const pages = [
    { title: "WISH LIST", srcs: [assetPath("/assets/library/images/photo-05.webp"), assetPath("/assets/library/images/photo-06.webp"), assetPath("/assets/library/images/photo-07.webp")] },
    { title: "January", srcs: [assetPath("/assets/library/images/photo-08.webp"), assetPath("/assets/library/images/photo-25.webp"), assetPath("/assets/library/images/photo-26.webp")] },
    { title: "February", srcs: [assetPath("/assets/library/images/photo-30.webp"), assetPath("/assets/library/images/photo-31.webp"), assetPath("/assets/library/images/photo-32.webp")] },
    { title: "March", srcs: [assetPath("/assets/library/images/photo-33.webp"), assetPath("/assets/library/images/photo-35.webp"), assetPath("/assets/library/images/photo-36.webp")] },
    { title: "April", srcs: [assetPath("/assets/library/images/photo-38.webp"), assetPath("/assets/library/images/photo-39.webp"), assetPath("/assets/library/images/photo-41.webp")] },
    { title: "May", srcs: [assetPath("/assets/library/images/photo-42.webp"), assetPath("/assets/library/images/photo-43.webp"), assetPath("/assets/library/images/photo-45.webp")] },
  ];
  const [idx, setIdx] = useState(0);
  const [flip, setFlip] = useState<{ dir: number; next: number } | null>(null);
  const [full, setFull] = useState<number | null>(null);
  useEffect(() => { pages.forEach((pg) => pg.srcs.forEach((src) => { const im = new window.Image(); im.src = src; })); // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  const drag = useRef<{ x: number; moved: number } | null>(null);
  const turn = (dir: number) => {
    if (flip) return;
    const next = idx + dir;
    if (next < 0 || next >= pages.length) return;
    setFlip({ dir, next });
    setTimeout(() => { setIdx(next); setFlip(null); }, 1750);
  };
  const page = (i: number) => {
    if (i < 0) return (
      <div className="album-page album-cover">
        <span className="album-cover-kicker">EDITION 01</span>
        <span className="album-cover-name">YASH<br />RAJ</span>
        <span className="album-cover-line" />
        <span className="album-cover-sub">Beyond the Frame</span>
        <span className="album-cover-foot">MODEL · PERFORMER · INDIA</span>
      </div>
    );
    if (i >= pages.length) return <div className="album-page album-page--blank" />;
    return (
      <div className="album-page">
        <span className="album-page-title">{pages[i].title}</span>
        <span className="album-page-sub">YASH RAJ · 2026</span>
        <span className="album-page-photo album-page-photo--main">
          <Image src={pages[i].srcs[0]} alt="Yash Raj album photograph" fill sizes="(max-width: 760px) 80vw, 30vw" />
        </span>
        <span className="album-page-row">
          <span className="album-page-photo"><Image src={pages[i].srcs[1]} alt="Yash Raj album photograph" fill sizes="(max-width: 760px) 40vw, 15vw" /></span>
          <span className="album-page-photo"><Image src={pages[i].srcs[2]} alt="Yash Raj album photograph" fill sizes="(max-width: 760px) 40vw, 15vw" /></span>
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
        <span className="album-hint">← Swipe or tap the arrows to flip the pages →</span>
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
          <img src={pages[full].srcs[0]} alt="Yash Raj album photograph" />
        </div>
      )}
    </section>
  );
}

export default function ProjectExperience({ project }: { project: PortfolioProject }) {
  const reduceMotion = useReducedMotion();
  const isFilm = project.slug === "sawal" || project.slug === "nazdikiyan";
  const isBehindTheScenesIndex = project.slug === "behind-the-frame";
  const isPortraitCover = PORTRAIT_COVER_SLUGS.has(project.slug) && !project.heroVideo;
  const cover = project.cover || project.videos[0]?.poster || "";
  const heroVideo = project.heroVideo;

  return (
    <main className={`project-page project-page--${project.slug}`}>
      <header className="project-header">
        <a className="wordmark" href={`${basePath}/`} aria-label="Yash Raj, home">YASH RAJ<span>®</span></a>
        <a className="project-back-link" href={`${basePath}/#selected-works`}><ArrowLeft size={14} /> SELECTED WORKS</a>
        <a className="project-book-link" href={`${basePath}/#contact`}>BOOKING &amp; CASTING <ArrowDownRight size={15} /></a>
      </header>

      <section
        className={`project-hero ${heroVideo ? "project-hero--landscape-video" : isPortraitCover ? "project-hero--portrait-cover" : ""}`}
        aria-labelledby="project-title"
      >
        <div className={`project-hero-media${heroVideo ? " project-hero-media--video" : ""}`}>
          {heroVideo ? (
            <video
              src={assetPath(heroVideo.src)}
              poster={assetPath(heroVideo.poster)}
              autoPlay={!reduceMotion}
              muted
              loop={!reduceMotion}
              playsInline
              preload={reduceMotion ? "none" : "auto"}
              aria-hidden="true"
            />
          ) : (
            <Image
              src={assetPath(cover)}
              alt={`${project.title} selected cover image`}
              fill
              preload
              sizes={isPortraitCover ? "(max-width: 760px) 92vw, 44vw" : "100vw"}
              className="project-hero-cover-img"
            />
          )}
        </div>
        <div className="project-hero-shade" aria-hidden="true" />
        <div className="project-hero-meta">
          <span>{project.category}</span>
          <span>YASH RAJ / SELECTED ARCHIVE</span>
        </div>
        <motion.div
          className="project-hero-title"
          initial={reduceMotion ? false : { opacity: 0, y: 22 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: reduceMotion ? 0 : 0.72, ease: [0.22, 1, 0.36, 1] }}
        >
          <span className="eyebrow">PROJECT / {project.slug.replaceAll("-", " ").toUpperCase()}</span>
          <h1 id="project-title">{project.title}</h1>
          <p>{project.description}</p>
        </motion.div>
        <a className="project-scroll" href="#project-gallery">
          <span>SCROLL TO EXPLORE</span>
          <ArrowRight size={14} />
        </a>
      </section>

      {project.slug === "editorial" && <AlbumBook />}

      <section className="project-gallery section-pad" id="project-gallery">
        <div className="section-kicker">
          <span>01 / PROJECT ARCHIVE</span>
          <span>{isFilm ? "MOVING IMAGE & RELATED FRAMES" : "SELECTED MATERIAL"}</span>
        </div>
        {isBehindTheScenesIndex ? (
          <div className="bts-project-index">
            <div className="project-subheading">
              <div>
                <span className="eyebrow">IN THEIR ORIGINAL CONTEXT</span>
                <h2>Project<br /><em>stories.</em></h2>
              </div>
              <p>Behind-the-scenes footage remains inside the music-film archive it belongs to.</p>
            </div>
            <div className="bts-project-grid">
              {[
                ["sawal", "SAWAAL", "/assets/images/sawal-poster.webp"],
                ["nazdikiyan", "NAZDIKIYAN", "/assets/images/nazdikiyan-poster.webp"],
              ].map(([slug, title, src]) => (
                <a className="bts-project-link" href={`${basePath}/work/${slug}/`} key={slug}>
                  <span className="bts-project-image">
                    <Image src={assetPath(src)} alt={`${title} music-film poster`} fill sizes="(max-width: 760px) 90vw, 42vw" />
                  </span>
                  <span className="bts-project-caption">
                    <span>{title} / FILM &amp; BTS</span>
                    <ArrowUpRight size={18} aria-hidden="true" />
                  </span>
                </a>
              ))}
            </div>
          </div>
        ) : (
          <>
            {project.videos.length > 0 && (
              <div className="project-video-section">
                <div className="project-subheading">
                  <div>
                    <span className="eyebrow">PLAY ON REQUEST</span>
                    <h2>Moving<br /><em>image.</em></h2>
                  </div>
                  <p>Each film is loaded only after selecting play. Original frame proportions are preserved.</p>
                </div>
                <div className="project-video-grid">
                  {project.videos.map((video, index) => (
                    <VideoFrame key={video.source} video={video} index={index} />
                  ))}
                </div>
              </div>
            )}
            {project.images.length > 0 && (
              <div className="project-photo-section">
                <div className="project-subheading">
                  <div>
                    <span className="eyebrow">SELECTED STILLS</span>
                    <h2>Still<br /><em>frames.</em></h2>
                  </div>
                  <p>Open a photograph for the full frame. Use the arrow keys or swipe to move through the gallery.</p>
                </div>
                <PhotographGallery images={project.images} title={project.title} />
              </div>
            )}
          </>
        )}
        {project.slug === "modelling" && <Digitals images={project.images} />}
        <div className="project-return">
          <a className="text-link" href={`${basePath}/#selected-works`}>
            <ArrowLeft size={15} /> RETURN TO SELECTED WORKS
          </a>
          <a className="text-link" href={`${basePath}/#contact`}>
            BOOKING &amp; CASTING <ArrowRight size={15} />
          </a>
        </div>
      </section>

      <footer className="project-footer">
        <a className="wordmark" href={`${basePath}/`}>YASH RAJ<span>®</span></a>
        <span>BEYOND THE FRAME · INDIA</span>
        <a href={`${basePath}/#contact`}>ENQUIRIES <ArrowDownRight size={14} /></a>
      </footer>
    </main>
  );
}
