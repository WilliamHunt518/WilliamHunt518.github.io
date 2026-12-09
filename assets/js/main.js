// Small progressive enhancements. The site works without JavaScript.

// Publication filters and sorting
(function () {
  const list = document.getElementById("pubList");
  const controls = document.querySelector(".pub-controls");
  if (!list || !controls) return;
  controls.hidden = false;

  const items = Array.from(list.querySelectorAll(".pub"));
  let cat = "all";
  let sort = "selected";

  function press(group, btn) {
    group.forEach((b) => {
      b.classList.toggle("is-active", b === btn);
      b.setAttribute("aria-pressed", b === btn ? "true" : "false");
    });
  }

  function render() {
    items.forEach((el) => {
      const cats = el.dataset.cats.split("|");
      el.hidden = !(cat === "all" || cats.includes(cat));
    });
    const n = (el, k) => Number(el.dataset[k]);
    const byYear = (a, b) => n(b, "year") - n(a, "year");
    const order = {
      selected: (a, b) => n(a, "rank") - n(b, "rank") || byYear(a, b),
      year: byYear,
      cites: (a, b) => n(b, "cites") - n(a, "cites") || byYear(a, b),
    }[sort];
    items.slice().sort(order).forEach((el) => list.appendChild(el));
  }

  const catBtns = Array.from(controls.querySelectorAll("[data-cat]"));
  const sortBtns = Array.from(controls.querySelectorAll("[data-sort]"));
  catBtns.forEach((b) => b.addEventListener("click", () => { cat = b.dataset.cat; press(catBtns, b); render(); }));
  sortBtns.forEach((b) => b.addEventListener("click", () => { sort = b.dataset.sort; press(sortBtns, b); render(); }));
})();

// Briefly highlight a paper when arriving via #paper-id
(function () {
  function mark() {
    const el = location.hash && document.getElementById(location.hash.slice(1));
    if (!el || !el.classList.contains("pub")) return;
    el.classList.add("is-target");
    setTimeout(() => el.classList.remove("is-target"), 2000);
  }
  window.addEventListener("hashchange", mark);
  mark();
})();

// Copy email
document.querySelectorAll("[data-copy]").forEach((btn) => {
  btn.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(btn.dataset.copy);
      const old = btn.textContent;
      btn.textContent = "Copied";
      setTimeout(() => (btn.textContent = old), 1200);
    } catch (e) { /* clipboard unavailable; the address is visible anyway */ }
  });
});

// Click-to-load videos on paper pages (YouTube/Vimeo load nothing until played)
document.querySelectorAll(".lite-video").forEach((box) => {
  box.addEventListener("click", () => {
    const f = document.createElement("iframe");
    f.src = box.dataset.embed;
    f.allow = "autoplay; encrypted-media; picture-in-picture; fullscreen";
    f.allowFullscreen = true;
    f.title = box.querySelector(".play")?.getAttribute("aria-label") || "Video";
    box.replaceChildren(f);
    box.classList.remove("lite-video");
  }, { once: true });
});

// Background clips on the home page: keep them still for visitors who ask for reduced motion.
if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
  document.querySelectorAll(".hero-bg video").forEach((v) => { v.removeAttribute("autoplay"); v.pause(); });
}
