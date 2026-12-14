"use client";

import { Fragment, useEffect, useLayoutEffect, useMemo, useRef, useState, useSyncExternalStore } from "react";
import Image from "next/image";
import { AnimatePresence, LayoutGroup, motion, useMotionTemplate, useScroll, useTransform } from "motion/react";
import Lenis from "lenis";
import type { Project } from "./projects-data";
import ScrollWordReveal from "./components/scroll-word-reveal";
import { usePrefersReducedMotion } from "./hooks/use-prefers-reduced-motion";

function subscribeTheme(onChange: () => void) {
  window.addEventListener("storage", onChange);
  window.addEventListener("portfolio-theme-change", onChange);
  return () => {
    window.removeEventListener("storage", onChange);
    window.removeEventListener("portfolio-theme-change", onChange);
  };
}

function getThemeSnapshot(): "light" | "dark" {
  return localStorage.getItem("portfolio-theme") === "light" ? "light" : "dark";
}

function getServerThemeSnapshot(): "light" | "dark" {
  return "dark";
}

function SocialIcon({ name }: { name: "github" | "linkedin" | "instagram" | "mail" }) {
  if (name === "github") {
    return (
      <svg className="social-icon" viewBox="0 0 16 16" aria-hidden="true" focusable="false">
        <path
          fill="currentColor"
          d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82a7.65 7.65 0 0 1 4 0c1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.01 8.01 0 0 0 16 8c0-4.42-3.58-8-8-8Z"
        />
      </svg>
    );
  }

  if (name === "linkedin") {
    return (
      <svg className="social-icon" viewBox="0 0 24 24" fill="none" aria-hidden="true" focusable="false">
        <path d="M5 9v10M5 5.5v.01M10 19v-6a3 3 0 0 1 6 0v6M10 10v9M3 3h18v18H3z" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    );
  }

  if (name === "instagram") {
    return (
      <svg className="social-icon" viewBox="0 0 24 24" fill="none" aria-hidden="true" focusable="false">
        <rect x="3" y="3" width="18" height="18" rx="5" stroke="currentColor" strokeWidth="1.8" />
        <circle cx="12" cy="12" r="4" stroke="currentColor" strokeWidth="1.8" />
        <circle cx="17.5" cy="6.8" r="1" fill="currentColor" />
      </svg>
    );
  }

  return (
    <svg className="social-icon" viewBox="0 0 24 24" fill="none" aria-hidden="true" focusable="false">
      <rect x="3" y="5" width="18" height="14" rx="2" stroke="currentColor" strokeWidth="1.8" />
      <path d="m4 7 8 6 8-6" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function ProjectVisual({ type }: { type: Project["visual"] }) {
  return (
    <div className={`visual-art art-${type}`} aria-hidden="true">
      {type === "curve" && (
        <svg viewBox="0 0 280 140">
          <rect x="20" y="16" width="240" height="108" rx="8" />
          <path pathLength={1} d="M55 95 C 95 25, 185 25, 225 95" />
          <path className="accent-line" d="M55 95 L95 25 M225 95 L185 25" />
          <circle cx="95" cy="25" r="4" />
          <circle cx="185" cy="25" r="4" />
        </svg>
      )}
      {type === "kit" && (
        <div className="kit-art">
          <i />
          <i />
          <i />
          <i />
          <i />
        </div>
      )}
      {type === "chart" && (
        <svg viewBox="0 0 280 140">
          <rect x="24" y="18" width="232" height="104" rx="8" />
          <path pathLength={1} className="chart-line" d="M40 96 L78 82 L112 88 L148 48 L184 62 L218 34 L240 42" />
          <path className="chart-fill" d="M40 96 L78 82 L112 88 L148 48 L184 62 L218 34 L240 42 L240 108 L40 108 Z" />
        </svg>
      )}
      {type === "terminal" && (
        <div className="terminal-art">
          <div>● ● ●</div>
          <p>$ kinetix audit --strict</p>
          <p>✓ 142 tokens verified (18ms)</p>
          <p>✓ WCAG contrast ratio: PASS</p>
        </div>
      )}
      {type === "nodes" && (
        <div className="node-art">
          <i>INPUT</i>
          <b />
          <i>OUTPUT</i>
        </div>
      )}
      {type === "type" && (
        <div className="type-art">
          <strong>Aa Bb</strong>
          <small>clamp(2rem, 4vw, 3.5rem)</small>
          <span>Modular Ratio · 1.250 Major Third</span>
        </div>
      )}
    </div>
  );
}

function SplitText({ text, delay, prefersReducedMotion }: { text: string; delay: number; prefersReducedMotion: boolean | null }) {
  let characterIndex = 0;

  return (
    <span className="split-text" aria-hidden="true">
      {text.split(" ").map((word, wordIndex) => (
        <Fragment key={wordIndex}>
          {wordIndex > 0 && " "}
          <span className="split-word">
            {Array.from(word).map((character) => {
              const index = characterIndex++;

              return (
                <motion.span
                  className="split-char"
                  key={index}
                  initial={prefersReducedMotion ? false : { opacity: 0, y: 30, rotateX: -55 }}
                  animate={{ opacity: 1, y: 0, rotateX: 0 }}
                  transition={{
                    duration: prefersReducedMotion ? 0 : 0.6,
                    delay: prefersReducedMotion ? 0 : delay + index * 0.018,
                    ease: [0.16, 1, 0.3, 1] as const,
                  }}
                >
                  {character}
                </motion.span>
              );
            })}
          </span>
        </Fragment>
      ))}
    </span>
  );
}

function IntroReveal({ children, className, prefersReducedMotion }: { children: React.ReactNode; className: string; prefersReducedMotion: boolean | null }) {
  const ref = useRef<HTMLDivElement>(null);
  const [hasMounted, setHasMounted] = useState(false);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const blur = useTransform(scrollYProgress, [0, 1], [0, 8]);
  const filter = useMotionTemplate`blur(${blur}px)`;

  useLayoutEffect(() => {
    const frame = window.requestAnimationFrame(() => setHasMounted(true));
    return () => window.cancelAnimationFrame(frame);
  }, []);

  return (
    <motion.div
      ref={ref}
      className={className}
      initial={prefersReducedMotion ? false : { opacity: 0, clipPath: "inset(0 0 100% 0)" }}
      animate={prefersReducedMotion || hasMounted ? { opacity: 1, clipPath: "inset(0 0 0% 0)" } : undefined}
      transition={{
        duration: prefersReducedMotion ? 0 : 1,
        ease: [0.16, 1, 0.3, 1],
      }}
      style={prefersReducedMotion ? undefined : { filter }}
    >
      {children}
    </motion.div>
  );
}

type HomeClientProps = {
  projects: Project[];
  principlesSection: React.ReactNode;
};

export default function HomeClient({ projects, principlesSection }: HomeClientProps) {
  const theme = useSyncExternalStore(subscribeTheme, getThemeSnapshot, getServerThemeSnapshot);
  const prefersReducedMotion = usePrefersReducedMotion();
  const [filter, setFilter] = useState("all");
  const [selected, setSelected] = useState<Project | null>(null);
  const modalRef = useRef<HTMLElement>(null);
  const modalCloseRef = useRef<HTMLButtonElement>(null);
  const returnFocusRef = useRef<HTMLElement | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [toast, setToast] = useState("");
  const [introVisible, setIntroVisible] = useState(true);
  const [accent, setAccent] = useState("#a34562");
  const [radius, setRadius] = useState(12);
  const [density, setDensity] = useState<"compact" | "balanced" | "spacious">("balanced");
  const [benchmark, setBenchmark] = useState(false);
  const showNavbarAvatar = !introVisible || prefersReducedMotion;
  const padding = density === "compact" ? 16 : density === "spacious" ? 32 : 24;
  const filteredProjects = useMemo(() => (filter === "all" ? projects : projects.filter((p) => p.category === filter)), [filter, projects]);
  const tokenText = `:root {\\n  --accent-primary: ${accent};\\n  --radius-card: ${radius}px;\\n  --space-padding: ${padding}px;\\n}`;
  const loopTransition = (duration: number, delay = 0, ease: "linear" | "easeInOut" = "linear") => ({
    duration: prefersReducedMotion ? 0 : duration,
    delay: prefersReducedMotion ? 0 : delay,
    ease,
    repeat: prefersReducedMotion ? 0 : Infinity,
  });
  const revealProps = (delay = 0) => ({
    initial: prefersReducedMotion ? false : { opacity: 0, y: 15 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, amount: 0.1 },
    transition: prefersReducedMotion ? { duration: 0 } : { duration: 0.75, delay, ease: [0.16, 1, 0.3, 1] as const },
  });
  const introProps = (delay = 0) => ({
    initial: prefersReducedMotion ? false : { opacity: 0, y: 12, filter: "blur(8px)" },
    animate: { opacity: 1, y: 0, filter: "blur(0px)" },
    transition: prefersReducedMotion ? { duration: 0 } : { duration: 0.8, delay, ease: [0.16, 1, 0.3, 1] as const },
  });

  useEffect(() => {
    document.documentElement.dataset.theme = getThemeSnapshot();
  }, []);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
  }, [theme]);
  useEffect(() => {
    window.scrollTo(0, 0);
    if (prefersReducedMotion) return;

    const timer = window.setTimeout(() => setIntroVisible(false), 1400);
    return () => window.clearTimeout(timer);
  }, [prefersReducedMotion]);
  useEffect(() => {
    if (!toast) return;
    const timer = window.setTimeout(() => setToast(""), 2600);
    return () => window.clearTimeout(timer);
  }, [toast]);
  useEffect(() => {
    if (prefersReducedMotion || introVisible) return;

    const lenis = new Lenis({
      anchors: true,
      autoRaf: true,
      lerp: 0.075,
      respectReducedMotion: true,
      wheelMultiplier: 0.85,
    });

    return () => lenis.destroy();
  }, [introVisible, prefersReducedMotion]);

  async function copyText(value: string, message: string) {
    try {
      await navigator.clipboard.writeText(value);
      setToast(message);
    } catch {
      setToast("Clipboard tidak tersedia di browser ini");
    }
  }

  function toggleTheme() {
    const next = theme === "dark" ? "light" : "dark";
    localStorage.setItem("portfolio-theme", next);
    window.dispatchEvent(new Event("portfolio-theme-change"));
    setToast(next === "dark" ? "Dark mode aktif" : "Light mode aktif");
  }

  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") {
        setSelected(null);
        setMobileOpen(false);
      }

      if (e.key !== "Tab" || !selected || !modalRef.current) return;

      const focusable = Array.from(
        modalRef.current.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), input:not([disabled]), [tabindex]:not([tabindex="-1"])',
        ),
      ).filter((element) => !element.hasAttribute("hidden"));

      if (focusable.length === 0) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];

      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [selected]);

  useEffect(() => {
    if (selected) {
      const previousOverflow = document.body.style.overflow;
      document.body.style.overflow = "hidden";
      window.requestAnimationFrame(() => modalCloseRef.current?.focus());

      return () => {
        document.body.style.overflow = previousOverflow;
        returnFocusRef.current?.focus();
      };
    }
  }, [selected]);

  function openProject(project: Project, trigger: HTMLElement) {
    returnFocusRef.current = trigger;
    setSelected(project);
  }

  function closeProject() {
    setSelected(null);
  }

  return (
    <LayoutGroup id="portfolio-profile">
      <main id="main-content" className="site-shell">
      <div className="scroll-progress" aria-hidden="true" />
      <header className="header">
        <div className="container nav-wrap">
          <a className="brand" href="#" aria-label="Kembali ke atas">
            {showNavbarAvatar ? (
              <motion.span
                className="brand-avatar"
                layoutId="profile-avatar"
                transition={{ layout: { duration: 0.85, ease: [0.22, 1, 0.36, 1] } }}
              >
                <Image src="/images/profil.webp" alt="" width={108} height={108} loading="eager" property="image" />
              </motion.span>
            ) : (
              <span className="brand-avatar" aria-hidden="true" />
            )}
            <span>
              <b>Muhaimin </b>
              <small>UI/UX Designer and Web Developer</small>
            </span>
          </a>
          <nav className="desktop-nav" aria-label="Navigasi utama">
            <a href="#works">Projects</a>
            <a href="#principles">Principles</a>
            <a href="#studio">Studio</a>
            <a href="#contact">Contact</a>
          </nav>
          <div className="nav-actions">
            <button
              className="icon-button"
              onClick={toggleTheme}
              aria-label={theme === "dark" ? "Aktifkan light mode" : "Aktifkan dark mode"}
              aria-pressed={theme === "dark"}
              title={theme === "dark" ? "Light mode" : "Dark mode"}
            >
              {theme === "dark" ? "☼" : "☾"}
            </button>
            <a className="button button-dark button-small" href="/cv.pdf" download>
              Download CV <span>↓</span>
            </a>
            <button
              className="icon-button mobile-toggle"
              onClick={() => setMobileOpen((v) => !v)}
              aria-label={mobileOpen ? "Tutup menu" : "Buka menu"}
              aria-expanded={mobileOpen}
              aria-controls="mobile-navigation"
            >
              {mobileOpen ? "×" : "☰"}
            </button>
          </div>
        </div>
        {mobileOpen && (
          <nav id="mobile-navigation" className="mobile-nav" aria-label="Navigasi utama mobile">
            <a onClick={() => setMobileOpen(false)} href="#works">
              Projects
            </a>
            <a onClick={() => setMobileOpen(false)} href="#principles">
              Principles
            </a>
            <a onClick={() => setMobileOpen(false)} href="#studio">
              Studio
            </a>
            <a onClick={() => setMobileOpen(false)} href="#contact">
              Contact
            </a>
          </nav>
        )}
      </header>

      <nav className="section-rail" aria-label="Navigasi bagian">
        <a href="#works">
          <span>01</span> Projects
        </a>
        <a href="#principles">
          <span>02</span> Principles
        </a>
        <a href="#studio">
          <span>03</span> Studio
        </a>
        <a href="#contact">
          <span>04</span> Contact
        </a>
      </nav>

      <section className="hero section-border">
        <div className="hero-orbit" aria-hidden="true">
          <motion.div className="orbit-extra-ring" initial={false} animate={{ rotate: prefersReducedMotion ? 0 : 360 }} transition={loopTransition(24)} />
          <div className="orbit-track" />
          <div className="orbit-center">
            <motion.div className="orbit-halo" initial={false} animate={prefersReducedMotion ? { opacity: 0.7, scale: 1 } : { opacity: [0.5, 1, 0.5], scale: [0.94, 1.08, 0.94] }} transition={loopTransition(3.6, 0, "easeInOut")} />
          </div>
          <motion.span
            className="orbit-spark orbit-spark-one"
            initial={false}
            animate={prefersReducedMotion ? { opacity: 1, scale: 1 } : { opacity: [0.45, 1, 0.45], scale: [0.75, 1.3, 0.75] }}
            transition={loopTransition(2.8, 0, "easeInOut")}
          />
          <motion.span
            className="orbit-spark orbit-spark-two"
            initial={false}
            animate={prefersReducedMotion ? { opacity: 1, scale: 1 } : { opacity: [0.45, 1, 0.45], scale: [0.75, 1.3, 0.75] }}
            transition={loopTransition(2.8, 1.4, "easeInOut")}
          />
          <motion.span
            className="orbit-spark orbit-spark-three"
            initial={false}
            animate={prefersReducedMotion ? { opacity: 1, scale: 1 } : { opacity: [0.45, 1, 0.45], scale: [0.75, 1.3, 0.75] }}
            transition={loopTransition(2.8, 0.7, "easeInOut")}
          />
          <motion.span
            className="orbit-spark orbit-spark-four"
            initial={false}
            animate={prefersReducedMotion ? { opacity: 1, scale: 1 } : { opacity: [0.45, 1, 0.45], scale: [0.75, 1.3, 0.75] }}
            transition={loopTransition(2.8, 2, "easeInOut")}
          />
        </div>
        <motion.div
          className="orbit-cards-layer"
          role="group"
          aria-label="Social media"
          initial={prefersReducedMotion ? false : { opacity: 0, filter: "blur(8px)" }}
          animate={{ opacity: 1, filter: "blur(0px)" }}
          transition={prefersReducedMotion ? { duration: 0 } : { duration: 0.9, delay: 0.5, ease: [0.16, 1, 0.3, 1] }}
        >
          <div className="orbit-cards-track">
            <motion.a className="orbit-card orbit-profile" href="#contact" aria-label="Buka bagian kontak" whileHover={prefersReducedMotion ? undefined : { y: -8, scale: 1.08 }} whileTap={prefersReducedMotion ? undefined : { scale: 0.96 }}>
              <Image src="/images/profil.webp" alt="" width={100} height={100} />
            </motion.a>
            <motion.a
              className="orbit-card orbit-card-vector"
              href="https://github.com/mhmnardh"
              target="_blank"
              rel="noreferrer"
              aria-label="Buka profil GitHub"
              whileHover={prefersReducedMotion ? undefined : { y: -8, scale: 1.08 }}
              whileTap={prefersReducedMotion ? undefined : { scale: 0.96 }}
            >
              <span>
                <SocialIcon name="github" />
              </span>
              <small>Github</small>
            </motion.a>
            <motion.a
              className="orbit-card orbit-card-systems"
              href="https://instagram.com/mhmnardh"
              target="_blank"
              rel="noreferrer"
              aria-label="Buka profil Instagram"
              whileHover={prefersReducedMotion ? undefined : { y: -8, scale: 1.08 }}
              whileTap={prefersReducedMotion ? undefined : { scale: 0.96 }}
            >
              <span>
                <SocialIcon name="instagram" />
              </span>
              <small>Instagram</small>
            </motion.a>
            <motion.a
              className="orbit-card orbit-card-motion"
              href="https://linkedin.com/in/mhmnardh"
              target="_blank"
              rel="noreferrer"
              aria-label="Buka profil LinkedIn"
              whileHover={prefersReducedMotion ? undefined : { y: -8, scale: 1.08 }}
              whileTap={prefersReducedMotion ? undefined : { scale: 0.96 }}
            >
              <span>
                <SocialIcon name="linkedin" />
              </span>
              <small>LinkedIn</small>
            </motion.a>
            <motion.a
              className="orbit-card orbit-card-email"
              href="mailto:hasanmuqaffi@gmail.com"
              aria-label="Kirim email ke Muhaimin Ardhi"
              whileHover={prefersReducedMotion ? undefined : { y: -8, scale: 1.08 }}
              whileTap={prefersReducedMotion ? undefined : { scale: 0.96 }}
            >
              <span>
                <SocialIcon name="mail" />
              </span>
              <small>Email</small>
            </motion.a>
          </div>
        </motion.div>
        <IntroReveal className="container hero-inner" prefersReducedMotion={prefersReducedMotion}>
          <motion.div className="status-pill motion-reveal" {...introProps(0.08)}>
            <span className="pulse-dot" /> OPEN FOR COLLABORATION · RELEASE 2026
          </motion.div>
          <motion.p className="eyebrow motion-reveal" {...introProps(0.2)}>
            DEVELOPER / CREATIVE ENGINEER
          </motion.p>
          <h1 className="hero-title" aria-label="Crafting digital products">
            <span className="hero-line">
              <span>
                <SplitText text="Crafting digital" delay={0.04} prefersReducedMotion={prefersReducedMotion} />
              </span>
            </span>
            <span className="hero-line">
              <span>
                <em>
                  <SplitText text="products." delay={0.28} prefersReducedMotion={prefersReducedMotion} />
                </em>
              </span>
            </span>
          </h1>
          <motion.p className="hero-copy motion-reveal" {...introProps(0.55)}>
            Saya merancang dan membangun produk digital yang memadukan desain matang, engineering, dan teknologi modern.
          </motion.p>
          <motion.div className="hero-actions motion-reveal" {...introProps(0.7)}>
            <a className="button button-dark" href="#works">
              Explore Projects <span>↘</span>
            </a>
            <a className="button button-outline" href="https://github.com/mhmnardh" target="_blank" rel="noreferrer">
              <SocialIcon name="github" />
              GitHub Profile ↗
            </a>
          </motion.div>
          <motion.div className="hero-meta motion-reveal" {...introProps(0.85)}>
            <span>DESIGN · ENGINEERING · OPEN SOURCE</span>
            <span>INDONESIA · UTC+7</span>
          </motion.div>
        </IntroReveal>
      </section>

      <section id="works" className="section section-border">
        <div className="container">
          <motion.div className="section-heading motion-reveal" {...revealProps()}>
            <div>
              <p className="eyebrow">01 / SELECTED WORKS</p>
              <h2>
                <ScrollWordReveal text="The Lineup" />
                <span className="heading-accent">.</span>
              </h2>
              <p>
                <ScrollWordReveal text="Katalog produk digital, aplikasi web berkinerja tinggi, dan eksperimen pengembangan." />
              </p>
            </div>
            <div className="filters" aria-label="Filter project">
              {["all", "Web Apps", "Design Systems", "Open Source"].map((item) => (
                <button
                  key={item}
                  onClick={() => setFilter(item)}
                  className={filter === item ? "active" : ""}
                  aria-pressed={filter === item}
                >
                  {item === "all" ? "All" : item}
                </button>
              ))}
            </div>
          </motion.div>
          <div className="projects-grid">
            {filteredProjects.map((project, index) => (
              <motion.button
                className="project-card motion-reveal"
                key={project.id}
                onClick={(event) => openProject(project, event.currentTarget)}
                aria-label={`Lihat detail project ${project.title}`}
                onPointerMove={(event) => {
                  const bounds = event.currentTarget.getBoundingClientRect();
                  const x = ((event.clientX - bounds.left) / bounds.width) * 100;
                  const y = ((event.clientY - bounds.top) / bounds.height) * 100;
                  event.currentTarget.style.setProperty("--pointer-x", `${x}%`);
                  event.currentTarget.style.setProperty("--pointer-y", `${y}%`);
                }}
                onPointerLeave={(event) => {
                  event.currentTarget.style.setProperty("--pointer-x", "50%");
                  event.currentTarget.style.setProperty("--pointer-y", "50%");
                }}
                onViewportEnter={(entry) => entry?.target.classList.add("visible")}
                whileHover={prefersReducedMotion ? undefined : { y: -7, scale: 1.015 }}
                whileTap={prefersReducedMotion ? undefined : { scale: 0.99 }}
                {...revealProps((index % 3) * 0.08)}
              >
                <div className="project-top">
                  <span>
                    <b>{project.id}</b>
                    <i>/</i>
                    {project.category}
                  </span>
                  <label className={`status status-${project.statusTone}`}>{project.status}</label>
                </div>
                <ProjectVisual type={project.visual} />
                <div className="project-content">
                  <div className="project-title">
                    <h3>{project.title}</h3>
                    <span>↗</span>
                  </div>
                  <p>{project.shortDesc}</p>
                </div>
                <div className="tags">
                  {project.tags.map((tag) => (
                    <span key={tag}>{tag}</span>
                  ))}
                </div>
              </motion.button>
            ))}
          </div>
        </div>
      </section>

      {principlesSection}

      <section id="studio" className="section section-border">
        <div className="container">
          <motion.div className="section-heading motion-reveal" {...revealProps()}>
            <div>
              <p className="eyebrow">03 / CRAFT STUDIO · LAB</p>
              <h2>
                <ScrollWordReveal text="Interactive Design" />
                <br />
                <ScrollWordReveal text="Token Inspector" />
                <span className="heading-accent">.</span>
              </h2>
              <p>
                <ScrollWordReveal text="Eksperimen langsung dengan parameter sistem desain—ubah radius, aksen warna, dan densitas untuk melihat pembaruan token CSS secara real-time." />
              </p>
            </div>
            <span className="lab-label">LIVE SANDBOX · v1.4</span>
          </motion.div>
          <motion.div className="workbench motion-reveal" {...revealProps()}>
            <div className="workbench-top">
              <span>
                <i /> <i /> <i /> <small>craft-studio.tokens.json</small>
              </span>
              <button className="copy-button" onClick={() => copyText(tokenText, "CSS Tokens berhasil disalin")}>
                ▢ Copy CSS Tokens
              </button>
            </div>
            <div className="workbench-body">
              <div className="controls">
                <div className="control-group">
                  <label>01. BURGUNDY ACCENTS</label>
                  <div className="swatches">
                    {[
                      ["#6f243f", "Burgundy"],
                      ["#54182d", "Oxblood"],
                      ["#85324d", "Mulberry"],
                      ["#a34562", "Rosewood"],
                      ["#bd5c79", "Garnet"],
                      ["#3a1524", "Port"],
                    ].map(([color, name]) => (
                      <button key={color} aria-label={name} title={name} onClick={() => setAccent(color)} className={accent === color ? "selected" : ""} style={{ background: color }} />
                    ))}
                  </div>
                </div>
                <div className="control-group">
                  <div className="range-label">
                    <label htmlFor="radius">02. CORNER RADIUS</label>
                    <b>{radius}px</b>
                  </div>
                  <input id="radius" type="range" min="0" max="24" step="2" value={radius} onChange={(e) => setRadius(Number(e.target.value))} />
                </div>
                <div className="control-group">
                  <label>03. COMPONENT DENSITY</label>
                  <div className="density-options">
                    {(["compact", "balanced", "spacious"] as const).map((v) => (
                      <button
                        key={v}
                        className={density === v ? "active" : ""}
                        onClick={() => setDensity(v)}
                        aria-pressed={density === v}
                      >
                        {v}
                      </button>
                    ))}
                  </div>
                </div>
                <div className="code-output">
                  <label>LIVE CSS VARIABLES</label>
                  <pre>{tokenText}</pre>
                </div>
              </div>
              <div className="preview-area">
                <div className="preview-card" style={{ borderRadius: radius, padding }}>
                  <div className="preview-top">
                    <span style={{ background: accent, borderRadius: Math.max(4, Math.floor(radius / 2)) }}>MODULE · READY</span>
                    <small>60.0 FPS</small>
                  </div>
                  <h3>Vector Node Engine</h3>
                  <p>Pratinjau komponen interaktif yang merespons perubahan token radius, warna aksen, dan densitas secara langsung.</p>
                  <div className="preview-bottom">
                    <span>● WASM Pipeline Active</span>
                    <button
                      style={{ background: accent, borderRadius: Math.max(4, Math.floor(radius * 0.66)) }}
                      onClick={() => {
                        setBenchmark(true);
                        setToast("Benchmark selesai: 144 FPS · 0.4ms frame time");
                      }}
                    >
                      {benchmark ? "Run Again" : "Run Benchmark"}
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      <footer id="contact" className="section">
        <div className="container">
          <motion.div className="contact-card motion-reveal" {...revealProps()}>
            <div className="contact-main">
              <p className="eyebrow">04 / CONTACT & COLLABORATION</p>
              <h2>
                <ScrollWordReveal text="Build something" />
                <br />
                <ScrollWordReveal text="remarkable together" />
                <span className="heading-accent">.</span>
              </h2>
              <p>
                <ScrollWordReveal text="Tertarik mendiskusikan produk digital baru, pengembangan aplikasi web, atau kolaborasi? Hubungi saya melalui email atau kanal sosial." />
              </p>
            </div>
            <div className="contact-side">
              <div className="email-box">
                <a className="email-link" href="mailto:hasanmuqaffi@gmail.com">
                  <SocialIcon name="mail" />
                  hasanmuqaffi@gmail.com <span aria-hidden="true">↗</span>
                </a>
                <button onClick={() => copyText("hasanmuqaffi@gmail.com", "Email berhasil disalin")}>Copy</button>
              </div>
              <small>Rata-rata waktu respons: &lt; 24 jam</small>
            </div>
            <div className="footer-bottom">
              <div>
                <a href="https://github.com/mhmnardh" target="_blank" rel="noreferrer">
                  <SocialIcon name="github" />
                  GitHub <span aria-hidden="true">↗</span>
                </a>
                <a href="https://linkedin.com/in/mhmnardh" target="_blank" rel="noreferrer">
                  <SocialIcon name="linkedin" />
                  LinkedIn <span aria-hidden="true">↗</span>
                </a>
                <a href="https://instagram.com/mhmnardh" target="_blank" rel="noreferrer">
                  <SocialIcon name="instagram" />
                  Instagram <span aria-hidden="true">↗</span>
                </a>
              </div>
              <p>© 2026 Muhaimin Ardhi · Crafted with precision.</p>
            </div>
          </motion.div>
        </div>
      </footer>

      <AnimatePresence>
        {selected && (
          <motion.div
            className="modal-backdrop"
            data-lenis-prevent
            role="presentation"
            initial={prefersReducedMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: prefersReducedMotion ? 0 : 0.2 }}
            onMouseDown={(e) => {
              if (e.target === e.currentTarget) setSelected(null);
            }}
          >
            <motion.section
              ref={modalRef}
              className="project-modal"
              role="dialog"
              aria-modal="true"
              aria-labelledby="modal-title"
              initial={prefersReducedMotion ? false : { opacity: 0, y: 16, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 8, scale: 0.98 }}
              transition={{ duration: prefersReducedMotion ? 0 : 0.24, ease: [0.16, 1, 0.3, 1] }}
            >
              <div className="modal-top">
                <span>
                  {selected.id} / {selected.category}
                </span>
                <button ref={modalCloseRef} onClick={closeProject} aria-label="Tutup detail">
                  ×
                </button>
              </div>
              <ProjectVisual type={selected.visual} />
              <div className="modal-content">
                <div className="modal-title-row">
                  <h2 id="modal-title">{selected.title}</h2>
                  <label className={`status status-${selected.statusTone}`}>{selected.status}</label>
                </div>
                <p>{selected.fullDesc}</p>
                <div className="highlights">
                  <small>KEY ENGINEERING HIGHLIGHTS</small>
                  <ul>
                    {selected.highlights.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
                <div className="tags">
                  {selected.tags.map((tag) => (
                    <span key={tag}>{tag}</span>
                  ))}
                </div>
                <div className="modal-actions">
                  <a href="https://github.com/mhmnardh" target="_blank" rel="noreferrer" className="button button-outline">
                    Source Code ↗
                  </a>
                  <button className="button button-dark" onClick={() => setToast("Tambahkan URL demo project pada data project.")}>
                    Launch Demo ↗
                  </button>
                </div>
              </div>
            </motion.section>
          </motion.div>
        )}
      </AnimatePresence>
      {toast && (
        <div className="toast" role="status">
          <span /> {toast}
        </div>
      )}
      <AnimatePresence>
        {introVisible && !prefersReducedMotion && (
          <motion.div
            className="profile-intro"
            initial={{ opacity: 1 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.85, ease: "easeInOut" }}
            aria-hidden="true"
          >
            <motion.div
              className="profile-intro-ring"
              initial={{ opacity: 0, scale: 0.1 }}
              animate={{ opacity: [0, 0.2, 0.65, 0.2, 0], scale: [0.1, 0.85, 1.05, 0.85, 0.1], rotate: 360 }}
              transition={{ duration: 2.4, repeat: Infinity, ease: "easeInOut", times: [0, 0.28, 0.5, 0.75, 1] }}
            />
            <motion.div
              className="profile-intro-avatar"
              layoutId="profile-avatar"
              initial={{ opacity: 1, scale: 0.7, filter: "blur(8px)" }}
              animate={{ opacity: 1, scale: [0.7, 1.05, 1], filter: "blur(0px)" }}
              transition={{
                duration: 1.1,
                ease: [0.22, 1, 0.36, 1],
                layout: { duration: 0.85, ease: [0.22, 1, 0.36, 1] },
              }}
            >
              <Image src="/images/profil.webp" alt="" width={108} height={108} loading="eager" />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
      </main>
    </LayoutGroup>
  );
}
