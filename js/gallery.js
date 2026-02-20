/* =========================================================
   Gallery by service type + rotating carousel per type
   Vanilla JS, scalable:
   - Add a service to GALLERY_DATA
   - Add images array
   ========================================================= */

const GALLERY_DATA = [
    {
        id: "decks",
        title: "Decks",
        blurb: "Repairs, rebuilds, stairs, rails, and weatherproof details.",
        thumb: "https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=900&q=70",
        slides: [
            "https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=1800&q=75",
            "https://images.unsplash.com/photo-1504148455328-c376907d081c?auto=format&fit=crop&w=1800&q=75",
            "https://images.unsplash.com/photo-1523413651479-597eb2da0ad6?auto=format&fit=crop&w=1800&q=75",
        ],
    },
    {
        id: "fences",
        title: "Fences & Gates",
        blurb: "New panels, posts, and gates that don’t sag.",
        thumb: "https://images.unsplash.com/photo-1598300056363-4b2cc2c1cbe2?auto=format&fit=crop&w=900&q=70",
        slides: [
            "https://images.unsplash.com/photo-1598300056363-4b2cc2c1cbe2?auto=format&fit=crop&w=1800&q=75",
            "https://images.unsplash.com/photo-1600566753190-17f0baa2a6f0?auto=format&fit=crop&w=1800&q=75",
            "https://images.unsplash.com/photo-1523755231516-e43fd2e8dca5?auto=format&fit=crop&w=1800&q=75",
        ],
    },
    {
        id: "finish",
        title: "Finish Carpentry",
        blurb: "Trim, casing, baseboards, and clean detail work.",
        thumb: "https://images.unsplash.com/photo-1615873968403-89e068629265?auto=format&fit=crop&w=900&q=70",
        slides: [
            "https://images.unsplash.com/photo-1615873968403-89e068629265?auto=format&fit=crop&w=1800&q=75",
            "https://images.unsplash.com/photo-1582582429416-1f8f1bdbff4b?auto=format&fit=crop&w=1800&q=75",
            "https://images.unsplash.com/photo-1505798577917-a65157d3320a?auto=format&fit=crop&w=1800&q=75",
        ],
    },
    {
        id: "repairs",
        title: "Drywall & Repairs",
        blurb: "Paint-ready patches and practical fixes.",
        thumb: "https://images.unsplash.com/photo-1581578731548-c64695cc6952?auto=format&fit=crop&w=900&q=70",
        slides: [
            "https://images.unsplash.com/photo-1581578731548-c64695cc6952?auto=format&fit=crop&w=1800&q=75",
            "https://images.unsplash.com/photo-1582582429416-1f8f1bdbff4b?auto=format&fit=crop&w=1800&q=75",
            "https://images.unsplash.com/photo-1600566753190-17f0baa2a6f0?auto=format&fit=crop&w=1800&q=75",
        ],
    },
    {
        id: "renos",
        title: "Small Renovations",
        blurb: "Punch-lists, refreshes, and small upgrades.",
        thumb: "https://images.unsplash.com/photo-1452626038306-9aae5e071dd3?auto=format&fit=crop&w=900&q=70",
        slides: [
            "https://images.unsplash.com/photo-1452626038306-9aae5e071dd3?auto=format&fit=crop&w=1800&q=75",
            "https://images.unsplash.com/photo-1524758631624-e2822e304c36?auto=format&fit=crop&w=1800&q=75",
            "https://images.unsplash.com/photo-1505691938895-1758d7feb511?auto=format&fit=crop&w=1800&q=75",
        ],
    },
];

// ---------- Render ----------
const catRow = document.getElementById("catRow");
const sectionsRoot = document.getElementById("galSections");

function el(tag, attrs = {}, children = []) {
    const node = document.createElement(tag);
    for (const [k, v] of Object.entries(attrs)) {
        if (k === "class") node.className = v;
        else if (k.startsWith("data-")) node.setAttribute(k, v);
        else if (k === "style") node.style.cssText = v;
        else if (k.startsWith("aria-")) node.setAttribute(k, v);
        else node[k] = v;
    }
    for (const child of children) node.append(child);
    return node;
}

function render() {
    // Categories
    for (const item of GALLERY_DATA) {
        const btn = el("button", {
            class: "gal-cat",
            type: "button",
            "data-target": item.id,
            "aria-selected": "false",
        }, [
            el("div", { class: "gal-cat-thumb", style: `background-image:url("${item.thumb}")` }),
            el("div", { class: "gal-cat-body" }, [
                el("h3", { class: "gal-cat-title", textContent: item.title }),
                el("div", { class: "gal-cat-mini", textContent: item.blurb }),
            ]),
        ]);
        catRow.append(btn);
    }

    // Sections
    for (const item of GALLERY_DATA) {
        const section = el("section", { class: "gal-section", id: `sec-${item.id}` }, [
            el("div", { class: "gal-section-head" }, [
                el("h2", { textContent: item.title }),
                el("div", { class: "muted", textContent: `${item.slides.length} photos • Auto-rotates` }),
            ]),
            createCarousel(item),
        ]);
        sectionsRoot.append(section);
    }
}

function createCarousel(item) {
    const carouselId = `car-${item.id}`;

    const viewport = el("div", { class: "carousel-viewport" });
    const slides = item.slides.map((src, idx) => {
        const s = el("div", {
            class: `slide${idx === 0 ? " is-active" : ""}`,
            "data-slide": String(idx),
            style: `background-image:url("${src}")`,
            "aria-hidden": idx === 0 ? "false" : "true",
        });
        viewport.append(s);
        return s;
    });

    const dots = el("div", { class: "carousel-dots", role: "tablist", "aria-label": "Slide dots" });
    const dotBtns = item.slides.map((_, idx) => {
        const b = el("button", {
            class: "dotbtn",
            type: "button",
            "data-dot": String(idx),
            "aria-current": idx === 0 ? "true" : "false",
            title: `Go to slide ${idx + 1}`,
        });
        dots.append(b);
        return b;
    });

    const prevBtn = el("button", { class: "cbtn", type: "button", "data-prev": "", textContent: "Prev" });
    const nextBtn = el("button", { class: "cbtn", type: "button", "data-next": "", textContent: "Next" });

    const controls = el("div", { class: "carousel-controls" }, [
        el("div", { class: "carousel-arrows" }, [prevBtn, nextBtn]),
        dots,
    ]);

    const caption = el("div", { class: "carousel-caption", textContent: item.blurb });

    const root = el("div", {
        class: "carousel",
        "data-carousel": carouselId,
        "data-index": "0",
        "data-count": String(item.slides.length),
    }, [viewport, caption, controls]);

    wireCarousel(root, slides, dotBtns);
    return root;
}

// ---------- Carousel behavior ----------
function wireCarousel(root, slides, dotBtns) {
    const count = slides.length;
    let index = 0;
    let timer = null;

    const setIndex = (next) => {
        index = (next + count) % count;
        root.setAttribute("data-index", String(index));

        slides.forEach((s, i) => {
            const active = i === index;
            s.classList.toggle("is-active", active);
            s.setAttribute("aria-hidden", active ? "false" : "true");
        });

        dotBtns.forEach((b, i) => b.setAttribute("aria-current", i === index ? "true" : "false"));
    };

    const start = () => {
        stop();
        timer = window.setInterval(() => setIndex(index + 1), 4500);
    };

    const stop = () => {
        if (timer) window.clearInterval(timer);
        timer = null;
    };

    root.addEventListener("click", (e) => {
        const t = e.target;
        if (!(t instanceof HTMLElement)) return;

        if (t.hasAttribute("data-prev")) { setIndex(index - 1); start(); }
        if (t.hasAttribute("data-next")) { setIndex(index + 1); start(); }

        const dot = t.getAttribute("data-dot");
        if (dot !== null) { setIndex(parseInt(dot, 10)); start(); }
    });

    // pause on hover (desktop)
    root.addEventListener("mouseenter", stop);
    root.addEventListener("mouseleave", start);

    // touch: restart timer after swipe-ish interaction
    root.addEventListener("touchstart", stop, { passive: true });
    root.addEventListener("touchend", start, { passive: true });

    // start running
    start();

    // expose for page switching (stop/start when hidden)
    root._carouselStart = start;
    root._carouselStop = stop;
}

// ---------- Section switching ----------
function setActiveCategory(id) {
    // cats
    [...catRow.querySelectorAll(".gal-cat")].forEach((b) => {
        b.setAttribute("aria-selected", b.getAttribute("data-target") === id ? "true" : "false");
    });

    // sections + pause non-active carousels
    [...sectionsRoot.querySelectorAll(".gal-section")].forEach((sec) => {
        const active = sec.id === `sec-${id}`;
        sec.classList.toggle("is-active", active);

        const car = sec.querySelector(".carousel");
        if (car && car._carouselStart && car._carouselStop) {
            active ? car._carouselStart() : car._carouselStop();
        }
    });
}

function bindCategoryClicks() {
    catRow.addEventListener("click", (e) => {
        const btn = e.target.closest(".gal-cat");
        if (!btn) return;
        const id = btn.getAttribute("data-target");
        if (!id) return;

        setActiveCategory(id);

        // scroll to section nicely
        const sec = document.getElementById(`sec-${id}`);
        if (sec) sec.scrollIntoView({ behavior: "smooth", block: "start" });
    });
}

// ---------- Init ----------
render();
bindCategoryClicks();
setActiveCategory(GALLERY_DATA[0]?.id || ""); // default