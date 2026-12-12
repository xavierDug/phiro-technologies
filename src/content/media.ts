/**
 * Pixel sizes of the work captures in /public, so a frame can be drawn at
 * each picture's own proportions instead of cropping it to a fixed box.
 * Re-measure when a capture is replaced.
 */
const SIZES: Record<string, readonly [number, number]> = {
  "/work/garageops-dashboard.webp": [1600, 800],
  "/work/garageops-mobile.webp": [400, 812],
  "/work/garageops-report.webp": [1600, 966],
  "/work/garageops-visit.webp": [1200, 750],
  "/work/members-fiche.webp": [1120, 687],
  "/work/members-hero.webp": [2000, 1000],
  "/work/members-horaire.webp": [1190, 758],
  "/work/members-paiements.webp": [1120, 570],
  "/work/members-portal-checkin.webp": [520, 1133],
  "/work/och-planner-store.webp": [1600, 1000],
  "/work/ot13-mobile.webp": [520, 1125],
  "/work/ot13-site.webp": [1600, 1000],
  "/work/soudure-launch.webp": [1600, 906],
  "/CNMustang.png": [1600, 877],
};

/** Width and height of a capture; 16:10 when it has not been measured. */
export function mediaSize(src: string): { width: number; height: number } {
  const [width, height] = SIZES[src] ?? [1600, 1000];
  return { width, height };
}
