import type { ReactNode } from "react";
import { ArrowUpRight } from "lucide-react";
import { experience } from "@/lib/portfolio";
import { Football, SketchFilter } from "./Doodles";
import { StoryCollage } from "./StoryCollage";
import { STORY_VERSION } from "./story-version";
import { ProjectLink } from "./ProjectLink";

const FLOATING_STORY: boolean = STORY_VERSION !== "written";

const cards = experience.flatMap((group) => group.cards);
const cardFor = (name: string) => cards.find((card) => card.name === name);

export function Story() {
  const project = (name: string, tone: string, children: ReactNode) => {
    const card = cardFor(name);
    return <ProjectLink className={`story-link tone-${tone}`} href={card?.href} target="_blank" rel="noreferrer">{children}</ProjectLink>;
  };

  return (
    <section id="story" className="story" aria-labelledby="story-title">
      <SketchFilter />
      <div className={FLOATING_STORY ? "story-paper is-collage" : "story-paper"}>
        {FLOATING_STORY ? <StoryCollage /> : (
          <>
            <header className="story-heading">
              <h2 id="story-title">a little about me</h2>
              <p>a lot about the people I design for</p>
            </header>

            <div className="story-entry">
              <p>I’m a lead product designer in London. It started in <span className="story-link tone-neutral">a call centre</span>, where the software was so complex that I kept notes for every call just to tag it in the right category.</p>
            </div>

            <div className="story-entry">
              <p>Then I found design. At Mindefy I went from intern to sole product designer, and {project("YourHour", "teal", "YourHour")} was downloaded <mark className="highlight-teal">over a million times</mark>, in 22 languages. I also designed {project("JEGO", "gold", "JEGO")}, {project("EarlyFoods", "lilac", "EarlyFoods")} and {project("Repos Pay", "purple", "Repos Pay")}, and {project("Aatmnirbhar", "orange", "a mark")} that ended up on Indian-made goods.</p>
            </div>

            <div className="story-entry">
              <p>In 2021 I went back to the call centre, this time as the designer. At TaskUs I was the founding designer of the AI tools that agents use on live calls: {project("TaskGPT", "violet", "TaskGPT")}, {project("Maestro", "blue", "Maestro")}, {project("EvaluateUs", "pink", "EvaluateUs")} and {project("LevelUp", "orange", "LevelUp")}. Call-handling time and operational costs each fell by <mark className="highlight-blue">20%</mark>.</p>
            </div>
          </>
        )}

        <div className="story-outro">
          {!FLOATING_STORY && <p>Outside work: three cats, early workouts, and a safari whenever we can.</p>}
          <section className="contact-section" aria-labelledby="contact-title">
            <span className="eyebrow">GOOD THINGS START WITH A CONVERSATION</span>
            <div className="contact-row">
              <h2 id="contact-title">Let’s make it human.</h2>
              <div className="contact-action">
                <div className="contact-hello"><a className="contact-cta" href="mailto:contact@dipeshgurav.com">Say hi <ArrowUpRight size={28} aria-hidden="true" /></a><Football /></div>
                <a className="contact-email" href="mailto:contact@dipeshgurav.com">contact@dipeshgurav.com</a>
              </div>
            </div>
          </section>
        </div>
      </div>
    </section>
  );
}
