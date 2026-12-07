# quentin-anthony.github.io

Source for [quentin-anthony.github.io](https://quentin-anthony.github.io). [Eleventy](https://www.11ty.dev) builds the site from Markdown and JSON, and a GitHub Actions workflow publishes it to GitHub Pages on every push to `master`. The only JavaScript on the built pages is the light/dark toggle. KaTeX renders math to HTML at build time, and Prism highlights code at build time.

## Files

| Path | Contents |
| --- | --- |
| `src/_data/site.json` | Name, profile links, the Google Scholar link, and the site URL |
| `src/_data/selected.json` | "Selected papers" on the home page. Each entry's `doodle` points to its picture. |
| `src/assets/doodles/` | The Paint-style picture beside each selected paper. Replace any of them with your own drawing (PNG or SVG, 3:2) and update `doodle` in `selected.json`. |
| `tools/make_doodles.py` | Draws the doodles in `src/assets/doodles/`. Rerunning it overwrites them. |
| `src/_data/elsewhere.json` | "Technical Writing", "Code", and "Talks and podcasts" on the home page. A writing entry with a `doodle` is shown first, with its picture. In `appearances`, `kind` is `talk` or `podcast`, `video: true` adds a "video" tag, and `youtube` (a video ID) shows its thumbnail on hover. |
| `src/_data/stars.js` | Fetches GitHub star counts for the Code repos each time the site builds. If GitHub can't be reached, the counts are left out. |
| `src/index.njk` | Home page layout and the one-line description |
| `src/blog/<slug>/index.md` | One blog post, with its images in the same folder |
| `src/blog/index.njk` | The `/blog/` page, which lists post titles or shows "Coming soon." |
| `post-template/` | A sample post that uses every supported element. It sits outside `src/`, so it is never published. |
| `src/assets/style.css` | All styles. The color variables at the top set both themes. |
| `src/_includes/` | Page and post layouts |
| `.github/workflows/deploy.yml` | Build and deploy |

## Deployment

GitHub Pages builds from the Deploy workflow (Settings → Pages → Source: "GitHub Actions"). The previous al-folio site is kept in the `al-folio-archive` branch.

## Writing a post

1. Copy `post-template/` to `src/blog/<slug>/`. The slug becomes the URL: `/blog/<slug>/`.
2. Edit the front matter in `index.md`: `title`, `date`, and a one-sentence `description` for link previews. Leave `draft: true` while writing.
3. Run `npm start` and open http://localhost:8080. The page reloads on every save, and drafts are visible.
4. Delete the `draft: true` line and push to publish.

The template shows every element in use. In short:

- Math: `$x$` inline and `$$ ... $$` on its own lines. Pages without math do not load the KaTeX stylesheet.
- Diagrams: inline `<svg class="fig">` inside `<figure>` can use `currentColor`, `var(--link)`, and `var(--sub)` so it follows the light and dark themes. Add `diagram` to the class to keep its labels readable on phones.
- Figures: a paragraph that contains only an image becomes a figure, and the quoted title becomes the caption: `![alt text](diagram.png "Caption.")`. Put the image file next to `index.md`.
- Wide figures and tables: wrap them in `::: wide` and `:::` to extend past the text column on large screens.
- Notes: wrap text in `::: note` and `:::` for a boxed note, or `::: aside` and `:::` for a long parenthetical set off with a left rule.
- Footnotes: `text[^name]` and, at the end of the post, `[^name]: Footnote text.` On screens 1280px and wider, each note shows in the right margin beside its marker. On narrower screens, tapping the marker opens the note under its paragraph, and the full list stays at the bottom.
- Code: fenced blocks with a language, for example ` ```python `.
- Headings: `##` and `###` headings get anchor links automatically.

## Updating work, talks, and links

Edit the JSON files in `src/_data/`. Entries appear in the order they are listed. "All papers" links to Google Scholar.

## Commands

| Command | Result |
| --- | --- |
| `npm install` | Installs Eleventy and the Markdown plugins (Node 20 or newer) |
| `npm start` | Serves the site at http://localhost:8080 with drafts, and rebuilds on save |
| `npm run build` | Builds the published site into `_site/`, without drafts |
| `npm run preview` | Builds into `_site/` with drafts |

## Redirects

`/publications/` and `/papers/` redirect to Google Scholar, and `/cv/` redirects to the home page, so links to the old al-folio pages keep working. Add entries to the list in `src/redirects.njk` for other moved pages.
