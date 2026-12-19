// Progress runs from the opening (0) to the river footer filling the view (1).
// Loudness rises evenly to the ear (equal steps in decibels), from 25% to the 40% maximum.
const FAR = 0.25;
const NEAR = 0.4;

function clamp(progress: number): number {
  return Math.max(0, Math.min(1, progress));
}

export function waterVolume(progress: number, subtle = false): number {
  return subtle ? FAR : FAR * Math.pow(NEAR / FAR, clamp(progress));
}

// A far-off stream is muffled; its bright splashing detail only arrives up close.
export function waterBrightness(progress: number, subtle = false): number {
  return subtle ? 380 : 380 * Math.pow(3200 / 380, clamp(progress));
}
