// sanjaysenthilnathan.com — small, dependency-free interactions.
(() => {
  const doc = document.documentElement;
  doc.classList.add("js");
  const PREVIEW = doc.dataset.preview === "1";
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];

  // Header state on scroll
  const hdr = $("#hdr");
  const onScroll = () => hdr && hdr.classList.toggle("scrolled", window.scrollY > 12);
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });

  // Mobile menu
  const btn = $(".menu-btn");
  const menu = $("#menu");
  const setMenu = (open) => {
    document.body.classList.toggle("menu-open", open);
    if (btn) btn.setAttribute("aria-expanded", String(open));
    if (menu) menu.toggleAttribute("inert", !open);
  };
  if (menu) menu.setAttribute("inert", "");
  if (btn) btn.addEventListener("click", () => setMenu(!document.body.classList.contains("menu-open")));
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") setMenu(false); });
  $$("#menu a").forEach((a) => a.addEventListener("click", () => setMenu(false)));

  // Reveal on scroll
  const io = "IntersectionObserver" in window && !reduce
    ? new IntersectionObserver((entries) => {
        entries.forEach((en) => { if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); } });
      }, { rootMargin: "0px 0px -8% 0px", threshold: 0.08 })
    : null;
  $$("[data-reveal]").forEach((el) => (io ? io.observe(el) : el.classList.add("in")));

  // Signature: written stroke by stroke, as if it were being signed
  $$(".sig-write").forEach((sig) => {
    const done = () => sig.classList.add("signed");
    if (reduce) return done();
    setTimeout(() => {
      sig.classList.add("on");
      setTimeout(done, Number(sig.dataset.total) || 4200);
    }, 180);
  });

  // Soft spotlight that follows the pointer in the hero
  const hero = $(".hero");
  if (hero && !reduce && window.matchMedia("(pointer: fine)").matches) {
    let raf = 0;
    hero.addEventListener("pointermove", (e) => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const r = hero.getBoundingClientRect();
        hero.style.setProperty("--mx", ((e.clientX - r.left) / r.width) * 100 + "%");
        hero.style.setProperty("--my", ((e.clientY - r.top) / r.height) * 100 + "%");
      });
    });
  }

  // Book cover tilts with the pointer
  $$(".cover3d").forEach((c) => {
    if (reduce) return;
    c.addEventListener("pointermove", (e) => {
      const r = c.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - 0.5;
      const y = (e.clientY - r.top) / r.height - 0.5;
      c.style.setProperty("--ry", (x * 18 - 4).toFixed(2) + "deg");
      c.style.setProperty("--rx", (-y * 12).toFixed(2) + "deg");
    });
    c.addEventListener("pointerleave", () => { c.style.removeProperty("--ry"); c.style.removeProperty("--rx"); });
  });

  // Gentle parallax on banners
  const banners = $$(".banner img");
  if (banners.length && !reduce) {
    const par = () => banners.forEach((img) => {
      const r = img.parentElement.getBoundingClientRect();
      const p = (r.top + r.height / 2 - innerHeight / 2) / innerHeight;
      img.style.setProperty("--py", (-8 + p * 10).toFixed(2) + "%");
    });
    par();
    window.addEventListener("scroll", () => requestAnimationFrame(par), { passive: true });
  }

  // Reading progress on articles
  const bar = $(".progress");
  const body = $(".prose");
  if (bar && body) {
    const prog = () => {
      const r = body.getBoundingClientRect();
      const total = r.height - innerHeight * 0.6;
      const p = Math.min(1, Math.max(0, (innerHeight * 0.3 - r.top) / Math.max(1, total)));
      bar.style.setProperty("--p", p.toFixed(4));
    };
    prog();
    window.addEventListener("scroll", () => requestAnimationFrame(prog), { passive: true });
  }

  // Blog search
  const q = $("#q");
  if (q) {
    const cards = $$("[data-post]");
    const none = $(".no-results");
    q.addEventListener("input", () => {
      const v = q.value.trim().toLowerCase();
      let shown = 0;
      cards.forEach((c) => {
        const hit = !v || c.dataset.post.includes(v);
        c.hidden = !hit;
        if (hit) shown++;
      });
      if (none) none.style.display = shown ? "none" : "block";
    });
  }

  // YouTube: load the player only when someone presses play
  $$(".yt[data-id]").forEach((el) => {
    el.addEventListener("click", (e) => {
      if (PREVIEW) return; // in the preview, open YouTube instead
      e.preventDefault();
      const id = el.dataset.id;
      const f = document.createElement("iframe");
      f.src = `https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0`;
      f.title = el.getAttribute("aria-label") || "YouTube video";
      f.allow = "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share";
      f.allowFullscreen = true;
      el.appendChild(f);
    });
    const img = el.querySelector("img");
    if (img) img.addEventListener("error", () => img.remove());
  });

  // Copy buttons
  $$("[data-copy]").forEach((b) => {
    b.addEventListener("click", async (e) => {
      e.preventDefault();
      const text = b.dataset.copy === "url" ? location.href : b.dataset.copy;
      const label = b.textContent;
      try { await navigator.clipboard.writeText(text); b.textContent = "Copied"; }
      catch { b.textContent = "Press Ctrl+C"; }
      setTimeout(() => (b.textContent = label), 1600);
    });
  });

  // My Experiences with God: filter posts by topic
  const tf = $$("[data-tfilter]");
  tf.forEach((b) =>
    b.addEventListener("click", () => {
      const t = b.dataset.tfilter;
      tf.forEach((x) => x.setAttribute("aria-pressed", String(x === b)));
      $$(".dv-card").forEach((c) => { c.hidden = t !== "all" && c.dataset.topic !== t; });
    })
  );

  // Posts from X (only on the live site; X's script can't run in previews)
  if (!PREVIEW && $(".twitter-tweet, .twitter-timeline")) {
    const s = document.createElement("script");
    s.src = "https://platform.twitter.com/widgets.js";
    s.async = true;
    s.charset = "utf-8";
    document.body.appendChild(s);
  }
})();
