# catsnur.github.io

Personal academic portfolio of Dr. Nora Castner, live at <https://catsnur.github.io>. Built with [Astro](https://astro.build) 4, Tailwind CSS and DaisyUI, based on the [Astrofy](https://github.com/manuelernestog/astrofy) template.

## Sections

| Page | Source |
| --- | --- |
| Home | `src/pages/index.astro` |
| Notable publications and the full publications list | `src/pages/blog/[...page].astro` |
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

- **Notable publications:** add a Markdown file to `src/content/blog/`. The frontmatter fields are `title`, `description`, `pubDate`, `heroImage`, `badge` and `tags` (see `src/content/config.ts`).
- **Full publications list:** add an entry to `src/data/publications.ts`, grouped by year. Each entry has `title`, `authors`, `venue`, `year`, an optional `url` and a `type` (Journal, Conference, Workshop, Preprint or Thesis). "Castner, N." is bolded automatically.
- **Projects:** edit the cards in `src/pages/projects.astro` and the "Current Projects" cards in `src/pages/index.astro`. Tags link to the blog tag pages only when the card's `url` starts with `/blog/`.
- **Scanpath taxonomy page:** the text and references live in `src/data/scanpath-taxonomy.md` and the figure in `public/scanpath_taxonomy.png`.
- **CV:** edit `src/pages/cv.astro`. Timeline entries use `src/components/cv/TimeLine.astro`.
- **Site title and description:** `src/config.ts`.
- **Images:** put them in `public/` and reference them as `/filename.ext`.

## Deployment

Pushing to `main` runs `.github/workflows/deploy.yml`, which builds the site with the `withastro/action` using npm and publishes it to GitHub Pages.

Dependencies are locked in `package-lock.json`, and `@astrojs/sitemap` is pinned to `3.6.0` because newer versions need a newer Astro. Run `npm install` after changing `package.json` and commit the updated lockfile.
