// Case studies parked while their experience is reworked (Dipesh, 19 Dec 2026).
// Nothing links to them: not the homepage, the footers or "Next case study".
// To bring one back, remove it here and from PARKED in docs/lovable/prerender.py
// and check_output.py, then drop its redirect in vercel.json.
export const PARKED: ReadonlySet<string> = new Set([
  "/case-job-desk",
  "/case-pattern-desk",
  "/case-job-app-assistant",
]);
