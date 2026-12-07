import markdownIt from "markdown-it";
import markdownItAnchor from "markdown-it-anchor";
import markdownItFootnote from "markdown-it-footnote";
import markdownItContainer from "markdown-it-container";
import { katex } from "@mdit/plugin-katex";
import syntaxHighlight from "@11ty/eleventy-plugin-syntaxhighlight";
import { feedPlugin } from "@11ty/eleventy-plugin-rss";
import fs from "node:fs";

// A paragraph that holds only an image becomes <figure>, and the image title becomes the caption:
//   ![alt text](diagram.png "Caption, which may use *Markdown* and $math$.")
function figures(md) {
  md.core.ruler.push("figures", (state) => {
    const t = state.tokens;
    for (let i = 1; i < t.length - 1; i++) {
      const kids = t[i].children;
      if (t[i].type !== "inline" || t[i - 1].type !== "paragraph_open" || t[i + 1].type !== "paragraph_close") continue;
      if (!kids || kids.length !== 1 || kids[0].type !== "image") continue;
      const img = kids[0];
      img.attrSet("loading", "lazy");
      t[i - 1].type = "figure_open"; t[i - 1].tag = "figure";
      t[i + 1].type = "figure_close"; t[i + 1].tag = "figure";
      const title = img.attrGet("title");
      if (title) {
        img.attrs = img.attrs.filter((a) => a[0] !== "title");
        const cap = new state.Token("html_inline", "", 0);
        cap.content = "<figcaption>" + md.renderInline(title, {}) + "</figcaption>";
        kids.push(cap);
      }
    }
  });
}

const site = JSON.parse(fs.readFileSync("src/_data/site.json", "utf8"));

export default function (eleventyConfig) {
  // Drafts (front matter `draft: true`) appear in `npm start` and `npm run preview`,
  // and are left out of `npm run build`, which is what GitHub Actions runs.
  const showDrafts =
    process.env.INCLUDE_DRAFTS === "1" || process.env.ELEVENTY_RUN_MODE === "serve";
  eleventyConfig.addPreprocessor("drafts", "*", (data) => {
    if (data.draft && !showDrafts) return false;
  });

  // Markdown: footnotes, heading anchors, figures from images, ::: note blocks,
  // and KaTeX rendered to HTML at build time (no math JavaScript in the browser).
  const md = markdownIt({ html: true, typographer: true })
    .use(markdownItFootnote)
    .use(markdownItAnchor, {
      level: [2, 3],
      permalink: markdownItAnchor.permalink.headerLink({ safariReaderFix: true }),
    })
    .use(figures)
    .use(markdownItContainer, "note")
    .use(markdownItContainer, "wide")
    .use(markdownItContainer, "aside")
    .use(katex, { throwOnError: false });
  // Footnote markers show a bare number; the sidenote script in post.njk places them in the margin.
  md.renderer.rules.footnote_caption = (tokens, idx) => {
    const n = Number(tokens[idx].meta.id + 1).toString();
    return tokens[idx].meta.subId > 0 ? `${n}:${tokens[idx].meta.subId}` : n;
  };
  eleventyConfig.setLibrary("md", md);

  eleventyConfig.addPlugin(syntaxHighlight);
  eleventyConfig.addPlugin(feedPlugin, {
    type: "atom",
    outputPath: "/feed.xml",
    collection: { name: "posts", limit: 20 },
    metadata: {
      language: "en",
      title: site.name,
      subtitle: site.description,
      base: site.url + "/",
      author: { name: site.name },
    },
  });

  eleventyConfig.addPassthroughCopy({ "src/assets": "assets" });
  eleventyConfig.addPassthroughCopy({ "node_modules/katex/dist/katex.min.css": "assets/katex/katex.min.css" });
  eleventyConfig.addPassthroughCopy({ "node_modules/katex/dist/fonts/*.woff2": "assets/katex/fonts" });
  // Images and other files that sit next to a post's index.md.
  eleventyConfig.addPassthroughCopy("src/blog/*/*.{png,jpg,jpeg,gif,svg,webp,mp4,pdf,js}");

  eleventyConfig.addCollection("posts", (api) =>
    api.getFilteredByGlob("src/blog/*/index.md").sort((a, b) => b.date - a.date)
  );

  eleventyConfig.addGlobalData("buildYear", new Date().getFullYear());

  eleventyConfig.addFilter("repoKey", (url) => (url.match(/github\.com\/([^/]+\/[^/#?]+)/) || [])[1]);
  eleventyConfig.addFilter("starCount", (n) => n >= 1000 ? (n / 1000).toFixed(n >= 10000 ? 0 : 1).replace(/\.0$/, "") + "k" : String(n));
  eleventyConfig.addFilter("isoDate", (d) => new Date(d).toISOString().slice(0, 10));
  eleventyConfig.addFilter("longDate", (d) =>
    new Date(d).toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric", timeZone: "UTC" })
  );
  eleventyConfig.addFilter("readingTime", (html) => {
    const words = String(html).replace(/<[^>]+>/g, " ").split(/\s+/).filter(Boolean).length;
    return Math.max(1, Math.round(words / 230)) + " min read";
  });
  return {
    dir: { input: "src", includes: "_includes", data: "_data", output: "_site" },
    // Markdown is not run through Nunjucks, so `{{` and `{%` in code and LaTeX stay literal.
    markdownTemplateEngine: false,
    htmlTemplateEngine: "njk",
  };
}
