import type { Animation } from "./types.ts";

/**
 * The plugins: every ./<slug>/index.ts is an animation, found by Vite (nothing to register by hand).
 * Loaded lazily, one chunk per animation: only what is hovered is downloaded.
 */
const modules = import.meta.glob<{ default: Animation }>("./*/index.ts");

/** "Badge / anchored label" -> "badge-anchored-label": name of a UI component -> name of its directory */
export const slug = (name: string) =>
  name
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

const path = (slug: string) => `./${slug}/index.ts`;

export const slugs = Object.keys(modules)
  .map((key) => key.split("/")[1])
  .sort();

export const has = (slug: string) => path(slug) in modules;

export async function load(slug: string): Promise<Animation> {
  const module = modules[path(slug)];
  if (!module) throw new Error(`no such animation: ${slug}`);
  return (await module()).default;
}
