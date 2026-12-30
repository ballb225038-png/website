// Posts in "My Experiences with God": their own dark, devotional design and address.
export default {
  layout: "layouts/divine-post.njk",
  theme: "divine",
  eleventyComputed: {
    permalink: (data) =>
      data.draft && !process.env.PREVIEW ? false : `/my-experiences-with-god/${data.page.fileSlug}/`,
  },
};
