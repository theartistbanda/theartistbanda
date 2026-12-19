import { useId, useState } from "react";

/** About's skills (Dipesh, 19 Dec 2026): the most relevant few always shown, the rest one click away.
    Every skill is in the page's HTML, so search engines read them all. */
export function SkillsList({ skills, shown }: { skills: string[]; shown: number }) {
  const [open, setOpen] = useState(false);
  const id = useId();
  return (
    <>
      <ul id={id} className="about-skills">
        {skills.map((skill, i) => <li key={skill} hidden={!open && i >= shown}>{skill}</li>)}
      </ul>
      {skills.length > shown && (
        <button type="button" className="about-skills-toggle" aria-expanded={open} aria-controls={id} onClick={() => setOpen((o) => !o)}>
          {open ? "Show fewer" : `Show all ${skills.length} skills and tools`}
        </button>
      )}
    </>
  );
}
