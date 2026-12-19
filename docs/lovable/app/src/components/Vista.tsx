import { useEffect, useRef, useState } from "react";
import type { CSSProperties, MouseEvent, PointerEvent, ReactNode } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { experience } from "@/lib/portfolio";
import paintingAsset from "@/assets/vista-river-cottage.webp.asset.json";
import { balconyLeaves } from "./balcony-leaves";
import { Football, SketchFilter } from "./Doodles";
import { ProjectLink } from "./ProjectLink";

type Card = (typeof experience)[number]["cards"][number];
const cards: readonly Card[] = experience.flatMap((group) => group.cards);

// Kept out of the footer directory for now.
const HIDDEN_FROM_FOOTER = new Set([
  "Job Desk (Built with AI)",
  "Pattern Desk (Built with AI)",
  "Job App Assistant (Built with AI)",
]);
const footerCases = cards.filter((card) => !HIDDEN_FROM_FOOTER.has(card.name));

const TITLE = "a little about me";

// Coordinates are in the painting's own pixels (1536 x 2752).
const birds = [
  { from: [1420, 880], to: [420, 1210], size: 1.5, time: 44, delay: -6 },
  { from: [1470, 800], to: [520, 1130], size: 1.2, time: 50, delay: -24 },
  { from: [1380, 960], to: [360, 1260], size: 1.35, time: 47, delay: -37 },
  { from: [1500, 720], to: [640, 1060], size: 1.05, time: 56, delay: -15 },
] as const;

const currents = [
  [120, 2080], [520, 2110], [900, 2090], [300, 2220], [760, 2260], [1180, 2240], [80, 2380], [500, 2440], [1040, 2420], [260, 2560], [820, 2600], [1300, 2540],
] as const;

const fallingLeaves = [
  { leaf: 1, left: 12, size: 30, time: 19, delay: -2, drift: 90, spin: 260 },
  { leaf: 4, left: 31, size: 24, time: 24, delay: -11, drift: -70, spin: -310 },
  { leaf: 7, left: 58, size: 28, time: 21, delay: -6, drift: 110, spin: 220 },
  { leaf: 10, left: 79, size: 22, time: 26, delay: -17, drift: -90, spin: -240 },
  { leaf: 13, left: 91, size: 26, time: 22, delay: -9, drift: -120, spin: 300 },
] as const;

export function Vista() {
  const root = useRef<HTMLDivElement>(null);
  const preview = useRef<HTMLElement>(null);
  const [shown, setShown] = useState<Card | null>(null);
  const [open, setOpen] = useState(false);
  const [pinned, setPinned] = useState(false);

  // Words and lines arrive as the visitor reaches them.
  useEffect(() => {
    const el = root.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    el.classList.add("is-armed");
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-in");
        observer.unobserve(entry.target);
      });
    }, { rootMargin: "0px 0px -10% 0px", threshold: 0.12 });
    el.querySelectorAll(".reveal").forEach((item) => observer.observe(item));
    return () => observer.disconnect();
  }, []);

  // Fetch the project pictures quietly so the first preview appears at once.
  useEffect(() => {
    const timer = window.setTimeout(() => {
      cards.forEach((card) => { const image = new Image(); image.src = card.image; });
    }, 1800);
    return () => window.clearTimeout(timer);
  }, []);

  // A pinned preview (phones, keyboards) closes when the visitor taps elsewhere or presses Escape.
  useEffect(() => {
    if (!pinned) return;
    const close = (event: Event) => {
      const target = event.target;
      if (target instanceof Element && target.closest(".vista-preview, .vista-link")) return;
      setOpen(false);
      setPinned(false);
    };
    const escape = (event: KeyboardEvent) => { if (event.key === "Escape") { setOpen(false); setPinned(false); } };
    document.addEventListener("pointerdown", close);
    document.addEventListener("keydown", escape);
    return () => {
      document.removeEventListener("pointerdown", close);
      document.removeEventListener("keydown", escape);
    };
  }, [pinned]);

  const place = (x: number, y: number, lean: number) => {
    const el = preview.current;
    if (!el) return;
    const width = el.offsetWidth;
    const height = el.offsetHeight;
    const left = Math.max(12, Math.min(x + 24, window.innerWidth - width - 16));
    const top = y + height + 44 > window.innerHeight ? Math.max(12, y - height - 22) : y + 26;
    el.style.setProperty("--px", `${left}px`);
    el.style.setProperty("--py", `${top}px`);
    el.style.setProperty("--tilt", `${Math.max(-7, Math.min(7, lean * 0.6)) - 2}deg`);
  };

  const project = (name: string, children: ReactNode) => {
    const card = cards.find((item) => item.name === name);
    if (!card) return children;
    const hover = (event: PointerEvent<HTMLAnchorElement>) => {
      if (event.pointerType !== "mouse" || pinned) return;
      place(event.clientX, event.clientY, event.movementX);
      setShown(card);
      setOpen(true);
    };
    const leave = (event: PointerEvent<HTMLAnchorElement>) => {
      if (event.pointerType === "mouse" && !pinned) setOpen(false);
    };
    const focus = (event: { currentTarget: HTMLAnchorElement }) => {
      if (pinned || !event.currentTarget.matches(":focus-visible")) return;
      const box = event.currentTarget.getBoundingClientRect();
      place(box.left, box.bottom - 10, 0);
      setShown(card);
      setOpen(true);
    };
    // On touch screens the first tap shows the preview, which carries its own link to the case study.
    const tap = (event: MouseEvent<HTMLAnchorElement>) => {
      if (!window.matchMedia("(hover: none)").matches) return;
      if (pinned && shown?.name === card.name) return;
      event.preventDefault();
      setShown(card);
      setPinned(true);
      setOpen(true);
    };
    return (
      <ProjectLink className="vista-link" href={card.href} target="_blank" rel="noreferrer" data-testid="vista-project" onPointerEnter={hover} onPointerMove={hover} onPointerLeave={leave} onFocus={focus} onBlur={() => { if (!pinned) setOpen(false); }} onClick={tap}>{children}</ProjectLink>
    );
  };

  let letter = 0;

  return (
    <div className="vista" ref={root}>
      <SketchFilter />
      <div className="vista-stage">
        <div className="vista-art">
          <img className="vista-painting" src={paintingAsset.url} alt="A misty river winding between tall jade mountains, with green trees leaning over still water, a small wooden cottage on stilts tucked beneath them and a little boat out on the river." width={1536} height={2752} loading="lazy" />
          <div className="vista-water" aria-hidden="true"><img src={paintingAsset.url} alt="" width={1536} height={2752} loading="lazy" /></div>
          <span className="vista-mist mist-one" aria-hidden="true" />
          <span className="vista-mist mist-two" aria-hidden="true" />
          <span className="vista-mist mist-three" aria-hidden="true" />
          <svg className="vista-life" viewBox="0 0 1536 2752" preserveAspectRatio="none" aria-hidden="true" focusable="false">
            <defs>
              <filter id="vista-refraction" x="-3%" y="-3%" width="106%" height="106%" colorInterpolationFilters="sRGB">
                <feTurbulence type="fractalNoise" baseFrequency=".008 .05" numOctaves="2" seed="5" result="noise">
                  <animate attributeName="baseFrequency" values=".008 .05;.01 .058;.008 .05" dur="21s" repeatCount="indefinite" />
                </feTurbulence>
                <feDisplacementMap in="SourceGraphic" in2="noise" scale="6" xChannelSelector="R" yChannelSelector="G" />
              </filter>
            </defs>
            {birds.map((bird, i) => (
              <g key={i} className="river-bird" style={{ "--x0": `${bird.from[0]}px`, "--y0": `${bird.from[1]}px`, "--x1": `${bird.to[0]}px`, "--y1": `${bird.to[1]}px`, animationDuration: `${bird.time}s`, animationDelay: `${bird.delay}s` } as CSSProperties}>
                <g transform={`scale(${bird.size})`}>
                  <path className="river-wing wing-left" style={{ animationDelay: `${-i * 0.17}s` }} d="M0 0q-7-9-17-4" />
                  <path className="river-wing wing-right" style={{ animationDelay: `${-i * 0.17}s` }} d="M0 0q7-9 17-4" />
                </g>
              </g>
            ))}
            {currents.map(([x, y], i) => (
              <g key={i} transform={`translate(${x} ${y})`}>
                <path className="river-current" style={{ "--drift": `${-90 - (y - 2060) * 0.25}px`, "--fall": `${8 + (y - 2060) * 0.04}px`, animationDelay: `${-i * 1.7}s`, animationDuration: `${12 + (i % 4) * 2}s`, strokeWidth: 1.2 + (y - 2060) / 260 } as CSSProperties} d={`M0 0q${30 + (y - 2060) * 0.07} -3 ${90 + (y - 2060) * 0.16} 0`} />
              </g>
            ))}
          </svg>
        </div>
      </div>

      <div className="vista-leaves" aria-hidden="true">
        {fallingLeaves.map((item) => {
          const leaf = balconyLeaves[item.leaf];
          if (!leaf) return null;
          return <img key={item.leaf} className="vista-leaf" src={leaf.src} alt="" width={leaf.width} height={leaf.height} loading="lazy" style={{ left: `${item.left}%`, width: item.size, animationDuration: `${item.time}s`, animationDelay: `${item.delay}s`, "--drift": `${item.drift}px`, "--spin": `${item.spin}deg` } as CSSProperties} />;
        })}
      </div>

      <main id="main">
        <section id="story" className="vista-story" aria-labelledby="story-title">
          <div className="vista-text">
            <header className="story-heading">
              <h2 id="story-title" className="vista-title reveal" aria-label={TITLE}>
                {TITLE.split(" ").map((word, w) => (
                  <span key={w} className="vista-word" aria-hidden="true">
                    {word.split("").map((char) => {
                      const index = letter++;
                      return <span key={index} className="vista-letter" style={{ "--i": index } as CSSProperties}>{char}</span>;
                    })}
                  </span>
                ))}
              </h2>
              <p className="reveal" style={{ "--d": "700ms" } as CSSProperties}>a lot about the people I design for</p>
            </header>

            <div className="story-entry reveal">
              <p>I’m a lead product designer in London. It started in <span className="vista-link">a call centre</span>, where the software was so complex that I kept notes for every call just to tag it in the right category.</p>
            </div>
            <div className="story-entry reveal">
              <p>Then I found design. At Mindefy I went from intern to sole product designer, and {project("YourHour", "YourHour")} was downloaded over a million times, in 22 languages. I also designed {project("JEGO", "JEGO")}, {project("EarlyFoods", "EarlyFoods")} and {project("Repos Pay", "Repos Pay")}, and {project("Aatmnirbhar", "a mark")} that ended up on Indian-made goods.</p>
            </div>
            <div className="story-entry reveal">
              <p>In 2021 I went back to the call centre, this time as the designer. At TaskUs I was the founding designer of the AI tools that agents use on live calls: {project("TaskGPT", "TaskGPT")}, {project("Maestro", "Maestro")}, {project("EvaluateUs", "EvaluateUs")} and {project("LevelUp", "LevelUp")}. Call-handling time and operational costs each fell by 20%.</p>
            </div>
            <div className="story-entry reveal">
              <p>Outside work: three cats, early workouts, and a safari whenever we can.</p>
            </div>
          </div>
        </section>
      </main>

      <footer className="vista-footer">
        <div className="vista-shore">
          <section className="vista-contact reveal" aria-labelledby="contact-title" style={{ "--d": "250ms" } as CSSProperties}>
            <span className="eyebrow">GOOD THINGS START WITH A CONVERSATION</span>
            <h2 id="contact-title">Let’s make it human.</h2>
            <div className="contact-hello"><a className="contact-cta" href="mailto:contact@dipeshgurav.com">Say hi <ArrowUpRight size={26} aria-hidden="true" /></a><Football /></div>
            <a className="contact-email" href="mailto:contact@dipeshgurav.com">contact@dipeshgurav.com</a>
            <a className="contact-email" href="tel:+447352673152">+44 7352673152</a>
          </section>
          <nav className="footer-column footer-menu" aria-labelledby="footer-menu-title">
            <h2 id="footer-menu-title">Menu</h2>
            <Link to="/about">About</Link>
            <a href="https://dipeshgurav.com/dipesh-gurav-cv.pdf" target="_blank" rel="noreferrer">Résumé <ArrowUpRight size={12} aria-hidden="true" /></a>
            <a href="https://www.linkedin.com/in/dipeshgurav-design/" target="_blank" rel="noreferrer">LinkedIn <ArrowUpRight size={12} aria-hidden="true" /></a>
            <a href="https://dribbble.com/dipeshgurav9" target="_blank" rel="noreferrer">Dribbble <ArrowUpRight size={12} aria-hidden="true" /></a>
            <a href="https://www.behance.net/dipesh_gurav" target="_blank" rel="noreferrer">Behance <ArrowUpRight size={12} aria-hidden="true" /></a>
          </nav>
          <nav id="footer-case-studies" className="footer-column footer-cases" aria-labelledby="footer-cases-title">
            <h2 id="footer-cases-title">Case Studies</h2>
            <div className="footer-case-list">
              {footerCases.map((card) => <ProjectLink href={card.href} target="_blank" rel="noreferrer" key={card.name}>{card.name}</ProjectLink>)}
            </div>
          </nav>
        </div>
        <div className="footer-legals">
          <span>© 2026 Dipesh Gurav</span>
          <span>All rights, all wrongs reserved.</span>
          <a href="#main">Back to top ↑</a>
        </div>
      </footer>

      <aside ref={preview} className={`vista-preview${open ? " is-open" : ""}${pinned ? " is-pinned" : ""}`} aria-hidden={!open} data-testid="vista-preview">
        {shown && (
          <>
            <img src={shown.image} alt="" width={320} height={200} />
            <strong>{shown.name}</strong>
            <span>{shown.description}</span>
            {pinned && open && <ProjectLink className="vista-preview-open" href={shown.href} target="_blank" rel="noreferrer">Open case study <ArrowUpRight size={15} aria-hidden="true" /></ProjectLink>}
          </>
        )}
      </aside>
    </div>
  );
}
