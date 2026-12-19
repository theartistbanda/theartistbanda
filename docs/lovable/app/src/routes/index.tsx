import type { CSSProperties } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { experience } from "@/lib/portfolio";
import { Story } from "@/components/Story";
import { WaterSound } from "@/components/WaterSound";
import { RiverLife } from "@/components/RiverLife";
import { Vista } from "@/components/Vista";
import { STORY_VERSION } from "@/components/story-version";
import balconyAsset from "@/assets/scene-balcony-sky.webp.asset.json";
import foliageAsset from "@/assets/balcony-foliage-still.webp.asset.json";
import { balconyLeaves } from "@/components/balcony-leaves";
import riverAsset from "@/assets/scene-river-still.webp.asset.json";
import { ProjectLink } from "@/components/ProjectLink";
import { SiteHeader } from "@/components/SiteHeader";

// The career history and project cards are hidden for now; flip this to bring them back.
const SHOW_WORK: boolean = false;

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Dipesh Gurav — Lead Product Designer, London" },
      { name: "description", content: "From call centres to human-centred AI. The work and story of Dipesh Gurav, a lead product designer in London." },
      { property: "og:title", content: "Dipesh Gurav — Lead Product Designer" },
      { property: "og:description", content: "Twelve years, four cities, over a million downloads. Explore my work in enterprise AI and digital wellbeing." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <div className="portfolio">
      <a className="skip-link" href="#main">Skip to content</a>
      <section className="balcony" aria-labelledby="intro-title">
        <div className="balcony-stage">
          <div className="balcony-canvas">
            <img className="balcony-art" src={balconyAsset.url} alt="The shadow of a man leaning on a cottage balcony, under the shadows of leaves." width={1792} height={1008} fetchPriority="high" />
            <img className="balcony-art" src={foliageAsset.url} alt="" aria-hidden="true" width={1792} height={1008} />
            {balconyLeaves.map((leaf) => (
              <img key={leaf.src} className="balcony-leaf" src={leaf.src} alt="" aria-hidden="true" width={leaf.width} height={leaf.height} style={{ left: `${leaf.left}%`, top: `${leaf.top}%`, width: `${leaf.size}%`, transformOrigin: leaf.origin, animationDuration: `${leaf.duration}s`, animationDelay: `${leaf.delay}s`, "--sway": `${leaf.sway}deg` } as CSSProperties} />
            ))}
          </div>
        </div>
        <SiteHeader />
        <h1 id="intro-title" className="sr-only">I’m Dipesh, a lead product designer in London.</h1>
        <p className="balcony-line" aria-hidden="true">hey,<br />you doing<br />alright?</p>
        <a className="balcony-scroll" href="#story">scroll down, there’s a story <ArrowDown size={16} aria-hidden="true" /></a>
      </section>
      {STORY_VERSION === "painting" ? <Vista /> : (
      <>
      <main id="main">
        <Story />
        <div className="page-width">
        {SHOW_WORK && <section id="work" className="work-section" aria-labelledby="work-title">
          <div className="section-heading"><div><span className="eyebrow">THE WORK & THE JOURNEY</span><h2 id="work-title">Twelve years, four cities,<br />over a million downloads.</h2></div><a className="resume-link" href="https://dipeshgurav.com/dipesh-gurav-cv.pdf" target="_blank" rel="noreferrer">Download résumé <ArrowUpRight size={17} /></a></div>
          {experience.map((group, i) => (
            <article key={group.title} id={i === 0 ? "taskus" : i === 1 ? "mindefy" : "independent"} className="experience-group">
              <div className="experience-label"><span className="eyebrow">{group.dates}</span><h3>{group.title}</h3><p>{group.role}</p><span className="section-number">0{i + 1}</span></div>
              <div className="experience-content">
                <div className="experience-story">{group.paragraphs.map((paragraph, j) => <p key={j}>{paragraph.replace(/\[([^\]]+)\]\([^)]+\)/g, "$1")}</p>)}</div>
                <div className="case-studies"><span className="eyebrow">{i < 2 ? `CASE STUDIES FROM ${group.title.toUpperCase()}` : "SELECTED CASE STUDIES"}</span><div className="project-grid">{group.cards.map(card => <ProjectLink className="project-card" href={card.href} target="_blank" rel="noreferrer" key={card.name}><div className="project-image"><img src={card.image} alt={`${card.name} product design`} loading="lazy" /></div><div className="project-title"><h4>{card.name}</h4><ArrowUpRight size={20} /></div><p>{card.description}</p></ProjectLink>)}</div></div>
              </div>
            </article>
          ))}
        </section>}
        </div>
      </main>
      <footer className="river">
        <div className="river-stage">
          <div className="river-scene">
            <img className="river-art" src={riverAsset.url} alt="A wide, misty river between mountains. On the right bank a small cottage with a balcony stands over the water, a man on the balcony, lily pads below." width={1792} height={1008} loading="lazy" />
            <img className="river-art river-water" src={riverAsset.url} alt="" aria-hidden="true" width={1792} height={1008} loading="lazy" />
            <RiverLife />
          </div>
        </div>
        <p className="river-line">…and this is where we’ve been talking.</p>
        <div className="page-width site-footer"><span>© 2026 Dipesh Gurav</span><span>All rights, all wrongs reserved.</span><a href="https://www.linkedin.com/in/dipeshgurav-design/" target="_blank" rel="noreferrer">LinkedIn <ArrowUpRight size={13} /></a><a href="#main">Back to top ↑</a></div>
      </footer>
      </>
      )}
      <WaterSound />
    </div>
  );
}
