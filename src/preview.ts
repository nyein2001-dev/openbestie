/** Placeholder Bestie used only while the catalog has no real featured media. */
export const previewBestie = {
  isPreview: true,
  name: "Poe",
  summary: "a stylized bear mascot in a tall lemon paper cap, brass spectacles, a navy coat and a mint scarf",
  tint: "sky",
} as const;

export const previewWidths = [480, 720, 1200] as const;
export type PreviewView = "front" | "side" | "back";

export function previewAsset(file: string) {
  return `/preview/${file}?v=2`;
}

export function viewSrc(view: PreviewView, width: number, ext: "avif" | "webp") {
  return previewAsset(`${view}-${width}.${ext}`);
}

export function viewAlt(view: "Front" | "Side" | "Back") {
  return `${view} view of ${previewBestie.name}, ${previewBestie.summary}`;
}

export const heroClip = {
  poster: previewAsset("hero-poster.webp"),
  mp4: previewAsset("hero.mp4"),
  webm: previewAsset("hero.webm"),
  smallMp4: previewAsset("hero-small.mp4"),
  smallWebm: previewAsset("hero-small.webm"),
} as const;

export const previewScenes = [
  {
    id: "kitchen",
    label: "Sunny kitchen",
    poster: previewAsset("kitchen-poster.webp"),
    mp4: previewAsset("kitchen.mp4"),
    webm: previewAsset("kitchen.webm"),
  },
  {
    id: "city",
    label: "Neon street",
    poster: previewAsset("city-poster.webp"),
    mp4: previewAsset("city.mp4"),
    webm: previewAsset("city.webm"),
  },
  {
    id: "station",
    label: "Space station",
    poster: previewAsset("station-poster.webp"),
    mp4: previewAsset("station.mp4"),
    webm: previewAsset("station.webm"),
  },
] as const;

export const signatureTints = ["coral", "violet", "sky", "lemon", "rose", "lime"] as const;

export function signatureTint(slug: string) {
  let hash = 2166136261;
  for (const char of slug) hash = Math.imul(hash ^ char.charCodeAt(0), 16777619);
  return signatureTints[(hash >>> 0) % signatureTints.length];
}
