import sizes from "./photo-sizes.json";

const files = import.meta.glob<string>("../assets/img/*.webp", { eager: true, import: "default", query: "?url" });

export type PhotoName = keyof typeof sizes;

export const photo = (name: PhotoName) => {
  const [width, height] = sizes[name];
  return { full: files[`../assets/img/${name}.webp`], small: files[`../assets/img/${name}-640.webp`], width, height };
};
