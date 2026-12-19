import { useRef, useState, type PointerEvent } from "react";

// A full-size case study image (Dipesh, 19 Dec 2026). On phones it fills the screen: pinch or
// double-tap to zoom, drag to pan. Wider screens keep the scrolling box, so these gestures only
// run up to 760px wide.
type View = { scale: number; x: number; y: number };
type Point = { x: number; y: number };
const MAX_SCALE = 5;
const DOUBLE_TAP_SCALE = 2.5;
const PHONE = "(max-width: 760px)";

export function ZoomImage({ src, alt, width, height }: { src: string; alt: string; width?: number; height?: number }) {
  const stage = useRef<HTMLDivElement>(null);
  const image = useRef<HTMLImageElement>(null);
  const pointers = useRef(new Map<number, Point>());
  const gesture = useRef<{ view: View; points: Point[] } | null>(null);
  const current = useRef<View>({ scale: 1, x: 0, y: 0 });
  const lastTap = useRef(0);
  const [view, setView] = useState<View>(current.current);

  const show = (next: View) => {
    const box = stage.current;
    const img = image.current;
    const scale = Math.min(MAX_SCALE, Math.max(1, next.scale));
    let { x, y } = next;
    if (box && img) {
      const maxX = Math.max(0, (img.offsetWidth * scale - box.clientWidth) / 2);
      const maxY = Math.max(0, (img.offsetHeight * scale - box.clientHeight) / 2);
      x = Math.min(maxX, Math.max(-maxX, x));
      y = Math.min(maxY, Math.max(-maxY, y));
    }
    current.current = scale === 1 ? { scale: 1, x: 0, y: 0 } : { scale, x, y };
    setView(current.current);
  };

  // A point on the screen, measured from the centre of the stage.
  const local = (event: { clientX: number; clientY: number }): Point => {
    const box = stage.current?.getBoundingClientRect();
    return box ? { x: event.clientX - box.left - box.width / 2, y: event.clientY - box.top - box.height / 2 } : { x: 0, y: 0 };
  };

  const begin = () => {
    gesture.current = pointers.current.size ? { view: current.current, points: [...pointers.current.values()] } : null;
  };

  const down = (event: PointerEvent<HTMLDivElement>) => {
    if (!window.matchMedia(PHONE).matches) return;
    event.currentTarget.setPointerCapture(event.pointerId);
    const point = local(event);
    pointers.current.set(event.pointerId, point);
    if (pointers.current.size === 1) {
      const now = Date.now();
      if (now - lastTap.current < 300) {
        lastTap.current = 0;
        const { scale, x, y } = current.current;
        if (scale > 1) show({ scale: 1, x: 0, y: 0 });
        else show({ scale: DOUBLE_TAP_SCALE, x: point.x - (DOUBLE_TAP_SCALE * (point.x - x)) / scale, y: point.y - (DOUBLE_TAP_SCALE * (point.y - y)) / scale });
      } else lastTap.current = now;
    }
    begin();
  };

  const move = (event: PointerEvent<HTMLDivElement>) => {
    if (!pointers.current.has(event.pointerId) || !gesture.current) return;
    pointers.current.set(event.pointerId, local(event));
    const { view: start, points } = gesture.current;
    const now = [...pointers.current.values()];
    if (now.length >= 2 && points.length >= 2) {
      // Pinch: the spot under the fingers stays under the fingers.
      const mid = (a: Point, b: Point) => ({ x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 });
      const gap = (a: Point, b: Point) => Math.hypot(a.x - b.x, a.y - b.y) || 1;
      const from = mid(points[0], points[1]);
      const to = mid(now[0], now[1]);
      const scale = Math.min(MAX_SCALE, Math.max(1, start.scale * (gap(now[0], now[1]) / gap(points[0], points[1]))));
      show({ scale, x: to.x - (scale * (from.x - start.x)) / start.scale, y: to.y - (scale * (from.y - start.y)) / start.scale });
    } else if (now.length === 1 && start.scale > 1) {
      show({ scale: start.scale, x: start.x + now[0].x - points[0].x, y: start.y + now[0].y - points[0].y });
    }
  };

  const up = (event: PointerEvent<HTMLDivElement>) => {
    if (!pointers.current.delete(event.pointerId)) return;
    begin();
  };

  return (
    <div ref={stage} className="case-lightbox-scroll zoom-stage" data-zoomed={view.scale > 1 ? "" : undefined}
      onPointerDown={down} onPointerMove={move} onPointerUp={up} onPointerCancel={up}>
      <img ref={image} src={src} alt={alt} width={width} height={height} draggable={false}
        style={view.scale > 1 ? { transform: `translate(${view.x}px, ${view.y}px) scale(${view.scale})` } : undefined} />
    </div>
  );
}
