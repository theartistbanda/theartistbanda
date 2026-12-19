import { useEffect, useRef, useState } from "react";
import { Volume2, VolumeX } from "lucide-react";
import { waterBrightness, waterVolume } from "./water-volume";

type Rig = { ctx: AudioContext; master: GainNode; low: BiquadFilterNode };

// A continuous, irregular stream bed with tiny bubbling details, not a periodic surf pulse.
function buildRig(): Rig {
  const ctx = new AudioContext();
  const length = ctx.sampleRate * 24;
  const buffer = ctx.createBuffer(2, length, ctx.sampleRate);
  for (let channel = 0; channel < 2; channel++) {
    const data = buffer.getChannelData(channel);
    let last = 0;
    let soft = 0;
    for (let i = 0; i < length; i++) {
      const white = Math.random() * 2 - 1;
      last = (last + 0.025 * white) / 1.025;
      soft += (white - soft) * 0.16;
      data[i] = last * 2.5 + soft * 0.22;
    }
    // Small damped, descending bubbles dispersed through the stream, never on a beat.
    for (let t = 0.2; t < 23.7; t += 0.09 + Math.random() * 0.38) {
      const start = Math.floor(t * ctx.sampleRate);
      const duration = 0.035 + Math.random() * 0.075;
      const frequency = 430 + Math.random() * 850;
      const level = 0.015 + Math.random() * 0.035;
      for (let j = 0; j < duration * ctx.sampleRate; j++) {
        const seconds = j / ctx.sampleRate;
        const index = start + j;
        if (index < length) data[index] = (data[index] ?? 0) + level * Math.sin(2 * Math.PI * frequency * (seconds - seconds * seconds * 2)) * Math.sin(Math.PI * seconds / duration) * Math.exp(-seconds * 45);
      }
    }
    // Match the loop boundary without a click.
    const seam = Math.floor(ctx.sampleRate * 0.08);
    for (let i = 0; i < seam; i++) {
      const blend = i / seam;
      data[length - seam + i] = (data[length - seam + i] ?? 0) * (1 - blend) + (data[i] ?? 0) * blend;
    }
  }
  const master = ctx.createGain();
  master.gain.value = 0;
  master.connect(ctx.destination);

  const flow = ctx.createBufferSource();
  flow.buffer = buffer;
  flow.loop = true;
  const low = ctx.createBiquadFilter();
  low.type = "lowpass";
  low.frequency.value = waterBrightness(0);
  low.Q.value = 0.5;
  const high = ctx.createBiquadFilter();
  high.type = "highpass";
  high.frequency.value = 110;
  flow.connect(high).connect(low).connect(master);

  flow.start();
  return { ctx, master, low };
}

// How close the visitor is to the river: 0 at the opening, 1 once the footer scene fills the view.
function riverProgress() {
  const river = document.querySelector(".river, .vista-footer");
  if (!river) return 0;
  const top = river.getBoundingClientRect().top + window.scrollY;
  const arrival = Math.max(1, top + river.clientHeight - window.innerHeight);
  return window.scrollY / arrival;
}

function follow(rig: Rig, subtle: boolean) {
  const progress = riverProgress();
  rig.master.gain.setTargetAtTime(waterVolume(progress, subtle), rig.ctx.currentTime, 0.25);
  rig.low.frequency.setTargetAtTime(waterBrightness(progress, subtle), rig.ctx.currentTime, 0.25);
}

export function WaterSound({ subtle = false }: { subtle?: boolean }) {
  const [on, setOn] = useState(true);
  const rig = useRef<Rig | null>(null);
  const wanted = useRef(true);

  const start = () => {
    if (!rig.current) rig.current = buildRig();
    const current = rig.current;
    void current.ctx.resume().catch(() => undefined);
    follow(current, subtle);
  };

  useEffect(() => {
    // On by default. Browsers hold sound back until the visitor first clicks, taps or presses a key,
    // so the river starts on load where allowed and otherwise on that first touch.
    wanted.current = true;
    start();
    const wake = () => { if (wanted.current) start(); };
    const events = ["pointerdown", "keydown", "touchend"] as const;
    events.forEach((name) => window.addEventListener(name, wake, { passive: true }));
    const followScenery = () => {
      const current = rig.current;
      if (wanted.current && current) follow(current, subtle);
    };
    window.addEventListener("scroll", followScenery, { passive: true });
    window.addEventListener("resize", followScenery);
    return () => {
      events.forEach((name) => window.removeEventListener(name, wake));
      window.removeEventListener("scroll", followScenery);
      window.removeEventListener("resize", followScenery);
      void rig.current?.ctx.close();
      rig.current = null;
    };
  }, [subtle]);

  const toggle = () => {
    if (on) {
      wanted.current = false;
      const current = rig.current;
      if (current) {
        current.master.gain.setTargetAtTime(0, current.ctx.currentTime, 0.15);
        window.setTimeout(() => { if (!wanted.current && rig.current === current) void current.ctx.suspend(); }, 600);
      }
      setOn(false);
      return;
    }
    wanted.current = true;
    start();
    setOn(true);
  };

  return (
    <button type="button" className="water-toggle" onClick={toggle} aria-pressed={on}>
      {on ? <Volume2 size={15} aria-hidden="true" /> : <VolumeX size={15} aria-hidden="true" />}
      <span>Water sound: {on ? "on" : "off"}</span>
    </button>
  );
}
