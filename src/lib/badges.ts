import { publications } from "../data/publications";
import type { Publication } from "../data/publications";

const norm = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, "");

export type BadgeKind = "Best Paper" | "First author" | "Dataset" | "Code";

export const badgeTone: Record<BadgeKind, string> = {
  "Best Paper": "accent",
  "First author": "violet",
  Dataset: "quiet",
  Code: "quiet",
};

export function isFirstAuthor(pub: Publication): boolean {
  const authors = pub.authors.split(/\.,\s+/).filter((a) => !a.startsWith("et al"));
  return authors.findIndex((a) => a.startsWith("Castner")) === 0;
}

export function badgesFor(pub: Publication): BadgeKind[] {
  return [...(pub.badges ?? []), ...(isFirstAuthor(pub) ? (["First author"] as const) : [])];
}

// Looks a paper up by title; used by cards built from the Markdown posts.
export function badgesForTitle(title: string): BadgeKind[] {
  const pub = publications.find((p) => norm(p.title) === norm(title));
  return pub ? badgesFor(pub) : [];
}
