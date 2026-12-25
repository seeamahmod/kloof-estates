import sizes from "./photo-sizes.json";

const files = import.meta.glob<string>("../assets/img/*.webp", { eager: true, import: "default", query: "?url" });

export type PhotoName = keyof typeof sizes;

/** Photos whose main object sits away from the middle, and would be cut by a wide frame. */
export const focus: Partial<Record<PhotoName, string>> = {
  "bedroom-linen": "50% 80%",
  "bedroom-walnut": "50% 100%",
  "camps-bay": "50% 8%",
  cantilever: "14% 50%",
  "fireside-books": "50% 90%",
  "fresnaye-villa": "50% 6%",
  "llandudno-boulders": "50% 12%",
  "sea-point-veranda": "50% 92%",
};

export const photo = (name: PhotoName) => {
  const [width, height] = sizes[name];
  return { full: files[`../assets/img/${name}.webp`], small: files[`../assets/img/${name}-640.webp`], width, height };
};
