// Every post lives in its own folder: src/blog/<slug>/index.md, with its images next to it.
// The post is published at /blog/<slug>/. The blog index page (src/blog/index.njk) keeps its own permalink.
export default {
  layout: "post.njk",
  eleventyComputed: {
    permalink: (data) =>
      data.page.inputPath.endsWith("/index.md") ? `/blog/${data.page.fileSlug}/` : data.permalink,
  },
};
