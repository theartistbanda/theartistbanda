import type { CSSProperties, ReactNode } from "react";
import { ArrowUpRight, Binoculars, Cat, Dumbbell, Headphones, PencilLine } from "lucide-react";
import { experience } from "@/lib/portfolio";
import { Star, Sun } from "./Doodles";
import { ProjectLink } from "./ProjectLink";

const cards = experience.flatMap((group) => group.cards);

// Desktop positions follow the user's Container.pdf composition.
// Small screens return to a simple two-column flow below.
const spots = [
  { x: "25%", y: "9%", w: "21%" },
  { x: "4%", y: "85%", w: "7%" },
  { x: "6%", y: "42%", w: "14%" },
  { x: "16%", y: "60%", w: "17%" },
  { x: "9%", y: "23%", w: "14%" },
  { x: "16%", y: "79%", w: "14%" },
  { x: "79%", y: "42%", w: "14%" },
  { x: "66%", y: "5%", w: "14%" },
  { x: "83%", y: "21%", w: "14%" },
  { x: "81%", y: "85%", w: "9%" },
  { x: "51%", y: "61%", w: "24%" },
  { x: "33%", y: "85%", w: "15%" },
  { x: "0%", y: "59%", w: "14%" },
  { x: "79%", y: "63%", w: "14%" },
  { x: "49%", y: "21%", w: "14%" },
  { x: "35%", y: "64%", w: "14%" },
  { x: "51%", y: "89%", w: "12%" },
  { x: "67%", y: "26%", w: "13%" },
  { x: "49%", y: "2%", w: "12%" },
  { x: "91%", y: "13%", w: "6%" },
];

const tilts = [-2.2, 1.6, -1.1, 2.4, -1.7, 1.2, 2, -2.6, 0.9];
const lifts = [0, 12, -8, 6, -12, 10, -4];
const bobs = [7, 8.5, 6.2, 9.4, 7.6];

function floatStyle(index: number): CSSProperties {
  const spot = spots[index] ?? { x: "0%", y: "0%", w: "180px" };
  return {
    "--x": spot.x,
    "--y": spot.y,
    "--w": spot.w,
    "--tilt": `${tilts[index % tilts.length] ?? 0}deg`,
    "--lift": `${lifts[index % lifts.length] ?? 0}px`,
    "--bob": `${bobs[index % bobs.length] ?? 7}s`,
    "--wait": `${-(index * 1.3)}s`,
  } as CSSProperties;
}

function Note({ index, label, tone = "paper", children }: { index: number; label: string; tone?: "paper" | "deep" | "leaf"; children: ReactNode }) {
  return (
    <article className={`float float-card float-note is-${tone} c-wide`} style={floatStyle(index)}>
      <span className="float-label">{label}</span>
      <p>{children}</p>
    </article>
  );
}

function Stat({ index, value, label, tone }: { index: number; value: string; label: string; tone: "leaf" | "deep" }) {
  return (
    <article className={`float float-card float-stat is-${tone}`} style={floatStyle(index)}>
      <strong>{value}</strong>
      <span className="float-label">{label}</span>
    </article>
  );
}

function Project({ index, name }: { index: number; name: string }) {
  const card = cards.find((item) => item.name === name);
  if (!card) return null;
  return (
    <ProjectLink className="float float-card float-project" href={card.href} target="_blank" rel="noreferrer" style={floatStyle(index)} data-testid="float-project">
      <img src={card.image} alt={`${card.name} preview`} loading="lazy" width={320} height={200} />
      <span className="float-project-name">{card.name} <ArrowUpRight size={16} aria-hidden="true" /></span>
      <span className="float-project-text">{card.description}</span>
    </ProjectLink>
  );
}

function Interest({ index, icon, skip, children }: { index: number; icon: ReactNode; skip?: boolean; children: ReactNode }) {
  return (
    <article className={`float float-card float-interest${skip ? " c-skip" : ""}`} style={floatStyle(index)}>
      <span className="float-icon" aria-hidden="true">{icon}</span>
      <span className="float-label">OUTSIDE WORK</span>
      <p>{children}</p>
    </article>
  );
}

function Doodle({ index, children }: { index: number; children: ReactNode }) {
  return <div className="float float-doodle" style={floatStyle(index)} aria-hidden="true">{children}</div>;
}

export function StoryCollage() {
  return (
    <div className="collage">
      <header className="story-heading collage-heading c-full">
        <span className="story-role">PRODUCT DESIGNER · LONDON</span>
        <h2 id="story-title">a little about me</h2>
        <p>a lot about <mark className="highlight-leaf">the people I design for</mark></p>
      </header>

      <Note index={0} label="WHERE IT STARTED">I’m a lead product designer in London. It started in a call centre, where the software was so complex that I kept notes for every call just to tag it in the right category.</Note>
      <Doodle index={1}><Headphones className="boil" size={74} strokeWidth={1.1} /></Doodle>

      <Note index={3} label="THEN I FOUND DESIGN" tone="deep">At Mindefy I went from intern to sole product designer.</Note>
      <Stat index={2} tone="leaf" value="over a million" label="YOURHOUR DOWNLOADS, IN 22 LANGUAGES" />

      <Project index={4} name="YourHour" />
      <Project index={5} name="JEGO" />
      <Project index={6} name="EarlyFoods" />

      <Project index={7} name="Repos Pay" />
      <Project index={8} name="Aatmnirbhar" />
      <Doodle index={9}><PencilLine className="boil" size={66} strokeWidth={1.1} /><Star /></Doodle>

      <Note index={10} label="2021 · BACK AS THE DESIGNER">In 2021 I went back to the call centre, this time as the designer. At TaskUs I was the founding designer of the AI tools that agents use on live calls.</Note>
      <Stat index={11} tone="deep" value="20%" label="CALL-HANDLING TIME AND OPERATIONAL COSTS EACH FELL" />

      <Project index={12} name="TaskGPT" />
      <Project index={13} name="Maestro" />
      <Project index={14} name="EvaluateUs" />

      <Project index={15} name="LevelUp" />
      <Interest index={16} icon={<Cat size={26} strokeWidth={1.4} />}>three cats</Interest>
      <Interest index={17} icon={<Dumbbell size={26} strokeWidth={1.4} />}>early workouts</Interest>

      <Interest index={18} skip icon={<Binoculars size={26} strokeWidth={1.4} />}>a safari whenever we can</Interest>
      <Doodle index={19}><Sun /></Doodle>
    </div>
  );
}
