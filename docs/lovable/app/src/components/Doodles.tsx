// Hand-drawn doodles for the story. Decorative only.
export function SketchFilter() {
  return (
    <svg className="sketch-defs" aria-hidden="true" focusable="false">
      <filter id="boil" x="-5%" y="-5%" width="110%" height="110%">
        <feTurbulence type="fractalNoise" baseFrequency="0.018" numOctaves="2" seed="1" result="noise">
          <animate attributeName="seed" values="1;4;7;2;9" dur="1s" calcMode="discrete" repeatCount="indefinite" />
        </feTurbulence>
        <feDisplacementMap in="SourceGraphic" in2="noise" scale="4" />
      </filter>
    </svg>
  );
}

export function Sun() {
  return (
    <svg className="doodle doodle-sun boil" viewBox="0 0 120 100" aria-hidden="true">
      <path className="doodle-fill-sun" d="M48 40c6-9 22-8 26 2 4 11-4 22-15 21-11-1-17-13-11-23z" />
      <g className="doodle-line doodle-rays">
        <path d="M60 22l2-12M82 30l9-8M92 50l13 2M83 70l8 9M58 78l-1 12M36 68l-9 8M30 46l-13-3M38 28l-7-9" />
      </g>
    </svg>
  );
}

export function Football() {
  return (
    <svg className="doodle doodle-football" viewBox="0 0 80 80" aria-hidden="true">
      <g className="boil">
        <path className="doodle-line doodle-fill-paper" d="M40 8c18-1 33 14 32 32-1 17-15 32-33 31C22 70 8 56 9 39 9 22 23 9 40 8z" />
        <path className="doodle-fill-ink" d="M40 28l11 8-4 13H33l-4-13z" />
        <path className="doodle-line" d="M40 28V10M51 36l18-6M47 49l11 16M33 49L22 65M29 36l-18-6" />
      </g>
    </svg>
  );
}

export function CarRoad() {
  return (
    <div className="doodle-road" aria-hidden="true">
      <svg className="doodle doodle-car" viewBox="0 0 120 60">
        <g className="boil">
          <path className="doodle-line doodle-fill-car" d="M8 40c-1-8 3-12 12-13l10-13c2-3 5-4 9-4h26c5 0 8 2 11 5l11 12c12 1 20 4 21 13 0 4-2 6-6 6H13c-3 0-5-2-5-6z" />
          <path className="doodle-line" d="M36 27l7-11h12v11zM61 16h10l9 11H61z" />
          <path className="doodle-line doodle-fill-paper" d="M30 37a9 9 0 1 1 0 18 9 9 0 0 1 0-18zM86 37a9 9 0 1 1 0 18 9 9 0 0 1 0-18z" />
        </g>
      </svg>
      <svg className="doodle doodle-road-line boil" viewBox="0 0 600 14" preserveAspectRatio="none">
        <path className="doodle-line" d="M4 8c60-4 110 3 180 0s150-4 220-1 130 3 192 0" />
      </svg>
    </div>
  );
}

export function Flowers() {
  return (
    <svg className="doodle doodle-flowers boil" viewBox="0 0 260 50" aria-hidden="true">
      <path className="doodle-line" d="M4 44c40-3 90 2 130-1s80 2 122-1" />
      {[30, 80, 130, 180, 230].map((x, i) => (
        <g key={x}>
          <path className="doodle-line" d={`M${x} 43c1-8-1-14 1-22`} />
          <path className={i % 2 ? "doodle-fill-sun doodle-line" : "doodle-fill-sky doodle-line"} d={`M${x + 1} 8c5-3 10 2 7 7 5 2 3 9-3 8-2 5-9 4-9-1-6 0-8-7-3-9-2-5 5-9 8-5z`} />
        </g>
      ))}
    </svg>
  );
}

export function Star() {
  return (
    <svg className="doodle doodle-star boil" viewBox="0 0 50 50" aria-hidden="true">
      <path className="doodle-line doodle-fill-sky" d="M25 5l5 13 14 1-10 10 3 14-12-7-12 8 3-15L6 20l14-2z" />
    </svg>
  );
}
