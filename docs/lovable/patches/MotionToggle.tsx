import { useEffect, useState } from "react";
import { Pause, Play } from "lucide-react";
import { startGlide } from "./glide";
import { startStepScroll } from "./step-scroll";

// Added by docs/lovable/patch.py (dipeshgurav.com): WCAG 2.2.2 asks for a way to pause
// motion that runs longer than five seconds. Pauses the leaves, mist, water and birds;
// remembered for the visit.
export function MotionToggle() {
  const [on, setOn] = useState(true);

  useEffect(() => {
    const off = sessionStorage.getItem("motion") === "off";
    setOn(!off);
    document.documentElement.dataset.motion = off ? "off" : "on";
    startGlide();
    startStepScroll();
  }, []);

  const toggle = () => {
    const next = !on;
    setOn(next);
    document.documentElement.dataset.motion = next ? "on" : "off";
    sessionStorage.setItem("motion", next ? "on" : "off");
  };

  return (
    <button type="button" className="water-toggle motion-toggle" onClick={toggle} aria-pressed={!on}>
      {on ? <Pause size={15} aria-hidden="true" /> : <Play size={15} aria-hidden="true" />}
      <span>Motion: {on ? "on" : "off"}</span>
    </button>
  );
}
