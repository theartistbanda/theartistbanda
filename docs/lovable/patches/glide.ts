// Added by docs/lovable/patch.py (dipeshgurav.com): a gentle, lazy glide for mouse wheels and
// trackpads on every page (Dipesh, 20 Dec 2026). The page starts moving the moment you scroll, then
// drifts into place, and each scroll travels a little less far, so a fast flick can't jump past the
// story. Timed by the clock, not by screen frames, so 60 Hz and 120 Hz screens glide alike. Phones
// keep native touch scrolling. Off with "reduce motion", with the Motion button, inside anything that
// scrolls by itself, and while a dialog holds the page still. Keyboard, scrollbar and link scrolls
// are left alone.

const LAG = 320; // ms for the page to cover about two thirds of the way: higher is lazier
const DISTANCE = 0.75; // share of the browser's own distance for each scroll

let started = false;

export function startGlide() {
  if (started || typeof window === "undefined") return;
  started = true;
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
  let target = window.scrollY;
  let pos = window.scrollY; // the glide's own position, kept in fractions of a pixel
  let frame = 0;
  let last = 0;
  let placed = -1; // where the browser put the page after the glide's last move; -1 between glides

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

  const stop = () => {
    frame = 0;
    last = 0;
    placed = -1;
  };

  const step = (now: number) => {
    if (placed >= 0 && Math.abs(window.scrollY - placed) > 2) {
      // Something else moved the page (a key, the scrollbar, a link): follow it.
      target = pos = window.scrollY;
      stop();
      return;
    }
    const dt = last ? Math.min(64, now - last) : 16;
    last = now;
    pos += (target - pos) * (1 - Math.exp(-dt / LAG));
    const done = Math.abs(target - pos) < 0.5;
    if (done) pos = target;
    window.scrollTo({ top: pos, behavior: "instant" });
    if (done) stop();
    else {
      placed = window.scrollY;
      frame = requestAnimationFrame(step);
    }
  };

  window.addEventListener(
    "wheel",
    (event) => {
      if (event.defaultPrevented || event.ctrlKey || event.shiftKey || off()) return;
      if (Math.abs(event.deltaX) > Math.abs(event.deltaY)) return;
      if (scrollsItself(event.target, event.deltaY)) return;
      const unit = event.deltaMode === 1 ? 16 : event.deltaMode === 2 ? window.innerHeight : 1;
      event.preventDefault();
      if (!frame) target = pos = window.scrollY;
      target = Math.max(0, Math.min(bottom(), target + event.deltaY * unit * DISTANCE));
      if (!frame) frame = requestAnimationFrame(step);
    },
    { passive: false },
  );
}
