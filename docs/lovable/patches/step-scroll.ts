// Added by docs/lovable/patch.py (dipeshgurav.com): step scrolling, a try-out on the homepage only
// (Dipesh, 20 Dec 2026). Each wheel or trackpad gesture moves the page one part of the story: the
// hello, the story title, each paragraph with its case studies, the footer. A part taller than the
// screen is read in steps of most of a screen. While the page moves, and until the gesture's own
// momentum dies away, more scrolling is ignored. Phones keep native touch scrolling; keyboard,
// scrollbar and links are left alone. Off with "reduce motion", with the Motion button, and while a
// dialog holds the page still. Other pages keep the glide (glide.ts skips events handled here).

const DURATION = 900; // ms for one step
const QUIET = 220; // ms without wheel events that ends a gesture (and its trackpad momentum)
const PARTS = ".vista-story .story-heading, .vista-story .story-entry, .vista-footer";

let started = false;

export function startStepScroll() {
  if (started || typeof window === "undefined") return;
  started = true;
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
  let moving = false;
  let armed = true; // false from a step until the gesture that caused it has gone quiet
  let lastWheel = 0;
  let quietTimer = 0;
  let placed = -1;

  const off = () =>
    reduce.matches || document.documentElement.dataset.motion === "off" || document.body.hasAttribute("data-scroll-locked");
  const bottom = () => document.documentElement.scrollHeight - window.innerHeight;
  const offset = () => (parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop) || 0) + 8;

  // Where a step can land: the top, the story title, each paragraph, the footer and the bottom.
  // "leap" stops (the top and the story title) may be up to 1.5 screens away: between them is only
  // the painting.
  const stops = () => {
    const y = window.scrollY;
    const at = (v: number) => Math.max(0, Math.min(bottom(), Math.round(v)));
    const list = [{ y: 0, leap: true }, { y: bottom(), leap: false }];
    for (const el of document.querySelectorAll(PARTS))
      list.push({ y: at(el.getBoundingClientRect().top + y - offset()), leap: el.classList.contains("story-heading") });
    return list.sort((a, b) => a.y - b.y);
  };

  const ease = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);

  const go = (to: number) => {
    const from = window.scrollY;
    if (Math.abs(to - from) < 2) return;
    const start = performance.now();
    moving = true;
    placed = from;
    const frame = (now: number) => {
      if (Math.abs(window.scrollY - placed) > 2) {
        // Something else moved the page (a key, the scrollbar, a link): let it.
        moving = false;
        return;
      }
      const t = Math.min(1, (now - start) / DURATION);
      window.scrollTo({ top: from + (to - from) * ease(t), behavior: "instant" });
      placed = window.scrollY;
      if (t < 1) requestAnimationFrame(frame);
      else moving = false;
    };
    requestAnimationFrame(frame);
  };

  window.addEventListener(
    "wheel",
    (event) => {
      if (!document.querySelector(".vista-story") || event.ctrlKey || event.shiftKey || off()) return;
      if (Math.abs(event.deltaX) > Math.abs(event.deltaY)) return;
      event.preventDefault();
      const now = performance.now();
      if (now - lastWheel > QUIET) armed = true;
      lastWheel = now;
      window.clearTimeout(quietTimer);
      quietTimer = window.setTimeout(() => { armed = true; }, QUIET);
      if (moving || !armed || Math.abs(event.deltaY) < 3) return;
      armed = false;
      const y = window.scrollY;
      const vh = window.innerHeight;
      const down = event.deltaY > 0;
      const ahead = stops().filter((s) => (down ? s.y > y + 4 : s.y < y - 4)).map((s) => ({ ...s, d: Math.abs(s.y - y) }));
      if (!ahead.length) return;
      ahead.sort((a, b) => a.d - b.d);
      const first = ahead[0];
      // Land on the furthest part that already starts on screen, so short paragraphs don't take a
      // gesture each; a part longer than the screen is read in steps of most of a screen.
      const near = ahead.filter((s) => s.d <= vh * 0.8).pop();
      const to = first.leap && first.d <= vh * 1.5 ? first.y : near ? near.y : y + (down ? 1 : -1) * vh * 0.85;
      go(to);
    },
    { passive: false, capture: true },
  );
}
