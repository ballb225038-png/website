// Settings shared by every blog post. Nothing to edit here.
export default {
  layout: "layouts/post.njk",
  eleventyComputed: {
    permalink: (data) =>
      data.draft && !process.env.PREVIEW ? false : `/blog/${data.page.fileSlug}/`,
  },
};
