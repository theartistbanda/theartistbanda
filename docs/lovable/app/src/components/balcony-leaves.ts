import l1 from "@/assets/balcony-leaf-l1.webp.asset.json";
import l2 from "@/assets/balcony-leaf-l2.webp.asset.json";
import l3 from "@/assets/balcony-leaf-l3.webp.asset.json";
import l4 from "@/assets/balcony-leaf-l4.webp.asset.json";
import l5 from "@/assets/balcony-leaf-l5.webp.asset.json";
import l6 from "@/assets/balcony-leaf-l6.webp.asset.json";
import r1 from "@/assets/balcony-leaf-r1.webp.asset.json";
import r2 from "@/assets/balcony-leaf-r2.webp.asset.json";
import r3 from "@/assets/balcony-leaf-r3.webp.asset.json";
import r4 from "@/assets/balcony-leaf-r4.webp.asset.json";
import r5 from "@/assets/balcony-leaf-r5.webp.asset.json";
import r6 from "@/assets/balcony-leaf-r6.webp.asset.json";
import r7 from "@/assets/balcony-leaf-r7.webp.asset.json";
import r8 from "@/assets/balcony-leaf-r8.webp.asset.json";
import r9 from "@/assets/balcony-leaf-r9.webp.asset.json";

// A few leaves at the ends of the branches, cut from the still foliage so only they catch the wind.
// Positions are percentages of the 1792×1008 balcony painting; origin is where the leaf meets its stem.
export const balconyLeaves = [
  { src: l1.url, width: 85, height: 72, left: 27.065, top: 3.968, size: 4.743, origin: "17.6% 22.2%", sway: 2.6, duration: 4.6, delay: -0.0 },
  { src: l2.url, width: 88, height: 90, left: 21.763, top: 13.889, size: 4.911, origin: "43.2% 14.4%", sway: 3.2, duration: 3.8, delay: -0.83 },
  { src: l3.url, width: 77, height: 70, left: 19.252, top: 25.397, size: 4.297, origin: "74.0% 18.6%", sway: 3.6, duration: 5.2, delay: -1.66 },
  { src: l4.url, width: 74, height: 90, left: 17.746, top: 31.349, size: 4.129, origin: "59.5% 16.7%", sway: 4, duration: 4.1, delay: -2.49 },
  { src: l5.url, width: 73, height: 87, left: 13.783, top: 34.524, size: 4.074, origin: "20.5% 54.0%", sway: 2.4, duration: 5.6, delay: -3.32 },
  { src: l6.url, width: 76, height: 74, left: 16.741, top: 43.849, size: 4.241, origin: "23.7% 31.1%", sway: 3.4, duration: 3.6, delay: -0.55 },
  { src: r1.url, width: 74, height: 78, left: 38.951, top: 3.77, size: 4.129, origin: "32.4% 19.2%", sway: 3, duration: 4.9, delay: -0.08 },
  { src: r2.url, width: 67, height: 73, left: 47.712, top: 18.353, size: 3.739, origin: "64.2% 20.5%", sway: 3.8, duration: 3.9, delay: -1.91 },
  { src: r3.url, width: 70, height: 86, left: 49.944, top: 13.492, size: 3.906, origin: "25.7% 17.4%", sway: 2.8, duration: 5.4, delay: -1.24 },
  { src: r4.url, width: 74, height: 96, left: 62.5, top: 21.825, size: 4.129, origin: "37.8% 16.7%", sway: 3.6, duration: 4.3, delay: -3.17 },
  { src: r5.url, width: 85, height: 116, left: 68.917, top: 18.849, size: 4.743, origin: "41.2% 13.8%", sway: 2.6, duration: 5.8, delay: -2.5 },
  { src: r6.url, width: 94, height: 76, left: 74.777, top: 21.825, size: 5.246, origin: "78.7% 34.2%", sway: 2.8, duration: 4.0, delay: -1.13 },
  { src: r7.url, width: 72, height: 75, left: 79.799, top: 38.194, size: 4.018, origin: "34.7% 20.0%", sway: 4, duration: 3.7, delay: -2.56 },
  { src: r8.url, width: 96, height: 84, left: 82.031, top: 44.643, size: 5.357, origin: "67.7% 33.3%", sway: 3, duration: 5.1, delay: -0.59 },
  { src: r9.url, width: 86, height: 84, left: 83.147, top: 50.992, size: 4.799, origin: "58.1% 16.7%", sway: 3.4, duration: 4.4, delay: -2.82 },
] as const;
