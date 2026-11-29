// Small progressive enhancements. The site works without JavaScript.

// Publication filters and sorting
(function () {
  const list = document.getElementById("pubList");
  const controls = document.querySelector(".pub-controls");
  if (!list || !controls) return;
  controls.hidden = false;

  const items = Array.from(list.querySelectorAll(".pub"));
  let cat = "all";
  let sort = "year";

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
    const key = sort === "cites" ? "cites" : "year";
    items
      .slice()
      .sort((a, b) => Number(b.dataset[key]) - Number(a.dataset[key]) || Number(b.dataset.year) - Number(a.dataset.year))
      .forEach((el) => list.appendChild(el));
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
