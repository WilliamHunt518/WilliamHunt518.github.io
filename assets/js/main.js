async function injectPartial(targetSelector, url) {
    const target = document.querySelector(targetSelector);
    if (!target) return;
    const res = await fetch(url, { cache: "no-cache" });
    if (!res.ok) return;
    target.innerHTML = await res.text();
}

function setActiveNav() {
    const page = document.body.getAttribute("data-page");
    if (!page) return;
    const link = document.querySelector(`a[data-nav="${page}"]`);
    if (link) link.classList.add("is-active");
}

function scrollToHashIfPresent() {
    const hash = window.location.hash;
    if (!hash) return;

    // Wait a tick to ensure injected header has rendered
    setTimeout(() => {
        const el = document.querySelector(hash);
        if (!el) return;

        const header = document.querySelector(".site-header");
        const offset = (header?.offsetHeight || 0) + 14;

        const top = el.getBoundingClientRect().top + window.scrollY - offset;
        window.scrollTo({ top, behavior: "smooth" });

        // optional: brief highlight
        el.classList.add("hash-focus");
        setTimeout(() => el.classList.remove("hash-focus"), 1200);
    }, 60);
}


function setupMobileNav() {
    const toggle = document.querySelector(".nav-toggle");
    const links = document.querySelector(".nav-links");
    if (!toggle || !links) return;

    const close = () => {
        links.classList.remove("is-open");
        toggle.setAttribute("aria-expanded", "false");
    };

    toggle.addEventListener("click", () => {
        const open = links.classList.toggle("is-open");
        toggle.setAttribute("aria-expanded", open ? "true" : "false");
    });

    // close on click
    links.addEventListener("click", (e) => {
        const a = e.target.closest("a");
        if (a) close();
    });

    // close on outside click
    document.addEventListener("click", (e) => {
        const inside = e.target.closest(".nav") || e.target.closest(".nav-toggle");
        if (!inside) close();
    });
}

function setupTheme() {
    const root = document.documentElement;
    const stored = localStorage.getItem("theme");
    if (stored === "light" || stored === "dark") root.setAttribute("data-theme", stored);

    const btn = document.getElementById("themeToggle");
    if (!btn) return;

    const setIcon = () => {
        const theme = root.getAttribute("data-theme") || "dark";
        btn.textContent = theme === "dark" ? "🌙" : "☀️";
    };

    btn.addEventListener("click", () => {
        const current = root.getAttribute("data-theme") || "dark";
        const next = current === "dark" ? "light" : "dark";
        root.setAttribute("data-theme", next);
        localStorage.setItem("theme", next);
        setIcon();
    });

    setIcon();
}

function setupCopyButtons() {
    document.querySelectorAll("[data-copy]").forEach((btn) => {
        btn.addEventListener("click", async () => {
            const value = btn.getAttribute("data-copy");
            try {
                await navigator.clipboard.writeText(value);
                const old = btn.textContent;
                btn.textContent = "Copied";
                setTimeout(() => (btn.textContent = old), 900);
            } catch {
                // fallback: select via prompt
                window.prompt("Copy to clipboard:", value);
            }
        });
    });
}

(async function init() {
    await injectPartial("#headerMount", "partials/header.html");
    await injectPartial("#footerMount", "partials/footer.html");
    if (window.AOS) AOS.init({ duration: 650, once: true, offset: 80 });
    setupGallery();
    setupPublications();

    setActiveNav();
    setupMobileNav();
    //setupTheme();
    setupCopyButtons();
    scrollToHashIfPresent();

})();

async function setupGallery() {
    const gallery = document.getElementById("gallery");
    if (!gallery) return;

    const loadBtn = document.getElementById("loadMoreBtn");
    const filterLinks = document.querySelectorAll("[data-filter]");

    let allItems = [];
    let visible = 0;
    const pageSize = 9;
    let activeFilter = "all";

    const res = await fetch("assets/data/items.json", { cache: "no-cache" });
    if (!res.ok) return;
    allItems = await res.json();

    function matchesFilter(item) {
        return activeFilter === "all" || item.type === activeFilter;
    }

    function render(reset = false) {
        if (reset) {
            gallery.innerHTML = "";
            visible = 0;
        }

        const filtered = allItems.filter(matchesFilter);
        const next = filtered.slice(visible, visible + pageSize);
        visible += next.length;

        for (const item of next) {
            const a = document.createElement("a");
            a.className = "tile";
            a.href = item.href;

            a.innerHTML = `
        <div class="tile-media">
          ${item.image ? `<img src="${item.image}" alt="">` : ""}
        </div>
        <div class="tile-body">
          <p class="tile-title">${item.title}</p>
          <p class="tile-meta">${item.meta || ""}</p>
        </div>
      `;

            gallery.appendChild(a);
        }

        if (loadBtn) {
            loadBtn.style.display = visible < filtered.length ? "inline-flex" : "none";
        }
    }

    // Filters
    filterLinks.forEach((link) => {
        link.addEventListener("click", (e) => {
            e.preventDefault();
            activeFilter = link.getAttribute("data-filter") || "all";
            filterLinks.forEach((l) => l.classList.remove("is-active"));
            link.classList.add("is-active");
            render(true);
        });
    });

    // Load more
    if (loadBtn) loadBtn.addEventListener("click", () => render(false));

    render(true);
}

function formatAuthorName(bibName) {
    // "Last, First Middle" -> "First M. Last"
    // If no comma, return as-is.
    if (!bibName.includes(",")) return bibName.trim();
    const [lastRaw, firstRaw] = bibName.split(",").map(s => s.trim());
    const parts = firstRaw.split(/\s+/).filter(Boolean);

    // Keep first name full, turn remaining into initials: "Ayodeji O" -> "Ayodeji O."
    const first = parts[0] || "";
    const rest = parts.slice(1).map(p => (p.length === 1 ? `${p}.` : `${p[0]}.`));
    const firstBlock = [first, ...rest].filter(Boolean).join(" ");
    return `${firstBlock} ${lastRaw}`.trim();
}

function makeScholarSearchUrl(title) {
    const q = encodeURIComponent(title);
    return `https://scholar.google.com/scholar?q=${q}`;
}

function renderPub(pub) {
    const authors = pub.authors.map(formatAuthorName).join(", ");
    const venueYear = `${pub.venue} · ${pub.year}${pub.type ? ` · ${pub.type}` : ""}`;
    const cites = (typeof pub.citations === "number") ? pub.citations : 0;

    const scholarUrl = pub.scholar && pub.scholar.trim() ? pub.scholar : makeScholarSearchUrl(pub.title);
    const pdfUrl = pub.pdf && pub.pdf.trim() ? pub.pdf : "";

    const tags = (pub.categories || [])
        .map(c => `<span class="pub-tag">${c}</span>`)
        .join("");

    const imgSrc = (pub.image && pub.image.trim()) ? pub.image : "assets/img/placeholder.png";

    return `
    <article class="pub" id="${pub.id}">
      <div>
        <h3>${pub.title}</h3>
        <p class="meta">${venueYear}</p>
        <p class="meta">${authors}</p>
        <p class="meta">Citations: ${cites}</p>

        <div class="pub-tags">${tags}</div>

        <div class="hero-actions" style="margin-top:12px;">
          ${pdfUrl ? `<a class="btn btn-primary btn-sm" href="${pdfUrl}" target="_blank" rel="noreferrer">PDF</a>` : ""}
          <a class="btn btn-ghost btn-sm" href="${scholarUrl}" target="_blank" rel="noreferrer">Scholar</a>
        </div>
      </div>

      <div class="pub-media">
        <img src="${imgSrc}" alt="">
      </div>
    </article>
  `;
}

async function setupPublications() {
    const mount = document.getElementById("pubList");
    if (!mount) return;

    const catButtons = document.getElementById("catButtons");
    const clearBtn = document.getElementById("clearFilters");
    const sortButtons = document.querySelectorAll("[data-sort]");
    const preprintsBtn = document.getElementById("togglePreprints");
    let includePreprints = true;


    const res = await fetch("assets/data/publications.json", { cache: "no-cache" });
    if (!res.ok) return;

    let pubs = await res.json();

    // Build category list
    const allCats = Array.from(
        new Set(pubs.flatMap(p => (p.categories || [])))
    ).sort((a, b) => a.localeCompare(b));

    const activeCats = new Set();
    // Default sort by citation count descending.  Users can toggle to year by clicking the buttons.
    let activeSort = { field: "citations", dir: "desc" };


    function sortPubs(list) {
        const copy = [...list];
        const { field, dir } = activeSort;
        const sign = dir === "asc" ? 1 : -1;

        copy.sort((a, b) => {
            const av = Number(a[field] || 0);
            const bv = Number(b[field] || 0);
            return (av - bv) * sign;
        });

        return copy;
    }


    function isPreprint(p) {
        const t = (p.type || "").toLowerCase();
        return t.includes("preprint") || t.includes("pre-print");
    }

    function filterPubs(list) {
        let out = list;

        if (!includePreprints) {
            out = out.filter(p => !isPreprint(p));
        }

        if (activeCats.size === 0) return out;
        return out.filter(p => (p.categories || []).some(c => activeCats.has(c)));
    }


    function render() {
        const filtered = filterPubs(pubs);
        const sorted = sortPubs(filtered);
        mount.innerHTML = sorted.map(renderPub).join("");
    }

    // Inject category buttons
    if (catButtons) {
        allCats.forEach(cat => {
            const btn = document.createElement("button");
            btn.className = "chip";
            btn.type = "button";
            btn.textContent = cat;

            btn.addEventListener("click", () => {
                if (activeCats.has(cat)) {
                    activeCats.delete(cat);
                    btn.classList.remove("is-active");
                } else {
                    activeCats.add(cat);
                    btn.classList.add("is-active");
                }
                render();
            });

            catButtons.appendChild(btn);
        });
    }

    // Sort buttons
    sortButtons.forEach(btn => {
        btn.addEventListener("click", () => {
            const field = btn.getAttribute("data-sort");

            if (activeSort.field === field) {
                activeSort.dir = activeSort.dir === "asc" ? "desc" : "asc";
            } else {
                activeSort.field = field;
                activeSort.dir = "desc";
            }

            sortButtons.forEach(b => {
                b.classList.remove("is-active");
                b.textContent = b.textContent.replace(/ ↑| ↓/, "");
            });

            btn.classList.add("is-active");
            btn.textContent += activeSort.dir === "asc" ? " ↑" : " ↓";

            render();
        });
    });

    if (preprintsBtn) {
        preprintsBtn.addEventListener("click", () => {
            includePreprints = !includePreprints;
            // visually indicate toggle state via the .is-active class; text remains unchanged
            preprintsBtn.classList.toggle("is-active", includePreprints);
            render();
        });
    }



    // Clear
    if (clearBtn) {
        clearBtn.addEventListener("click", () => {
            activeCats.clear();
            document.querySelectorAll("#catButtons .chip").forEach(b => b.classList.remove("is-active"));
            render();
        });
    }

    render();
}

