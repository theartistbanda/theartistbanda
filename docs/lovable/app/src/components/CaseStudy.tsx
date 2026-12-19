import { useEffect, useRef, useState } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowLeft, ArrowUpRight, Play, Maximize2 } from "lucide-react";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import type { StudyBlock, StudyContent } from "@/lib/maestro";
import river from "@/assets/vista-river-cottage.webp.asset.json";
import { PageFooter } from "./PageFooter";
import { WaterSound } from "./WaterSound";
import { ProjectLink } from "./ProjectLink";
import { experience } from "@/lib/portfolio";
import { SiteHeader } from "./SiteHeader";

type Figure = Extract<StudyBlock, { kind: "figure" }>;


export function CaseStudy({ content }: { content: StudyContent }) {
  const cards = experience.flatMap((group) => group.cards);
  const currentPath = content.source.replace("https://dipeshgurav.com", "");
  const cardIndex = cards.findIndex((card) => card.href === currentPath);
  const next = cards[(cardIndex + 1) % cards.length];
  const name = content.name ?? "Maestro";
  const cover = content.cover ?? { src: "https://dipeshgurav.com/assets/maestro-hero-poster.webp", alt: "Maestro conversations inside Google Chat", width: 1600, height: 900, caption: "The morning brief, a question, and a next step — all inside Google Chat.", video: "https://dipeshgurav.com/assets/maestro-hero.mp4" };
  const [active, setActive] = useState(content.sections[0]?.id ?? "");
  const [ready, setReady] = useState(false);
  const [image, setImage] = useState<Figure | null>(null);
  const [playing, setPlaying] = useState(false);
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setReady(true);
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) setActive(entry.target.id);
      }
    }, { rootMargin: "-12% 0px -65% 0px", threshold: 0 });
    root.current?.querySelectorAll(".case-chapter").forEach((chapter) => observer.observe(chapter));
    return () => observer.disconnect();
  }, [content]);

  const chapterLinks = content.sections.map((section, index) => (
    <a key={section.id} href={`#${section.id}`} aria-current={active === section.id ? "location" : undefined} onClick={() => setActive(section.id)}>
      <span>{String(index + 1).padStart(2, "0")}</span>{section.title}
    </a>
  ));

  function block(item: StudyBlock, index: number) {
    switch (item.kind) {
      case "paragraph": return <p key={index}>{item.text}</p>;
      case "heading": return <h3 key={index} id={item.id}>{item.text}</h3>;
      case "list": return item.ordered
        ? <ol key={index}>{item.items.map((text) => <li key={text}>{text}</li>)}</ol>
        : <ul key={index}>{item.items.map((text) => <li key={text}>{text}</li>)}</ul>;
      case "video": return <figure className="case-figure" key={index}><video className="case-inline-video" aria-label={item.caption} controls playsInline preload="none" poster={item.poster} width={item.width} height={item.height}><source src={item.src} type="video/mp4" /></video><figcaption>{item.caption}</figcaption></figure>;
      case "figure": return (
        <figure className="case-figure" key={index}>
          <button className="case-image-button" aria-label={`Expand image: ${item.caption || item.alt}`} onClick={() => setImage(item)}>
            <img src={item.src} alt={item.alt} width={item.width} height={item.height} loading="lazy" />
            <span className="case-expand"><Maximize2 size={15} aria-hidden="true" /> View full size</span>
          </button>
          <figcaption>{item.caption}</figcaption>
        </figure>
      );
    }
  }

  return (
    <div className="case-study" ref={root} data-ready={ready}>
      <a className="skip-link" href="#case-main">Skip to content</a>
      <SiteHeader />

      <main id="case-main">
        <section className="case-intro" aria-labelledby="case-title">
          <div className="case-kicker"><span>CASE STUDY / {content.context ?? "TASKUS"}</span>{!content.name && <span>2025 — 2026 · 9 MIN READ</span>}</div>
          <h1 id="case-title">{name}{content.name ? <span>{content.subtitle}</span> : <span>your team’s numbers,<br /><em>in the chat you already use.</em></span>}</h1>
          {!content.name && <p className="case-deck">A conversation, not another dashboard.</p>}
          <p className="case-intro-copy">{content.intro}</p>
          {content.introNotes?.map((note) => <p className="case-intro-copy" key={note}>{note}</p>)}
          <figure className="case-cover">
            {cover.video ? <button onClick={() => setPlaying(true)} aria-label={`Play ${name} walkthrough`}>
              <img src={cover.src} alt={cover.alt} width={cover.width} height={cover.height} fetchPriority="high" />
              <span className="case-play"><Play size={18} aria-hidden="true" /> Watch the walkthrough</span>
            </button> : <img className="case-cover-still" src={cover.src} alt={cover.alt} width={cover.width} height={cover.height} fetchPriority="high" />}
            <figcaption>{cover.caption}</figcaption>
          </figure>
          {!!content.resources?.length && <nav className="case-resources" aria-label="Project resources">{content.resources.map((resource) => <a key={resource.href} href={resource.href} target="_blank" rel="noreferrer">{resource.label}<ArrowUpRight size={14} aria-hidden="true" /></a>)}</nav>}
          <dl className="case-facts">{content.facts.map((fact) => <div key={fact.label}><dt>{fact.label}</dt><dd>{fact.detail}</dd></div>)}</dl>
        </section>

        <div className="case-reader">
          <aside className="case-sidebar"><nav aria-label="Case study chapters"><span className="case-label">IN THIS STORY</span>{chapterLinks}</nav></aside>
          <details className="case-mobile-contents"><summary>In this story</summary><nav aria-label="Mobile case study chapters">{chapterLinks}</nav></details>
          <article className="case-article" aria-label={`${name} design story`}>
            {content.sections.map((section, index) => (
              <section key={section.id} id={section.id} className="case-chapter" aria-labelledby={`${section.id}-title`}>
                <span className="case-label">CHAPTER {String(index + 1).padStart(2, "0")}</span>
                <h2 id={`${section.id}-title`}>{section.title}</h2>
                {section.blocks.map(block)}
              </section>
            ))}
          </article>
        </div>

      </main>

      <div className="case-ending">
        <img className="case-ending-art" src={river.url} alt="" width={1536} height={2752} loading="lazy" aria-hidden="true" />
        <section className="case-next" aria-label="Continue exploring">
          <Link to="/"><ArrowLeft size={18} aria-hidden="true" /> Back to the story</Link>
          {next && <ProjectLink href={next.href}><span className="case-label">NEXT CASE STUDY</span><strong>{next.name} <ArrowUpRight size={28} aria-hidden="true" /></strong><span>{next.description}</span></ProjectLink>}
        </section>

      <PageFooter id="case-footer" currentPath={currentPath} backToTop="#case-main" />
      </div>

      <WaterSound subtle />

      <Dialog open={image !== null} onOpenChange={(open) => { if (!open) setImage(null); }}>
        <DialogContent className="case-lightbox">
          <DialogTitle>{name} — full-size image</DialogTitle>
          <DialogDescription>{image?.caption}</DialogDescription>
          {image && <div className="case-lightbox-scroll"><img src={image.src} alt={image.alt} width={image.width} height={image.height} /></div>}
        </DialogContent>
      </Dialog>
      <Dialog open={playing} onOpenChange={setPlaying}>
        <DialogContent className="case-video-dialog">
          <DialogTitle>{name} walkthrough</DialogTitle>
          <DialogDescription>{cover.caption}</DialogDescription>
          {playing && cover.video && <video aria-label={`${name} prototype walkthrough`} controls autoPlay playsInline preload="none" poster={cover.src} width={cover.width} height={cover.height}><source src={cover.video} type="video/mp4" /></video>}
        </DialogContent>
      </Dialog>
    </div>
  );
}