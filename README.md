# catsnur.github.io

Personal academic portfolio of Dr. Nora Castner, live at <https://catsnur.github.io>. Built with [Astro](https://astro.build) 4, Tailwind CSS and DaisyUI, based on the [Astrofy](https://github.com/manuelernestog/astrofy) template.

## Sections

| Page | Source |
| --- | --- |
| Home | `src/pages/index.astro` |
| Notable publications and the full publications list | `src/pages/publications/[...page].astro` |
| Projects | `src/pages/projects.astro` |
| Scanpath taxonomy (dissertation chapter) | `src/pages/projects/scanpath-taxonomy.astro` |
| CV | `src/pages/cv.astro` |
| Contact | `src/pages/contact.astro` |

## Development

Requires Node.js 20 or newer. **Use npm only** (not pnpm or yarn): `npm install` refuses to run under other package managers, and the lockfile is `package-lock.json`. In WebStorm, set the package manager to npm under Settings, Languages & Frameworks, Node.js.

**Do not run `npm update`, `npm install <pkg>@latest` or `npx npm-check-updates`.** The site is on Astro 4, and Astro 6 and newer need a content collections migration and Node 22 or newer, which would break the build. Add new packages with `npm install <package>`, then run `npm run build` before pushing.

```sh
npm install
npm run dev      # local server at http://localhost:4321
npm run build    # static build into dist/
npm run preview  # preview the build
```

## Updating content

- **Notable publications:** add a Markdown file to `src/content/blog/`. The frontmatter fields are `title`, `description`, `pubDate`, `heroImage`, `tags` and an optional `featuredOrder` (1 pins it to the top of the list). Badges are read from the matching entry in `src/data/publications.ts`, so keep the titles the same.
- **Full publications list:** add an entry to `src/data/publications.ts`, grouped by year. Each entry has `title`, `authors`, `venue`, `year`, an optional `url` and a `type` (Journal, Full conference paper, Short paper, Poster, Workshop paper, Preprint or Thesis). "Castner, N." is bolded automatically.
- **Badges:** only four kinds are used: Best Paper, First author, Dataset and Code. "First author" is added automatically from the author list; add `badges: ["Best Paper" | "Dataset" | "Code"]` to an entry in `src/data/publications.ts` for the others. The `badge` frontmatter field in blog posts is no longer shown.
- **Project pages:** add an entry to `src/data/projects.ts` (slug, description, related publication titles, public repos), then point the card's `url` at `/projects/<slug>`.
- **Projects:** edit the cards in `src/pages/projects.astro` and the "Current Projects" cards in `src/pages/index.astro`. Pass `links={[{ label, href }]}` to add extra buttons (for example a code link) and `tagLinks` to turn tags into links to `/publications/tag/<tag>`.
- **Scanpath taxonomy page:** the text and references live in `src/data/scanpath-taxonomy.md` and the figure in `public/scanpath_taxonomy.png`.
- **CV:** edit `src/pages/cv.astro`. Timeline entries use `src/components/cv/TimeLine.astro`.
- **Site title and description:** `src/config.ts`.
- **Images:** put them in `public/` and reference them as `/filename.ext`.

## Deployment

Pushing to `main` runs `.github/workflows/deploy.yml`, which builds the site with the `withastro/action` using npm and publishes it to GitHub Pages.

Dependencies are locked in `package-lock.json`, and `@astrojs/sitemap` is pinned to `3.6.0` because newer versions need a newer Astro. Run `npm install` after changing `package.json` and commit the updated lockfile.
