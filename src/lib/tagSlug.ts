// URL-safe version of a tag, e.g. "Deep Learning/Machine Learning" -> "deep-learning-machine-learning"
export default function tagSlug(tag: string) {
  return tag
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}
