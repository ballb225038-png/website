// Eleventy configuration for sanjaysenthilnathan.com
// You rarely need to touch this file. Content lives in src/_data and src/posts.
import markdownIt from "markdown-it";

const PREVIEW = !!process.env.PREVIEW;

const md = markdownIt({ html: true, linkify: true, typographer: true });

// Links and pictures inside posts.
// Links to other websites open in a new tab, without giving that site access to this page.
// Pictures load lazily, so long posts stay fast.
const SITE_HOST = /^https?:\/\/(www\.)?sanjaysenthilnathan\.com(\/|$)/i;
const renderToken = (tokens, idx, options, env, self) => self.renderToken(tokens, idx, options);
const linkOpen = md.renderer.rules.link_open || renderToken;
md.renderer.rules.link_open = (tokens, idx, options, env, self) => {
  const href = tokens[idx].attrGet("href") || "";
  if (/^https?:\/\//i.test(href) && !SITE_HOST.test(href)) {
    tokens[idx].attrSet("target", "_blank");
    tokens[idx].attrSet("rel", "noopener noreferrer");
  }
  return linkOpen(tokens, idx, options, env, self);
};
const imageRule = md.renderer.rules.image;
md.renderer.rules.image = (tokens, idx, options, env, self) => {
  tokens[idx].attrSet("loading", "lazy");
  tokens[idx].attrSet("decoding", "async");
  return imageRule(tokens, idx, options, env, self);
};

// Inside a post: a picture on its own line becomes a figure (its title becomes the caption),
// and a YouTube or X link on its own line becomes an embedded video or post.
const YT_URL = /^https?:\/\/(?:www\.|m\.)?(?:youtube\.com\/(?:watch\?(?:[^#\s]*&)?v=|shorts\/|live\/|embed\/)|youtu\.be\/)([A-Za-z0-9_-]{11})/;
const X_URL = /^https?:\/\/(?:www\.|mobile\.)?(?:x|twitter)\.com\/[A-Za-z0-9_]{1,15}\/status\/\d+/;
const ytEmbed = (id) =>
  `<div class="video-embed"><a class="yt" href="https://www.youtube.com/watch?v=${id}" target="_blank" rel="noopener" data-id="${id}" aria-label="Play video">` +
  (PREVIEW
    ? `<span class="yt-ph" aria-hidden="true">Video</span>`
    : `<img src="https://i.ytimg.com/vi/${id}/hqdefault.jpg" alt="" loading="lazy" decoding="async">`) +
  `<span class="play"><svg width="26" height="26" viewBox="0 0 24 24" aria-hidden="true"><path d="M7 4.5v15l13-7.5z"/></svg></span></a></div>`;
function enhancePost(html, light) {
  return html
    .replace(/<p>\s*(<img\b[^>]*>)\s*<\/p>/g, (m, img) => {
      const t = img.match(/\stitle="([^"]*)"/);
      return `<figure class="post-fig">${img}${t && t[1] ? `<figcaption>${t[1]}</figcaption>` : ""}</figure>`;
    })
    .replace(/<p>\s*<a href="([^"]+)"[^>]*>[^<]*<\/a>\s*<\/p>/g, (m, href) => {
      const url = href.replace(/&amp;/g, "&");
      const y = url.match(YT_URL);
      if (y) return ytEmbed(y[1]);
      if (X_URL.test(url))
        return `<blockquote class="twitter-tweet" data-dnt="true"${light ? "" : ' data-theme="dark"'}><a href="${href}" target="_blank" rel="noopener noreferrer">View this post on X</a></blockquote>`;
      return m;
    });
}

const slug = (s) =>
  String(s || "")
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/&/g, " and ")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");

const toDate = (d) => {
  if (!d) return null;
  if (d instanceof Date) return d;
  const s = String(d);
  // "2026-10-17" -> treat as a calendar date (UTC midnight)
  if (/^\d{4}-\d{2}-\d{2}$/.test(s)) return new Date(s + "T00:00:00Z");
  const x = new Date(s);
  return isNaN(x) ? null : x;
};

const fmt = (d, style = "long") => {
  const date = toDate(d);
  if (!date) return "";
  const opts = {
    long: { day: "numeric", month: "long", year: "numeric" },
    short: { day: "numeric", month: "short", year: "numeric" },
    month: { month: "long", year: "numeric" },
    mon: { month: "short", year: "numeric" },
    monthOnly: { month: "long" },
    year: { year: "numeric" },
  }[style];
  if (style === "iso") return date.toISOString().slice(0, 10);
  return new Intl.DateTimeFormat("en-GB", { ...opts, timeZone: "UTC" }).format(date);
};

const visiblePosts = (api) =>
  api
    .getFilteredByGlob("src/posts/*.md")
    .filter((p) => PREVIEW || !p.data.draft)
    .sort((a, b) => b.date - a.date);

// My Experiences with God: a separate set of posts with its own dark, devotional design
const visibleSpirit = (api) =>
  api
    .getFilteredByGlob("src/spirituality/*.md")
    .filter((p) => PREVIEW || !p.data.draft)
    .sort((a, b) => b.date - a.date);

// Make every internal link relative, so the site works on any address
// (your domain, a GitHub preview address, or a local folder).
function relativize(html, pageUrl) {
  const dir = pageUrl.endsWith("/") ? pageUrl : pageUrl.slice(0, pageUrl.lastIndexOf("/") + 1);
  const depth = dir.split("/").filter(Boolean).length;
  const prefix = "../".repeat(depth);
  const conv = (url) => {
    const hashAt = url.indexOf("#");
    const hash = hashAt >= 0 ? url.slice(hashAt) : "";
    let path = hashAt >= 0 ? url.slice(0, hashAt) : url;
    const qAt = path.indexOf("?");
    const query = qAt >= 0 ? path.slice(qAt) : "";
    if (qAt >= 0) path = path.slice(0, qAt);
    let rel = path.replace(/^\//, "");
    if (PREVIEW && (rel === "" || rel.endsWith("/"))) rel += "index.html";
    let out = prefix + rel;
    if (out === "") out = "./";
    return out + query + hash;
  };
  return html
    .replace(/\b(href|src|poster)=(["'])(\/(?!\/)[^"']*)\2/g, (m, a, q, u) => `${a}=${q}${conv(u)}${q}`)
    .replace(/\bsrcset=(["'])([^"']*)\1/g, (m, q, v) =>
      `srcset=${q}${v
        .split(",")
        .map((part) => {
          const t = part.trim();
          return t.startsWith("/") && !t.startsWith("//") ? conv(t.split(/\s+/)[0]) + (t.includes(" ") ? " " + t.split(/\s+/).slice(1).join(" ") : "") : t;
        })
        .join(", ")}${q}`
    );
}

export default function (eleventyConfig) {
  eleventyConfig.setLibrary("md", md);

  eleventyConfig.addPassthroughCopy({ "src/assets": "assets" });
  eleventyConfig.addPassthroughCopy({ "src/favicon.svg": "favicon.svg" });
  eleventyConfig.addPassthroughCopy({ "src/apple-touch-icon.png": "apple-touch-icon.png" });

  // Collections
  eleventyConfig.addCollection("posts", (api) => visiblePosts(api));
  eleventyConfig.addCollection("spirituality", (api) => visibleSpirit(api));
  eleventyConfig.addCollection("spiritTopics", (api) => {
    const counts = new Map();
    for (const p of visibleSpirit(api)) {
      const t = p.data.topic || "Reflections";
      counts.set(t, (counts.get(t) || 0) + 1);
    }
    return [...counts.entries()]
      .map(([name, count]) => ({ name, slug: slug(name), count }))
      .sort((a, b) => b.count - a.count || a.name.localeCompare(b.name));
  });
  eleventyConfig.addCollection("topics", (api) => {
    const map = new Map();
    for (const p of visiblePosts(api)) {
      const t = p.data.topic || "Notes";
      if (!map.has(t)) map.set(t, []);
      map.get(t).push(p);
    }
    return [...map.entries()]
      .map(([name, posts]) => ({ name, slug: slug(name), posts }))
      .sort((a, b) => b.posts.length - a.posts.length || a.name.localeCompare(b.name));
  });

  // Filters
  eleventyConfig.addFilter("date", (d, style) => fmt(d, style));
  eleventyConfig.addFilter("slug", slug);
  eleventyConfig.addFilter("md", (s) => (s ? md.render(String(s)) : ""));
  eleventyConfig.addFilter("mdInline", (s) => (s ? md.renderInline(String(s)) : ""));
  eleventyConfig.addFilter("readingTime", (html) => {
    const words = String(html || "").replace(/<[^>]+>/g, " ").split(/\s+/).filter(Boolean).length;
    return Math.max(1, Math.round(words / 220));
  });
  eleventyConfig.addFilter("excerpt", (html, n = 180) => {
    const t = String(html || "").replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim();
    return t.length > n ? t.slice(0, n).replace(/\s+\S*$/, "") + "…" : t;
  });
  eleventyConfig.addFilter("limit", (arr, n) => (arr || []).slice(0, n));
  eleventyConfig.addFilter("isActive", (pageUrl, href) =>
    href === "/" ? pageUrl === "/" : String(pageUrl || "").startsWith(href)
  );
  eleventyConfig.addFilter("sortByDate", (arr) =>
    [...(arr || [])].sort((a, b) => (toDate(b.date) || 0) - (toDate(a.date) || 0))
  );
  eleventyConfig.addFilter("featuredFirst", (arr) => {
    const list = [...(arr || [])].sort((a, b) => (toDate(b.date) || 0) - (toDate(a.date) || 0));
    return [...list.filter((x) => x.featured), ...list.filter((x) => !x.featured)];
  });
  eleventyConfig.addFilter("ytId", (url) => {
    const m = String(url || "").match(/(?:youtu\.be\/|v=|embed\/|shorts\/)([A-Za-z0-9_-]{6,})/);
    return m ? m[1] : "";
  });
  eleventyConfig.addFilter("ytStart", (url) => {
    const m = String(url || "").match(/[?&](?:t|start)=(\d+)/);
    return m ? Number(m[1]) : 0;
  });
  eleventyConfig.addFilter("clock", (s) => {
    s = Number(s) || 0;
    const h = Math.floor(s / 3600), m = Math.floor((s % 3600) / 60), x = s % 60;
    return (h ? h + ":" + String(m).padStart(2, "0") : m) + ":" + String(x).padStart(2, "0");
  });
  eleventyConfig.addFilter("byYearMonth", (posts) => {
    const years = [];
    for (const p of posts || []) {
      const y = fmt(p.date, "year"), m = fmt(p.date, "monthOnly");
      let Y = years.find((a) => a.year === y);
      if (!Y) years.push((Y = { year: y, months: [] }));
      let M = Y.months.find((a) => a.month === m);
      if (!M) Y.months.push((M = { month: m, posts: [] }));
      M.posts.push(p);
    }
    return years;
  });
  eleventyConfig.addFilter("neighbours", (posts, url) => {
    const i = (posts || []).findIndex((p) => p.url === url);
    return { newer: i > 0 ? posts[i - 1] : null, older: i >= 0 && i < posts.length - 1 ? posts[i + 1] : null };
  });
  eleventyConfig.addFilter("related", (posts, topic, url, n = 3) =>
    (posts || []).filter((p) => p.data.topic === topic && p.url !== url).slice(0, n)
  );
  eleventyConfig.addFilter("digits", (s) => String(s || "").replace(/[^\d+]/g, ""));
  eleventyConfig.addFilter("json", (v) => JSON.stringify(v).replace(/</g, "\\u003c"));
  eleventyConfig.addFilter("enc", (s) => encodeURIComponent(String(s || "")));

  eleventyConfig.addTransform("post-embeds", function (content) {
    const input = (this.page.inputPath || "").replace(/\\/g, "/");
    if (!(this.page.outputPath || "").endsWith(".html")) return content;
    if (input.includes("/src/posts/")) return enhancePost(content, false);
    if (input.includes("/src/spirituality/")) return enhancePost(content, false);
    return content;
  });

  eleventyConfig.addTransform("relative-links", function (content) {
    const out = this.page.outputPath || "";
    // The 404 page is shown at any missing address, so it keeps absolute links.
    if (this.page.url === "/404.html" && !PREVIEW) return content;
    if (out.endsWith(".html")) return relativize(content, this.page.url);
    return content;
  });

  return {
    dir: { input: "src", includes: "_includes", data: "_data", output: "_site" },
    markdownTemplateEngine: false,
    htmlTemplateEngine: "njk",
    templateFormats: ["njk", "md"],
  };
}
