// Added by docs/lovable/patch.py (dipeshgurav.com): a gentle glide for mouse wheels and trackpads
// (Dipesh, 20 Dec 2026). The page moves the moment you scroll, then eases into place, and each scroll
// travels a little less far, so a fast flick can't jump past the story. Phones keep native touch
// scrolling. Off with "reduce motion", with the Motion button, inside anything that scrolls by
// itself, and while a dialog holds the page still. Keyboard, scrollbar and link scrolls are left alone.

const EASE = 0.08; // share of the remaining distance covered each frame: lower is slower and softer
const DISTANCE = 0.75; // share of the browser's own distance for each scroll

let started = false;

export function startGlide() {
  if (started || typeof window === "undefined") return;
  started = true;
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
  let target = window.scrollY;
  let frame = 0;
  let placed = -1; // where the glide last put the page; -1 between glides

  const off = () =>
    reduce.matches || document.documentElement.dataset.motion === "off" || document.body.hasAttribute("data-scroll-locked");
  const bottom = () => document.documentElement.scrollHeight - window.innerHeight;

  // A box with its own scrollbar (a long screenshot, a table) scrolls itself until it reaches its end.
  const scrollsItself = (node: EventTarget | null, dy: number) => {
    for (let el = node instanceof Element ? node : null; el && el !== document.body && el !== document.documentElement; el = el.parentElement) {
      if (!/(auto|scroll)/.test(getComputedStyle(el).overflowY) || el.scrollHeight <= el.clientHeight + 1) continue;
      if (dy > 0 ? el.scrollTop + el.clientHeight < el.scrollHeight - 1 : el.scrollTop > 0) return true;
    }
    return false;
  };

  const step = () => {
    const y = window.scrollY;
    if (placed >= 0 && Math.abs(y - placed) > 2) {
      // Something else moved the page (a key, the scrollbar, a link): follow it.
      target = y;
      frame = 0;
      placed = -1;
      return;
    }
    const next = y + (target - y) * EASE;
    const done = Math.abs(target - next) < 0.5;
    window.scrollTo({ top: done ? target : next, behavior: "instant" });
    placed = done ? -1 : window.scrollY;
    frame = done ? 0 : requestAnimationFrame(step);
  };

  window.addEventListener(
    "wheel",
    (event) => {
      if (event.defaultPrevented || event.ctrlKey || event.shiftKey || off()) return;
      if (Math.abs(event.deltaX) > Math.abs(event.deltaY)) return;
      if (scrollsItself(event.target, event.deltaY)) return;
      const unit = event.deltaMode === 1 ? 16 : event.deltaMode === 2 ? window.innerHeight : 1;
      event.preventDefault();
      if (!frame) target = window.scrollY;
      target = Math.max(0, Math.min(bottom(), target + event.deltaY * unit * DISTANCE));
      if (!frame) {
        placed = -1;
        frame = requestAnimationFrame(step);
      }
    },
    { passive: false },
  );
}
