import type { CSSProperties } from "react";

// Birds crossing the mist and perspective-scaled currents. Decorative only.
// Coordinates are in the river painting's own pixels (1792 x 1008).
const birds = [
  { from: [1500, 400], to: [520, 250], size: 1, time: 46, delay: -4 },
  { from: [1560, 350], to: [600, 205], size: 0.8, time: 52, delay: -21 },
  { from: [1440, 330], to: [460, 215], size: 0.9, time: 49, delay: -36 },
  { from: [1620, 300], to: [700, 180], size: 0.7, time: 58, delay: -12 },
] as const;

const currents = [
  [220, 745], [640, 770], [1010, 755], [380, 820], [820, 850], [1180, 840], [120, 900], [560, 940], [1320, 910], [360, 970], [1040, 975], [40, 805],
] as const;

export function RiverLife() {
  return (
    <svg className="river-life" viewBox="0 0 1792 1008" preserveAspectRatio="none" aria-hidden="true" focusable="false">
      <defs>
        <filter id="stream-refraction" x="-5%" y="-5%" width="110%" height="110%" colorInterpolationFilters="sRGB">
          <feTurbulence type="fractalNoise" baseFrequency=".009 .055" numOctaves="2" seed="8" result="noise">
            <animate attributeName="baseFrequency" values=".009 .055;.011 .06;.009 .055" dur="19s" repeatCount="indefinite" />
          </feTurbulence>
          <feDisplacementMap in="SourceGraphic" in2="noise" scale="5" xChannelSelector="R" yChannelSelector="G" />
        </filter>
      </defs>
      {birds.map((bird, i) => (
        <g
          key={i}
          className="river-bird"
          style={{
            "--x0": `${bird.from[0]}px`, "--y0": `${bird.from[1]}px`,
            "--x1": `${bird.to[0]}px`, "--y1": `${bird.to[1]}px`,
            animationDuration: `${bird.time}s`, animationDelay: `${bird.delay}s`,
          } as CSSProperties}
        >
          <g transform={`scale(${bird.size})`}>
            <path className="river-wing wing-left" style={{ animationDelay: `${-i * 0.17}s` }} d="M0 0q-7-9-17-4" />
            <path className="river-wing wing-right" style={{ animationDelay: `${-i * 0.17}s` }} d="M0 0q7-9 17-4" />
          </g>
        </g>
      ))}
      {currents.map(([x, y], i) => (
        <g key={i} transform={`translate(${x} ${y})`}>
          <path className="river-current" style={{ "--drift": `${-70 - (y - 740) * .7}px`, "--fall": `${6 + (y - 740) * .08}px`, animationDelay: `${-i * 1.7}s`, animationDuration: `${12 + (i % 4) * 2}s`, strokeWidth: 0.6 + (y - 740) / 230 } as CSSProperties} d={`M0 0q${24 + (y - 740) * .15} -2 ${65 + (y - 740) * .35} 0`} />
        </g>
      ))}
    </svg>
  );
}
