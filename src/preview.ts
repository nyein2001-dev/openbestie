/** Placeholder Bestie used only while the catalog has no real featured media. */
export const previewBestie = {
  isPreview: true,
  name: "Poe",
  summary: "a stylized bear mascot in a tall lemon paper cap, brass spectacles, a navy coat and a mint scarf",
  tint: "lemon",
} as const;

export const previewWidths = [480, 720, 1200] as const;
export type PreviewView = "front" | "side" | "back";

export function viewSrc(view: PreviewView, width: number, ext: "avif" | "webp") {
  return `/preview/${view}-${width}.${ext}`;
}

export function viewAlt(view: "Front" | "Side" | "Back") {
  return `${view} view of ${previewBestie.name}, ${previewBestie.summary}`;
}

export const heroClip = {
  poster: "/preview/hero-poster.webp",
  mp4: "/preview/hero.mp4",
  webm: "/preview/hero.webm",
} as const;

export const previewScenes = [
  {
    id: "kitchen",
    label: "Sunny kitchen",
    poster: "/preview/kitchen-poster.webp",
    mp4: "/preview/kitchen.mp4",
    webm: "/preview/kitchen.webm",
  },
  {
    id: "city",
    label: "Neon street",
    poster: "/preview/city-poster.webp",
    mp4: "/preview/city.mp4",
    webm: "/preview/city.webm",
  },
  {
    id: "station",
    label: "Space station",
    poster: "/preview/station-poster.webp",
    mp4: "/preview/station.mp4",
    webm: "/preview/station.webm",
  },
] as const;

export const signatureTints = ["coral", "violet", "sky", "lemon", "rose", "lime"] as const;

export function signatureTint(slug: string) {
  let hash = 2166136261;
  for (const char of slug) hash = Math.imul(hash ^ char.charCodeAt(0), 16777619);
  return signatureTints[(hash >>> 0) % signatureTints.length];
}
