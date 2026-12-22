import { publications } from "../data/publications";

const norm = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, "");

// Returns "First author" (or "Sole author") only; other positions are deliberately not labelled.
export default function authorPosition(title: string): string | undefined {
  const pub = publications.find((p) => norm(p.title) === norm(title));
  if (!pub) return undefined;
  const authors = pub.authors.split(/\.,\s+/).filter((a) => !a.startsWith("et al"));
  const index = authors.findIndex((a) => a.startsWith("Castner"));
  if (index < 0) return undefined;
  if (authors.length === 1) return "Sole author";
  return index === 0 ? "First author" : undefined;
}
