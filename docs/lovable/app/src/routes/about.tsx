import { createFileRoute } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { about } from "@/lib/about";
import painting from "@/assets/vista-river-cottage.webp.asset.json";
import postcard from "@/assets/dipesh-travel-postcard.webp.asset.json";
import { WaterSound } from "@/components/WaterSound";
import { PageFooter } from "@/components/PageFooter";
import { ProjectLink } from "@/components/ProjectLink";
import { SiteHeader } from "@/components/SiteHeader";

const title = "About — Dipesh Gurav, Lead Product Designer";
const description = "The person behind the work: twelve years in design, six operating principles and a mark India picked up.";
export const Route = createFileRoute("/about")({
  head: () => ({ meta: [{ title }, { name: "description", content: description }, { property: "og:title", content: title }, { property: "og:description", content: description }, { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary_large_image" }] }),
  component: About,
});

function About() {
  return <div className="vista about-page">
    <a className="skip-link" href="#about-main">Skip to content</a>
    <div className="vista-stage" aria-hidden="true"><div className="vista-art"><img className="vista-painting" src={painting.url} alt="" width={1536} height={2752} fetchPriority="high" /></div></div>
    <SiteHeader />
    <main id="about-main" className="about-content">
      <section className="about-story" aria-labelledby="about-title"><span className="eyebrow">THE PERSON BEHIND THE WORK</span><h1 id="about-title">I became a designer because technology is supposed to make life easier</h1>{about.paragraphs.slice(0, -1).map(p => <p key={p}>{p}</p>)}</section>
      <div className="about-facts">
        <section><h2>Availability</h2><p>Open to work · Immediate joiner<br />Remote · Hybrid · On-site · UK-wide<br />No sponsorship required</p></section>
        <section><h2>Experience</h2><p>12 years<br />14 countries<br />1M+ downloads shipped</p></section>
        <section><h2>Notable</h2><ul><li>Aatmnirbhar Bharat mark, used on Indian-made goods</li><li>YourHour · 4.6★ · 1M+ downloads</li><li>LevelUp at AWS Summit London 2025</li><li>Repos Pay for Repos Energy, credit for fuel delivery</li><li>300+ research sessions on YourHour</li></ul></section>
        <section><h2>Skills · Tools</h2><ul className="about-skills">{["Behavioural UX", "AI Interfaces", "Generative AI Tools", "Design Systems", "Multi-audience Platforms", "Data-dense Enterprise UX", "A/B Testing", "Experimentation", "Cross-cultural", "Figma", "Motion", "Conversion Rate Optimisation", "Hiring & mentoring", "Accessibility · WCAG 2.2 AA", "RTL-first", "Product Strategy"].map(s=><li key={s}>{s}</li>)}</ul></section>
      </div>
      <section aria-labelledby="principles-title"><span className="eyebrow">OPERATING PRINCIPLES</span><h2 id="principles-title">Six beliefs that decide every design call</h2><ol className="about-principles">{about.principles.map(p=><li key={p.title}><h3>{p.title}</h3><p>{p.text}</p></li>)}</ol></section>
      <section className="about-proud" aria-labelledby="proud-title"><span className="eyebrow">A PROUD MOMENT</span><div className="about-proud-grid"><div className="about-proud-copy"><h2 id="proud-title">An open competition, a golden bird, a mark India picked up</h2><p>{about.proud}</p><blockquote>“Good design does not ask permission; it simply works for people.”</blockquote><ProjectLink className="vista-link" href="/case-aatmnirbhar">Read the case study <ArrowUpRight size={16} aria-hidden="true" /></ProjectLink></div><figure className="about-mark"><img src="https://dipeshgurav.com/assets/aatmnirbhar-logo.webp" alt="The Aatmnirbhar Bharat mark: a golden bird with Indian tricolour wings around the Ashok Chakra" width={600} height={600} loading="lazy" /><figcaption>Design captures culture, not just pixels.</figcaption></figure></div></section>
      <section className="about-postcard" aria-labelledby="postcard-title">
        <figure className="about-postcard-photo"><img src={postcard.url} alt="Dipesh smiling on a cobbled market street. The quote reads: Traveling is like flirting with life. It’s like I’ll stay & love you, but this is my station, I’ve to go." width={750} height={945} loading="lazy" /></figure>
        <div className="about-postcard-note">
          <span className="eyebrow">A NOTE FROM OUTSIDE THE SCREEN</span>
          <div className="about-postcard-postmark" aria-hidden="true"><span>A LITTLE<br />ABOUT ME</span><i /><i /><i /></div>
          <h2 id="postcard-title">Away from the screen</h2>
          <p>{about.paragraphs.at(-1)}</p>
          <span className="about-postcard-signature">Dipesh</span>
        </div>
      </section>
    </main>
    <PageFooter id="about-footer" currentPath="/about" backToTop="#about-main" />
    <WaterSound subtle />
  </div>;
}
