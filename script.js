// ============================================================================
//  STOREFRONT + ZERO-BACKEND WEBRTC P2P CO-SHOPPING ENGINE
// ============================================================================
window.addEventListener("DOMContentLoaded", () => {
  // 0. Safety helpers
  // Storage can be blocked, full or corrupted; none of that may stop the page.
  function loadJSON(key, fallback) {
    try {
      const value = JSON.parse(localStorage.getItem(key));
      return value ?? fallback;
    } catch (_) {
      return fallback;
    }
  }
  function store(key, value) {
    try { localStorage.setItem(key, value); } catch (_) {}
  }
  function load(key) {
    try { return localStorage.getItem(key); } catch (_) { return null; }
  }

  const escapeHTML = (value) =>
    String(value ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
  const cleanText = (value, max) => (typeof value === "string" ? value.slice(0, max) : "");
  const clampNumber = (value, min, max) => Math.min(max, Math.max(min, Number(value) || 0));

  // Product images may only come from this store's own catalogue.
  const KNOWN_IMAGES = new Set();
  (function collect(node) {
    if (!node || typeof node !== "object") return;
    [node.img, node.cover].forEach((url) => url && KNOWN_IMAGES.add(url));
    Object.values(node).forEach(collect);
  })(ZIGZOO_STORE);

  // Everything from a friend or from storage goes through here before use.
  function cleanItem(raw) {
    if (!raw || typeof raw !== "object") return null;
    const title = cleanText(raw.title, 160);
    if (!title) return null;
    return {
      title,
      desc: cleanText(raw.desc, 400),
      category: cleanText(raw.category || raw.badge, 60),
      rating: cleanText(raw.rating, 12),
      price: clampNumber(raw.price, 0, 1e8),
      oldPrice: clampNumber(raw.oldPrice, 0, 1e8) || undefined,
      img: KNOWN_IMAGES.has(raw.img) ? raw.img : "",
      emoji: cleanText(raw.emoji, 8),
      addedBy: raw.addedBy === "Friend" ? "Friend" : "You",
      qty: Math.floor(clampNumber(raw.qty, 1, 99))
    };
  }
  const cleanBag = (list) => (Array.isArray(list) ? list.slice(0, 100).map(cleanItem).filter(Boolean) : []);

  // Temporary button label that survives double clicks.
  const busyButtons = new WeakSet();
  function flashBtn(btn, text = "ADDED ✓", ms = 850, icon = "") {
    if (!btn || busyButtons.has(btn)) return;
    busyButtons.add(btn);
    const original = btn.innerHTML;
    btn.textContent = text;
    if (icon) btn.insertAdjacentHTML("afterbegin", `<i class="${icon}"></i> `);
    setTimeout(() => {
      btn.innerHTML = original;
      // The currency may have changed while the label was swapped out.
      btn.querySelectorAll("[data-base-inr]").forEach((el) => {
        el.textContent = formatPrice(Number(el.dataset.baseInr));
      });
      busyButtons.delete(btn);
    }, ms);
  }

  const FREE_SHIPPING_INR = 999;

  // 1. Currency State & Formatter
  const savedProfile = loadJSON("zigzoo-profile", {});
  let activeCurrency = savedProfile.currency || "INR";

  const currencyConfig = {
    INR: { symbol: "₹", rate: 1, decimals: 0 },
    USD: { symbol: "$", rate: 1 / 93.15, decimals: 2 },
    EUR: { symbol: "€", rate: 1 / 100.58, decimals: 2 }
  };

  function formatPrice(inrAmount, code = activeCurrency) {
    const cfg = currencyConfig[code] || currencyConfig.INR;
    const val = inrAmount * cfg.rate;
    if (cfg.decimals === 0) {
      return cfg.symbol + Math.round(val).toLocaleString("en-IN");
    }
    return cfg.symbol + val.toLocaleString("en-US", {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2
    });
  }

  // 2. Render Store Sections from ZIGZOO_STORE
  let activeBookIndex = 0;

  function updateBookshelfReader(idx) {
    const book = ZIGZOO_STORE.bookshelf[idx];
    if (!book) return;
    activeBookIndex = idx;

    const setTxt = (id, val) => {
      const el = document.getElementById(id);
      if (el) el.textContent = val;
    };
    setTxt("bookGenre", book.genre);
    setTxt("bookSpecs", book.specs);
    setTxt("bookAuthor", book.author);
    setTxt("bookTitle", book.title);
    setTxt("bookSynopsis", book.synopsis);
    setTxt("bookQuote", book.quote);

    const bookPriceEl = document.getElementById("bookPrice");
    if (bookPriceEl) {
      bookPriceEl.dataset.baseInr = book.price;
      bookPriceEl.textContent = formatPrice(book.price);
    }
    const coverImg = document.getElementById("bookCoverImg");
    if (coverImg) coverImg.src = book.cover;
  }

  function renderStoreSections() {
    const h = ZIGZOO_STORE.hero;
    const heroImg = document.querySelector(".hero-right-card img");
    const heroTitle = document.querySelector(".hero-product-title");
    const heroPrice = document.querySelector(".hero-product-price");
    if (heroImg) heroImg.src = h.img;
    if (heroTitle) heroTitle.textContent = h.title;
    if (heroPrice) {
      heroPrice.dataset.baseInr = h.price;
      heroPrice.textContent = formatPrice(h.price);
    }

    const dealsTrack = document.getElementById("dealsTrack");
    if (dealsTrack) {
      dealsTrack.innerHTML = ZIGZOO_STORE.topDeals
        .map((item, i) => `
          <article class="deal-card" data-source="topDeals" data-index="${i}">
            <div class="card-img-box" style="background: ${item.bg || "#FFFFFF"};">
              ${item.discount ? `<span class="badge red">${item.discount}</span>` : ""}
              <img src="${item.img}" alt="${item.title}">
            </div>
            <div class="card-meta">
              <span>DEAL // 0${i + 1}</span>
              <span>${item.rating || "★ 4.8"}</span>
            </div>
            <h3>${item.title}</h3>
            <p>${item.desc}</p>
            <div class="card-footer">
              <div class="price">
                <span class="dyn-price" data-base-inr="${item.price}">${formatPrice(item.price)}</span>
                ${item.oldPrice ? `<del class="dyn-price" data-base-inr="${item.oldPrice}">${formatPrice(item.oldPrice)}</del>` : ""}
              </div>
              <button type="button" class="bag-btn">+ BAG</button>
            </div>
          </article>
        `)
        .join("");
    }

    const spotlightsGrid = document.querySelector(".spotlights-grid");
    if (spotlightsGrid) {
      const { tall, rightTop, rightBottom } = ZIGZOO_STORE.spotlights;
      spotlightsGrid.innerHTML = `
        <article class="spotlight-card card-tall card-blue" data-source="spotlights" data-key="tall">
          <div class="card-top-meta">
            <span class="meta-badge badge-white">${tall.badge}</span>
            <span class="meta-location">${tall.location}</span>
          </div>
          <h3 class="card-title">${tall.title}</h3>
          <p class="card-desc">${tall.desc}</p>
          <div class="spotlight-img-box tall-img-box">
            <img src="${tall.img}" alt="${tall.title}" />
          </div>
          <div class="spotlight-footer">
            <span class="card-price">${tall.pricePrefix || ""}<span class="dyn-price" data-base-inr="${tall.price}">${formatPrice(tall.price)}</span></span>
            <button type="button" class="card-btn btn-white">${tall.btnText}</button>
          </div>
        </article>

        <div class="spotlights-right-stack">
          <article class="spotlight-card card-horizontal card-white" data-source="spotlights" data-key="rightTop">
            <div class="spotlight-img-box side-img-box">
              <img src="${rightTop.img}" alt="${rightTop.title}" />
            </div>
            <div class="card-content">
              <div class="card-top-meta">
                <span class="meta-badge badge-yellow">${rightTop.badge}</span>
              </div>
              <h3 class="card-title">${rightTop.title}</h3>
              <p class="card-desc">${rightTop.desc}</p>
              <div class="spotlight-footer">
                <span class="card-price dyn-price" data-base-inr="${rightTop.price}">${formatPrice(rightTop.price)}</span>
                <button type="button" class="card-btn btn-mint">${rightTop.btnText}</button>
              </div>
            </div>
          </article>

          <article class="spotlight-card card-horizontal card-peach" data-source="spotlights" data-key="rightBottom">
            <div class="spotlight-img-box side-img-box">
              <img src="${rightBottom.img}" alt="${rightBottom.title}" />
            </div>
            <div class="card-content">
              <div class="card-top-meta">
                <span class="meta-badge badge-yellow">${rightBottom.badge}</span>
              </div>
              <h3 class="card-title">${rightBottom.title}</h3>
              <p class="card-desc">${rightBottom.desc}</p>
              <div class="spotlight-footer">
                <span class="card-price dyn-price" data-base-inr="${rightBottom.price}">${formatPrice(rightBottom.price)}</span>
                <button type="button" class="card-btn btn-yellow">${rightBottom.btnText}</button>
              </div>
            </div>
          </article>
        </div>
      `;
    }

    const winterCta = document.querySelector(".winter-cta-btn");
    if (winterCta) {
      winterCta.innerHTML = `GRAB WINTER BOX &mdash; <span class="dyn-price" data-base-inr="${ZIGZOO_STORE.winterSale.bundlePrice}">${formatPrice(ZIGZOO_STORE.winterSale.bundlePrice)}</span>`;
    }
    const winterGrid = document.querySelector(".winter-grid");
    if (winterGrid) {
      winterGrid.innerHTML = ZIGZOO_STORE.winterSale.items
        .map((item, i) => `
          <article class="winter-card" data-source="winterSale" data-index="${i}">
            <div class="winter-card-top">
              <span class="winter-item-emoji">${item.emoji}</span>
              <span class="winter-price-tag dyn-price" data-base-inr="${item.price}">${formatPrice(item.price)}</span>
            </div>
            <h3 class="winter-item-title">${item.title}</h3>
            <p class="winter-item-sub">${item.sub}</p>
            <button type="button" class="winter-add-btn">+ ADD TO BAG</button>
          </article>
        `)
        .join("");
    }

    const catalogGrid = document.querySelector(".catalog-grid");
    if (catalogGrid) {
      catalogGrid.innerHTML = ZIGZOO_STORE.gamersZone
        .map((item, i) => `
          <article class="catalog-card" data-source="gamersZone" data-index="${i}">
            <div class="catalog-img-wrap">
              <span class="catalog-cat-badge">${item.category}</span>
              <img src="${item.img}" alt="${item.title}" />
            </div>
            <h3 class="catalog-card-title">${item.title}</h3>
            <p class="catalog-card-desc">${item.desc}</p>
            <div class="catalog-card-footer">
              <span class="catalog-price dyn-price" data-base-inr="${item.price}">${formatPrice(item.price)}</span>
              <button type="button" class="catalog-bag-btn">+ BAG</button>
            </div>
          </article>
        `)
        .join("");
    }

    updateBookshelfReader(0);
  }

  renderStoreSections();

  // 3. Ultra-Smooth GSAP Scroll-Scrubbed Hero Video
  if (typeof gsap !== "undefined" && typeof ScrollTrigger !== "undefined") {
    gsap.registerPlugin(ScrollTrigger);
    const video = document.getElementById("scrollVideo");
    const heroFrame = document.querySelector(".hero-frame");

    if (video && heroFrame) {
      const videoState = { time: 0 };
      let scrollTriggerInstance = null;
      let isDecoderUnlocked = false;

      function unlockVideoDecoder() {
        if (isDecoderUnlocked) return;
        const playPromise = video.play();
        if (playPromise !== undefined) {
          playPromise
            .then(() => {
              video.pause();
              isDecoderUnlocked = true;
            })
            .catch(() => {});
        }
      }

      function initHeroVideoScroll() {
        if (scrollTriggerInstance) return;
        const duration = video.duration && isFinite(video.duration) ? video.duration : 10;
        const maxTime = Math.max(0.1, duration - 0.04);

        video.pause();
        video.currentTime = 0;

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: heroFrame,
            start: () => {
              const header = document.querySelector(".top-sticky-header");
              return `top ${header ? header.offsetHeight + 16 : 155}px`;
            },
            end: "+=4200",
            pin: true,
            pinSpacing: true,
            scrub: 1.4,
            anticipatePin: 1,
            invalidateOnRefresh: true
          }
        });

        tl.to(videoState, {
          time: maxTime,
          ease: "none",
          onUpdate: () => {
            if (!video.seeking && video.readyState >= 2) {
              const diff = Math.abs(video.currentTime - videoState.time);
              if (diff > 0.008) {
                video.currentTime = videoState.time;
              }
            }
          }
        });

        scrollTriggerInstance = tl.scrollTrigger;
        ScrollTrigger.refresh();
      }

      if (video.readyState >= 1) initHeroVideoScroll();
      else video.addEventListener("loadedmetadata", initHeroVideoScroll, { once: true });

      unlockVideoDecoder();
      ["pointerdown", "touchstart", "wheel"].forEach((evt) => {
        window.addEventListener(evt, unlockVideoDecoder, { once: true, passive: true });
      });
    }
  }

  // 4. Top Deals Carousel Controls
  const dealsTrack = document.getElementById("dealsTrack");
  const prevBtn = document.getElementById("prevBtn");
  const nextBtn = document.getElementById("nextBtn");
  if (dealsTrack && prevBtn && nextBtn) {
    nextBtn.addEventListener("click", () => dealsTrack.scrollBy({ left: 288, behavior: "smooth" }));
    prevBtn.addEventListener("click", () => dealsTrack.scrollBy({ left: -288, behavior: "smooth" }));
  }

  // 5. Bookshelf Spine Clicks
  document.querySelectorAll(".book-spine").forEach((spine) => {
    spine.addEventListener("click", () => {
      document.querySelectorAll(".book-spine").forEach((s) => s.classList.remove("active"));
      spine.classList.add("active");
      updateBookshelfReader(Number(spine.dataset.index));
    });
  });

  // 6. Zero-Lag GPU Custom Cursor
  const cursor = document.getElementById("zigzooCursor");
  if (cursor) {
    // Hide the system cursor only once the replacement is running.
    document.documentElement.classList.add("custom-cursor");
    let mouseX = window.innerWidth / 2;
    let mouseY = window.innerHeight / 2;
    let cursorX = mouseX;
    let cursorY = mouseY;

    window.addEventListener("mousemove", (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      if (!cursor.classList.contains("visible")) cursor.classList.add("visible");
    }, { passive: true });

    document.addEventListener("mouseleave", () => cursor.classList.remove("visible"));
    window.addEventListener("mousedown", () => cursor.classList.add("is-clicking"));
    window.addEventListener("mouseup", () => cursor.classList.remove("is-clicking"));

    const interactiveSelectors = "a, button, input, .book-spine, .book-cover-frame, .spotlight-card, .catalog-card, .essential-card, .deal-card, .hero-right-card, .inspect-img-stage, .swatch-btn, .ed-pill";
    document.addEventListener("mouseover", (e) => {
      if (e.target.closest(interactiveSelectors)) cursor.classList.add("is-hovering");
    });
    document.addEventListener("mouseout", (e) => {
      if (e.target.closest(interactiveSelectors)) cursor.classList.remove("is-hovering");
    });

    function animateCursor() {
      cursorX += (mouseX - cursorX) * 0.45;
      cursorY += (mouseY - cursorY) * 0.45;
      cursor.style.transform = `translate3d(${cursorX}px, ${cursorY}px, 0) translate(-50%, -50%)`;
      requestAnimationFrame(animateCursor);
    }
    requestAnimationFrame(animateCursor);
  }

  // 7. Category SPA Switcher & Live Global Search
  const homeView = document.getElementById("homeView");
  const categoryView = document.getElementById("categoryView");
  const catButtons = document.querySelectorAll(".categories button");
  let currentActiveCategory = "Home";

  function switchCategory(categoryName, broadcastSync = true) {
    const isHome = String(categoryName).toLowerCase() === "home";
    if (!isHome && !Object.hasOwn(ZIGZOO_STORE.categories, categoryName)) return;
    currentActiveCategory = categoryName;
    catButtons.forEach((btn) => {
      const label = btn.dataset.category || btn.textContent.trim();
      btn.classList.toggle("active", label.toLowerCase() === categoryName.toLowerCase());
    });

    window.scrollTo({ top: 0, behavior: "instant" });

    if (broadcastSync) {
      broadcastP2P({ type: "CATEGORY_SYNC", category: categoryName });
    }

    if (categoryName.toLowerCase() === "home") {
      categoryView.hidden = true;
      homeView.hidden = false;
      if (typeof ScrollTrigger !== "undefined") ScrollTrigger.refresh();
      return;
    }

    const data = ZIGZOO_STORE.categories[categoryName];

    document.getElementById("catViewTag").textContent = `DEPARTMENT // ${categoryName.toUpperCase()}`;
    document.getElementById("catViewTitle").textContent = data.title;
    document.getElementById("catViewDesc").textContent = data.desc;

    const grid = document.getElementById("categoryProductsGrid");
    grid.innerHTML = data.items
      .map((item, i) => `
        <article class="catalog-card" data-source="categories" data-cat="${categoryName}" data-index="${i}">
          <div class="catalog-img-wrap">
            <span class="catalog-cat-badge">${item.badge}</span>
            <img src="${item.img}" alt="${item.title}" />
          </div>
          <h3 class="catalog-card-title">${item.title}</h3>
          <p class="catalog-card-desc">${item.desc}</p>
          <div class="catalog-card-footer">
            <span class="catalog-price dyn-price" data-base-inr="${item.price}">${formatPrice(item.price)}</span>
            <button type="button" class="catalog-bag-btn">+ BAG</button>
          </div>
        </article>
      `)
      .join("");

    homeView.hidden = true;
    categoryView.hidden = false;
  }

  catButtons.forEach((btn) => {
    btn.addEventListener("click", () => switchCategory(btn.dataset.category || btn.textContent.trim(), true));
  });

  const backBtn = document.getElementById("backToHomeBtn");
  const logoHomeBtn = document.getElementById("logoHomeBtn");
  if (backBtn) backBtn.addEventListener("click", () => switchCategory("Home", true));
  if (logoHomeBtn) {
    logoHomeBtn.addEventListener("click", () => switchCategory("Home", true));
    logoHomeBtn.addEventListener("keydown", (e) => {
      if (e.key !== "Enter" && e.key !== " ") return;
      e.preventDefault();
      switchCategory("Home", true);
    });
  }

  document.querySelectorAll(".essential-card[data-jump-cat]").forEach((card) => {
    card.addEventListener("click", (e) => {
      e.preventDefault();
      switchCategory(card.dataset.jumpCat, true);
    });
  });

  // Global Search Bar Functionality
  const searchInput = document.getElementById("globalSearchInput");
  const searchBtn = document.getElementById("globalSearchBtn");

  function runGlobalSearch() {
    const q = (searchInput?.value || "").trim().toLowerCase();
    if (!q) {
      switchCategory("Home", true);
      return;
    }

    const allItems = [
      { ...ZIGZOO_STORE.hero, badge: "HERO", source: "hero" },
      ...ZIGZOO_STORE.topDeals.map((x, idx) => ({ ...x, badge: "TOP DEAL", source: "topDeals", index: idx })),
      ...ZIGZOO_STORE.gamersZone.map((x, idx) => ({ ...x, badge: x.category, source: "gamersZone", index: idx })),
      ...ZIGZOO_STORE.bookshelf.map((b, idx) => ({
        title: b.title,
        desc: `${b.author} — ${b.synopsis}`,
        price: b.price,
        img: b.cover,
        badge: "BOOK",
        source: "bookshelf",
        index: idx
      })),
      ...Object.values(ESSENTIAL_SECTIONS).flatMap((section) => section.items)
    ];

    const matches = allItems.filter(
      (item) =>
        item.title.toLowerCase().includes(q) ||
        (item.desc && item.desc.toLowerCase().includes(q)) ||
        (item.badge && item.badge.toLowerCase().includes(q))
    );

    catButtons.forEach((b) => b.classList.remove("active"));
    document.getElementById("catViewTag").textContent = `SEARCH RESULTS // "${q.toUpperCase()}"`;
    document.getElementById("catViewTitle").textContent = `${matches.length} OBJECT${matches.length === 1 ? "" : "S"} FOUND`;
    document.getElementById("catViewDesc").textContent = matches.length
      ? "Click any result to inspect specs, sync variants with a friend, or add to your shared bag."
      : "No matching products found. Try searching 'Sony', 'RTX', 'Canon', 'Atomic', or 'iPhone'.";

    const grid = document.getElementById("categoryProductsGrid");
    grid.innerHTML = matches
      .map((item, i) => `
        <article class="catalog-card" data-search-idx="${i}">
          <div class="catalog-img-wrap">
            <span class="catalog-cat-badge">${item.badge}</span>
            <img src="${item.img}" alt="${item.title}" />
          </div>
          <h3 class="catalog-card-title">${item.title}</h3>
          <p class="catalog-card-desc">${item.desc}</p>
          <div class="catalog-card-footer">
            <span class="catalog-price dyn-price" data-base-inr="${item.price}">${formatPrice(item.price)}</span>
            <button type="button" class="catalog-bag-btn search-add-btn" data-search-idx="${i}">+ BAG</button>
          </div>
        </article>
      `)
      .join("");

    window._lastSearchMatches = matches;
    homeView.hidden = true;
    categoryView.hidden = false;
  }

  if (searchBtn) searchBtn.addEventListener("click", runGlobalSearch);
  if (searchInput) {
    searchInput.addEventListener("keydown", (e) => {
      if (e.key === "Enter") {
        e.preventDefault();
        runGlobalSearch();
      }
    });
  }

  // 8. Dark Theme Toggle
  const ThemeBtn = document.getElementById("ThemeBtn");
  if (load("zigzoo-theme") === "dark") document.body.classList.add("dark-theme");
  if (ThemeBtn) {
    ThemeBtn.addEventListener("click", () => {
      document.body.classList.toggle("dark-theme");
      store("zigzoo-theme", document.body.classList.contains("dark-theme") ? "dark" : "light");
    });
  }

  // 9. Footer Back to Top & Collector Bulletin Subscribe
  const backToTopBtn = document.getElementById("backToTopBtn");
  if (backToTopBtn) backToTopBtn.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));

  const dispatchForm = document.getElementById("dispatchForm");
  const dispatchInput = document.getElementById("dispatchInput");
  const dispatchBtn = document.getElementById("dispatchBtn");
  if (dispatchForm && dispatchInput && dispatchBtn) {
    dispatchForm.addEventListener("submit", (e) => {
      e.preventDefault();
      if (!dispatchInput.value.trim()) return;
      flashBtn(dispatchBtn, "ON THE LIST ✓", 2500);
      dispatchBtn.style.backgroundColor = "#A7F3D0";
      dispatchInput.value = "";
      setTimeout(() => { dispatchBtn.style.backgroundColor = ""; }, 2500);
    });
  }

  // ============================================================================
  //  10. ZERO-BACKEND WEBRTC P2P CO-SHOPPING & ACCURATE FRIEND TRACKING
  // ============================================================================
  const p2pBackdrop = document.getElementById("p2pBackdrop");
  const openP2pBtn = document.getElementById("openP2pBtn");
  const p2pCloseBtn = document.getElementById("p2pCloseBtn");
  const p2pNavDot = document.getElementById("p2pNavDot");
  const p2pConnStatus = document.getElementById("p2pConnStatus");
  const p2pPeerLabel = document.getElementById("p2pPeerLabel");
  const p2pRoomUrlInput = document.getElementById("p2pRoomUrlInput");
  const p2pCopyLinkBtn = document.getElementById("p2pCopyLinkBtn");
  const p2pDemoToggleBtn = document.getElementById("p2pDemoToggleBtn");
  const p2pFollowToggleBtn = document.getElementById("p2pFollowToggleBtn");
  const p2pPeerLocationText = document.getElementById("p2pPeerLocationText");
  const p2pPeerScrollText = document.getElementById("p2pPeerScrollText");
  const p2pPeerCursor = document.getElementById("p2pPeerCursor");
  const p2pPeerCursorName = document.getElementById("p2pPeerCursorName");
  const p2pReactionStage = document.getElementById("p2pReactionStage");
  const p2pChatMessages = document.getElementById("p2pChatMessages");
  const p2pChatForm = document.getElementById("p2pChatForm");
  const p2pChatInput = document.getElementById("p2pChatInput");
  const p2pVsGrid = document.getElementById("p2pVsGrid");
  const p2pConsensusBanner = document.getElementById("p2pConsensusBanner");
  const consensusWinnerName = document.getElementById("consensusWinnerName");
  const consensusAddWinnerBtn = document.getElementById("consensusAddWinnerBtn");

  let peer = null;
  let localChannel = null;
  let dataConn = null;
  let isDemoMode = false;
  let demoInterval = null;
  let followMode = false;
  let peerCursorTarget = { x: 55, y: 42 };
  let peerCursorCurrent = { x: 55, y: 42 };

  let vsPair = [ZIGZOO_STORE.topDeals[0], ZIGZOO_STORE.topDeals[1]];
  let vsVotes = { you: null, friend: null };

  function openP2pDrawer() {
    if (!p2pBackdrop) return;
    renderVersusArena();
    p2pBackdrop.hidden = false;
    document.body.style.overflow = "hidden";
  }

  function closeP2pDrawer() {
    if (!p2pBackdrop) return;
    p2pBackdrop.hidden = true;
    document.body.style.overflow = "";
  }

  if (openP2pBtn) openP2pBtn.addEventListener("click", openP2pDrawer);
  if (p2pCloseBtn) p2pCloseBtn.addEventListener("click", closeP2pDrawer);
  if (p2pBackdrop) {
    p2pBackdrop.addEventListener("click", (e) => {
      if (e.target === p2pBackdrop) closeP2pDrawer();
    });
  }

  // Each message carries an id, so one that arrives over both WebRTC and
  // BroadcastChannel is only handled once.
  const seenMessages = new Set();
  let muteScrollUntil = 0;

  function broadcastP2P(payload) {
    const message = { ...payload, id: crypto.getRandomValues(new Uint32Array(2)).join("-") };
    if (dataConn && dataConn.open) dataConn.send(message);
    if (localChannel) {
      try { localChannel.postMessage(message); } catch (_) {}
    }
  }

  function appendRoomChat(sender, text, isPeer = false) {
    if (!p2pChatMessages) return;
    const div = document.createElement("div");
    div.className = `p2p-chat-msg ${isPeer ? "peer-msg" : ""}`;
    const name = document.createElement("strong");
    name.textContent = `${sender}:`;
    div.append(name, ` ${text}`);
    p2pChatMessages.appendChild(div);
    p2pChatMessages.scrollTop = p2pChatMessages.scrollHeight;
  }

  function triggerEmojiBurst(emoji) {
    if (!p2pReactionStage) return;
    const span = document.createElement("span");
    span.className = "floating-emoji-burst";
    span.textContent = emoji;
    span.style.left = `${20 + Math.random() * 60}%`;
    p2pReactionStage.appendChild(span);
    setTimeout(() => span.remove(), 1850);
  }

  // Smooth Multiplayer Peer Cursor Loop (60fps RAF)
  function updatePeerCursorFrame() {
    if (p2pPeerCursor && !p2pPeerCursor.hidden) {
      peerCursorCurrent.x += (peerCursorTarget.x - peerCursorCurrent.x) * 0.22;
      peerCursorCurrent.y += (peerCursorTarget.y - peerCursorCurrent.y) * 0.22;
      const px = (peerCursorCurrent.x / 100) * window.innerWidth;
      const py = (peerCursorCurrent.y / 100) * window.innerHeight;
      p2pPeerCursor.style.transform = `translate3d(${px}px, ${py}px, 0)`;
    }
    requestAnimationFrame(updatePeerCursorFrame);
  }
  requestAnimationFrame(updatePeerCursorFrame);

  // Broadcast normalized cursor coordinates & hovered product card
  let lastCursorSend = 0;
  window.addEventListener("mousemove", (e) => {
    const now = Date.now();
    if (now - lastCursorSend < 40) return;
    lastCursorSend = now;
    const hoveredCard = e.target.closest("[data-source]");
    broadcastP2P({
      type: "CURSOR",
      x: (e.clientX / window.innerWidth) * 100,
      y: (e.clientY / window.innerHeight) * 100,
      hoverSource: hoveredCard ? hoveredCard.dataset.source : null,
      hoverIndex: hoveredCard ? (hoveredCard.dataset.index ?? hoveredCard.dataset.key ?? null) : null,
      hoverTitle: hoveredCard ? (hoveredCard.querySelector("h3")?.textContent || "") : ""
    });
  }, { passive: true });

  // Broadcast normalized scroll percentage (works reliably across different screen sizes!)
  let lastScrollSend = 0;
  window.addEventListener("scroll", () => {
    const now = Date.now();
    // Don't echo back a scroll that came from following the friend.
    if (now < muteScrollUntil || now - lastScrollSend < 75) return;
    lastScrollSend = now;
    const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    const scrollRatio = Math.min(1, Math.max(0, window.scrollY / maxScroll));
    broadcastP2P({
      type: "SCROLL",
      scrollRatio,
      category: currentActiveCategory
    });
  }, { passive: true });

  // Handle incoming P2P telemetry & actions
  function handleIncomingP2P(msg) {
    if (!msg || typeof msg.type !== "string") return;
    if (typeof msg.id === "string") {
      if (seenMessages.has(msg.id)) return;
      seenMessages.add(msg.id);
      if (seenMessages.size > 500) seenMessages.delete(seenMessages.values().next().value);
    }

    if (msg.type === "CURSOR") {
      if (p2pPeerCursor) p2pPeerCursor.hidden = false;
      peerCursorTarget.x = clampNumber(msg.x, 0, 100);
      peerCursorTarget.y = clampNumber(msg.y, 0, 100);

      const hoverTitle = cleanText(msg.hoverTitle, 22);
      if (p2pPeerLocationText) {
        p2pPeerLocationText.textContent = hoverTitle
          ? `VIEWING: ${hoverTitle}`
          : `TAB: ${currentActiveCategory.toUpperCase()}`;
      }

      document.querySelectorAll(".peer-hover-highlight").forEach((el) => el.classList.remove("peer-hover-highlight"));
      if (msg.hoverSource && msg.hoverIndex != null) {
        // Compare attributes instead of building a selector from remote text.
        const target = [...document.querySelectorAll("[data-source]")].find(
          (el) => el.dataset.source === msg.hoverSource && (el.dataset.index ?? el.dataset.key) === String(msg.hoverIndex)
        );
        if (target) target.classList.add("peer-hover-highlight");
      }
    } else if (msg.type === "SCROLL") {
      const ratio = clampNumber(msg.scrollRatio, 0, 1);
      if (p2pPeerScrollText) p2pPeerScrollText.textContent = `SCROLL: ${Math.round(ratio * 100)}%`;
      if (followMode) {
        muteScrollUntil = Date.now() + 900;
        if (typeof msg.category === "string" && msg.category !== currentActiveCategory) {
          switchCategory(msg.category, false);
        }
        const maxScroll = Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
        window.scrollTo({ top: ratio * maxScroll, behavior: "smooth" });
      }
    } else if (msg.type === "CATEGORY_SYNC") {
      const category = cleanText(msg.category, 40) || "Home";
      if (p2pPeerLocationText) p2pPeerLocationText.textContent = `TAB: ${category.toUpperCase()}`;
      if (followMode) {
        muteScrollUntil = Date.now() + 900;
        switchCategory(category, false);
      }
    } else if (msg.type === "CHAT") {
      const text = cleanText(msg.text, 500);
      if (text) appendRoomChat("Friend", text, true);
    } else if (msg.type === "REACTION") {
      if (["🔥", "❤️", "👍", "💸"].includes(msg.emoji)) triggerEmojiBurst(msg.emoji);
    } else if (msg.type === "CART_SYNC") {
      // "You" on the sender's screen is "Friend" on this one.
      const incoming = cleanBag(msg.bag).map((item) => ({ ...item, addedBy: item.addedBy === "You" ? "Friend" : "You" }));
      if (msg.merge) {
        // First sync after joining: keep both people's items.
        incoming.forEach((item) => {
          if (!zigzooBag.some((mine) => mine.title === item.title)) zigzooBag.push(item);
        });
        saveAndRenderBag(true);
      } else {
        zigzooBag = incoming;
        saveAndRenderBag(false);
      }
    } else if (msg.type === "VARIANT_SYNC") {
      const swatches = [...document.querySelectorAll("#inspectColorSwatches .swatch-btn")].map((b) => b.dataset.color);
      const editions = [...document.querySelectorAll("#inspectEditionPills .ed-pill")].map((b) => b.dataset.edition);
      applySyncedVariant(
        swatches.includes(msg.color) ? msg.color : null,
        editions.includes(msg.edition) ? msg.edition : null,
        true
      );
    } else if (msg.type === "VS_PAIR") {
      const pair = Array.isArray(msg.pair) ? msg.pair.slice(0, 2).map(cleanItem).filter(Boolean) : [];
      if (pair.length !== 2) return;
      vsPair = pair;
      vsVotes = { you: null, friend: null };
      renderVersusArena();
    } else if (msg.type === "VS_VOTE") {
      if (msg.choiceIdx !== 0 && msg.choiceIdx !== 1) return;
      vsVotes.friend = msg.choiceIdx;
      renderVersusArena();
    }
  }

  // Initialize PeerJS Room (with Safe Sandbox Fallback to BroadcastChannel)

  function initPeerJS() {
    const urlParams = new URLSearchParams(window.location.search);
    const joinRoomId = urlParams.get("room");
    const myRoomId = "zigzoo-" + Array.from(crypto.getRandomValues(new Uint8Array(12)), (b) => b.toString(16).padStart(2, "0")).join("");
    const shareId = joinRoomId || myRoomId;
    const invite = new URL(window.location.href);
    invite.search = new URLSearchParams({ room: shareId }).toString();
    invite.hash = "";
    const inviteUrl = invite.href;

    if (p2pRoomUrlInput) p2pRoomUrlInput.value = inviteUrl;

    // Cross-tab fallback channel (works cleanly in Canvas & same-browser tabs)
    if (typeof BroadcastChannel !== "undefined") {
      localChannel = new BroadcastChannel(`zigzoo-room-${shareId}`);
      localChannel.onmessage = (event) => {
        if (event.data) {
          if (p2pNavDot) p2pNavDot.hidden = false;
          if (!dataConn?.open) {
            if (p2pConnStatus) p2pConnStatus.innerHTML = `<span class="p2p-dot"></span> TAB SYNC // ACTIVE`;
            if (p2pPeerLabel) p2pPeerLabel.textContent = "2 TABS IN ROOM";
          }
          handleIncomingP2P(event.data);
        }
      };
    }

    if (typeof Peer === "undefined") return;

    try {
      peer = new Peer(joinRoomId ? undefined : myRoomId, {
        config: { iceServers: [{ urls: "stun:stun.l.google.com:19302" }] },
        debug: 0
      });

      peer.on("open", () => {
        if (joinRoomId) {
          try {
            const conn = peer.connect(joinRoomId, { reliable: true });
            setupDataConnection(conn, false);
          } catch (_) {}
        }
      });

      peer.on("connection", (conn) => {
        // One friend per room: a later visitor cannot take over the session.
        if (dataConn?.open) {
          conn.on("open", () => conn.close());
          return;
        }
        setupDataConnection(conn, true);
      });

      peer.on("error", (err) => {
        // Stay in Local / Demo Mode if the signalling server is unreachable
        if (err?.type === "peer-unavailable" && p2pConnStatus) {
          p2pConnStatus.innerHTML = `<span class="p2p-dot"></span> ROOM NOT FOUND`;
        }
      });
    } catch (_) {
      peer = null;
    }
  }

  function setupDataConnection(conn, isHost) {
    dataConn = conn;
    dataConn.on("open", () => {
      if (p2pNavDot) p2pNavDot.hidden = false;
      if (p2pConnStatus) p2pConnStatus.innerHTML = `<span class="p2p-dot"></span> P2P LIVE // CONNECTED`;
      if (p2pPeerLabel) p2pPeerLabel.textContent = "2 SHOPPERS IN ROOM";
      if (p2pPeerLocationText) p2pPeerLocationText.textContent = "FRIEND VIEW: HOME";
      if (p2pPeerCursor) p2pPeerCursor.hidden = false;
      appendRoomChat("System", "Your friend joined the WebRTC Co-Shopping Room!", true);
      // Only the host sends first; otherwise the two bags would simply swap.
      if (isHost) broadcastP2P({ type: "CART_SYNC", bag: zigzooBag, merge: true });
    });

    dataConn.on("data", (data) => {
      handleIncomingP2P(data);
    });

    dataConn.on("close", () => {
      if (p2pNavDot) p2pNavDot.hidden = true;
      if (p2pConnStatus) p2pConnStatus.innerHTML = `<span class="p2p-dot"></span> DISCONNECTED`;
      if (p2pPeerLabel) p2pPeerLabel.textContent = "SOLO SESSION";
      if (p2pPeerCursor) p2pPeerCursor.hidden = true;
    });
  }

  initPeerJS();

  if (p2pCopyLinkBtn && p2pRoomUrlInput) {
    p2pCopyLinkBtn.addEventListener("click", () => {
      const copied = () => flashBtn(p2pCopyLinkBtn, "COPIED!", 1400, "fa-solid fa-check");
      const manual = () => { p2pRoomUrlInput.select(); flashBtn(p2pCopyLinkBtn, "PRESS CTRL+C", 1800); };
      if (navigator.clipboard) navigator.clipboard.writeText(p2pRoomUrlInput.value).then(copied, manual);
      else manual();
    });
  }

  if (p2pFollowToggleBtn) {
    p2pFollowToggleBtn.addEventListener("click", () => {
      followMode = !followMode;
      p2pFollowToggleBtn.classList.toggle("active", followMode);
      p2pFollowToggleBtn.innerHTML = `<i class="fa-solid fa-location-crosshairs"></i> FOLLOW FRIEND: ${followMode ? "ON" : "OFF"}`;
    });
  }

  // Simulate Friend (Demo Mode) with realistic cursor, scroll & product tracking
  if (p2pDemoToggleBtn) {
    p2pDemoToggleBtn.addEventListener("click", () => {
      isDemoMode = !isDemoMode;
      p2pDemoToggleBtn.classList.toggle("active", isDemoMode);

      if (isDemoMode) {
        p2pDemoToggleBtn.innerHTML = `<i class="fa-solid fa-stop"></i> STOP DEMO BOT`;
        if (p2pNavDot) p2pNavDot.hidden = false;
        if (p2pConnStatus) p2pConnStatus.innerHTML = `<span class="p2p-dot"></span> DEMO BOT // ACTIVE`;
        if (p2pPeerLabel) p2pPeerLabel.textContent = "YOU + ROHAN (BOT)";
        if (p2pPeerCursorName) p2pPeerCursorName.textContent = "Rohan (Friend)";
        if (p2pPeerCursor) p2pPeerCursor.hidden = false;

        appendRoomChat("Rohan (Friend)", "Hey! Checking out the deals with you 👀", true);
        triggerEmojiBurst("🔥");

        let step = 0;
        demoInterval = setInterval(() => {
          step++;
          const targetIdx = step % ZIGZOO_STORE.topDeals.length;
          const targetItem = ZIGZOO_STORE.topDeals[targetIdx];

          // Track cursor onto actual card element on screen if visible
          const cardEl = document.querySelector(`[data-source="topDeals"][data-index="${targetIdx}"]`);
          let cx = 25 + ((step * 17) % 50);
          let cy = 35 + ((step * 11) % 35);
          if (cardEl) {
            const rect = cardEl.getBoundingClientRect();
            if (rect.top > 0 && rect.top < window.innerHeight) {
              cx = ((rect.left + rect.width * 0.5) / window.innerWidth) * 100;
              cy = ((rect.top + rect.height * 0.4) / window.innerHeight) * 100;
            }
          }

          handleIncomingP2P({
            type: "CURSOR",
            x: cx,
            y: cy,
            hoverSource: "topDeals",
            hoverIndex: String(targetIdx),
            hoverTitle: targetItem.title
          });

          handleIncomingP2P({
            type: "SCROLL",
            scrollRatio: Math.min(0.85, (step % 6) * 0.16),
            category: "Home"
          });

          if (step === 2) {
            appendRoomChat("Rohan (Friend)", "That Sony WH-1000XM5 deal looks super clean!", true);
            triggerEmojiBurst("❤️");
          } else if (step === 4) {
            handleIncomingP2P({ type: "VS_VOTE", choiceIdx: 0 });
            appendRoomChat("Rohan (Friend)", `I voted for ${vsPair[0].title} in Versus!`, true);
          } else if (step === 6) {
            const botPick = ZIGZOO_STORE.gamersZone[1];
            addToBag({ ...botPick, category: botPick.category }, "Friend", false);
            appendRoomChat("Rohan (Friend)", `Added ${botPick.title} to our shared bag 🛍️`, true);
            triggerEmojiBurst("👍");
          }
        }, 2200);
      } else {
        clearInterval(demoInterval);
        p2pDemoToggleBtn.innerHTML = `<i class="fa-solid fa-robot"></i> SIMULATE FRIEND (DEMO)`;
        if (p2pNavDot) p2pNavDot.hidden = true;
        if (p2pConnStatus) p2pConnStatus.innerHTML = `<span class="p2p-dot"></span> READY // ZERO-SERVER`;
        if (p2pPeerLabel) p2pPeerLabel.textContent = "SOLO SESSION";
        if (p2pPeerLocationText) p2pPeerLocationText.textContent = "FRIEND VIEW: NOT CONNECTED";
        if (p2pPeerScrollText) p2pPeerScrollText.textContent = "SCROLL: 0%";
        if (p2pPeerCursor) p2pPeerCursor.hidden = true;
        document.querySelectorAll(".peer-hover-highlight").forEach((el) => el.classList.remove("peer-hover-highlight"));
      }
    });
  }

  if (p2pChatForm && p2pChatInput) {
    p2pChatForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const text = p2pChatInput.value.trim();
      if (!text) return;
      appendRoomChat("You", text, false);
      broadcastP2P({ type: "CHAT", sender: "Friend", text });
      p2pChatInput.value = "";
    });
  }

  document.querySelectorAll("#p2pReactionBar .react-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const emoji = btn.dataset.emoji;
      triggerEmojiBurst(emoji);
      broadcastP2P({ type: "REACTION", emoji });
    });
  });

  // ============================================================================
  //  11. SPLIT-SCREEN VERSUS COMPARISON & CONSENSUS WINNER
  // ============================================================================
  function renderVersusArena() {
    if (!p2pVsGrid) return;

    p2pVsGrid.innerHTML = vsPair
      .map((item, idx) => {
        const youVoted = vsVotes.you === idx;
        const friendVoted = vsVotes.friend === idx;
        return `
          <div class="vs-item-card">
            <div class="vs-item-img">
              <img src="${escapeHTML(item.img)}" alt="${escapeHTML(item.title)}" />
            </div>
            <h4 class="vs-item-title">${escapeHTML(item.title)}</h4>
            <span class="vs-item-price">${formatPrice(item.price)}</span>
            <div class="vs-votes-row">
              ${youVoted ? `<span class="vote-chip">YOU ✓</span>` : ""}
              ${friendVoted ? `<span class="vote-chip">FRIEND ✓</span>` : ""}
            </div>
            <button type="button" class="vs-vote-btn ${youVoted ? "voted" : ""}" data-vs-vote="${idx}">
              ${youVoted ? "VOTED ★" : "VOTE THIS"}
            </button>
          </div>
        `;
      })
      .join("");

    if (p2pConsensusBanner) {
      if (vsVotes.you !== null && vsVotes.you === vsVotes.friend) {
        const winner = vsPair[vsVotes.you];
        if (consensusWinnerName) consensusWinnerName.textContent = winner.title;
        // Celebrate once, not on every re-render.
        if (p2pConsensusBanner.hidden) triggerEmojiBurst("🎉");
        p2pConsensusBanner.hidden = false;
      } else {
        p2pConsensusBanner.hidden = true;
      }
    }
  }

  if (p2pVsGrid) {
    p2pVsGrid.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-vs-vote]");
      if (!btn) return;
      const idx = Number(btn.dataset.vsVote);
      vsVotes.you = idx;
      renderVersusArena();
      broadcastP2P({ type: "VS_VOTE", choiceIdx: idx });
    });
  }

  const p2pLoadRandomVsBtn = document.getElementById("p2pLoadRandomVsBtn");
  if (p2pLoadRandomVsBtn) {
    p2pLoadRandomVsBtn.addEventListener("click", () => {
      const pool = [...ZIGZOO_STORE.topDeals, ...ZIGZOO_STORE.gamersZone];
      const i1 = Math.floor(Math.random() * pool.length);
      let i2 = Math.floor(Math.random() * pool.length);
      if (i2 === i1) i2 = (i1 + 1) % pool.length;
      vsPair = [pool[i1], pool[i2]];
      vsVotes = { you: null, friend: null };
      renderVersusArena();
      broadcastP2P({ type: "VS_PAIR", pair: vsPair });
    });
  }

  if (consensusAddWinnerBtn) {
    consensusAddWinnerBtn.addEventListener("click", () => {
      if (vsVotes.you === null) return;
      const winner = vsPair[vsVotes.you];
      addToBag({ ...winner, category: "CONSENSUS WINNER" }, "You");
      flashBtn(consensusAddWinnerBtn, "WINNER ADDED ✓");
    });
  }

  // ============================================================================
  //  12. PRODUCT INSPECTOR MODAL (WITH SYNCHRONIZED VARIANTS & VERSUS SEND)
  // ============================================================================
  const inspectBackdrop = document.getElementById("inspectBackdrop");
  const inspectCloseBtn = document.getElementById("inspectCloseBtn");
  const inspectImgStage = document.getElementById("inspectImgStage");
  const inspectImg = document.getElementById("inspectImg");
  const zoomStatusPill = document.getElementById("zoomStatusPill");
  const inspectSyncIndicator = document.getElementById("inspectSyncIndicator");
  const selectedColorLabel = document.getElementById("selectedColorLabel");
  let currentInspectedProduct = null;
  let activeColorVariant = "Matte Obsidian";
  let activeEditionVariant = "Standard";

  function applySyncedVariant(color, edition, fromPeer = false) {
    if (color) {
      activeColorVariant = color;
      if (selectedColorLabel) selectedColorLabel.textContent = color;
      document.querySelectorAll("#inspectColorSwatches .swatch-btn").forEach((btn) => {
        btn.classList.toggle("active", btn.dataset.color === color);
      });
    }
    if (edition) {
      activeEditionVariant = edition;
      document.querySelectorAll("#inspectEditionPills .ed-pill").forEach((btn) => {
        btn.classList.toggle("active", btn.dataset.edition === edition);
      });
    }
    if (fromPeer && inspectSyncIndicator) {
      inspectSyncIndicator.hidden = false;
      setTimeout(() => { inspectSyncIndicator.hidden = true; }, 1800);
    }
  }

  document.querySelectorAll("#inspectColorSwatches .swatch-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      applySyncedVariant(btn.dataset.color, null, false);
      broadcastP2P({ type: "VARIANT_SYNC", color: btn.dataset.color, edition: activeEditionVariant });
    });
  });

  document.querySelectorAll("#inspectEditionPills .ed-pill").forEach((btn) => {
    btn.addEventListener("click", () => {
      applySyncedVariant(null, btn.dataset.edition, false);
      broadcastP2P({ type: "VARIANT_SYNC", color: activeColorVariant, edition: btn.dataset.edition });
    });
  });

  function openProductInspector(product) {
    if (!inspectBackdrop || !product) return;
    currentInspectedProduct = product;
    applySyncedVariant("Matte Obsidian", "Standard", false);

    const catLabel = (product.category || product.badge || "ZIGZOO ARCHIVE").toUpperCase();
    document.getElementById("inspectTopCategory").textContent = `INSPECT_OBJ // ${catLabel}`;
    document.getElementById("inspectBottomCategory").textContent = catLabel;
    document.getElementById("inspectTitle").textContent = product.title;
    document.getElementById("inspectDesc").textContent = product.desc || "";
    document.getElementById("inspectMiniRating").textContent = product.rating || "★ 4.9";

    const inspectPriceEl = document.getElementById("inspectPrice");
    const inspectBtnPriceEl = document.getElementById("inspectBtnPrice");
    if (inspectPriceEl) {
      inspectPriceEl.dataset.baseInr = product.price;
      inspectPriceEl.textContent = formatPrice(product.price);
    }
    if (inspectBtnPriceEl) {
      inspectBtnPriceEl.dataset.baseInr = product.price;
      inspectBtnPriceEl.textContent = formatPrice(product.price);
    }

    const oldPriceEl = document.getElementById("inspectOldPrice");
    if (oldPriceEl) {
      if (product.oldPrice) {
        oldPriceEl.dataset.baseInr = product.oldPrice;
        oldPriceEl.textContent = formatPrice(product.oldPrice);
        oldPriceEl.style.display = "inline";
      } else {
        oldPriceEl.style.display = "none";
      }
    }

    inspectImg.src = product.img;
    inspectImg.alt = product.title;
    inspectImgStage.classList.remove("is-zoomed");
    inspectImg.style.transformOrigin = "center center";
    zoomStatusPill.innerHTML = '<i class="fa-solid fa-magnifying-glass-plus"></i> 1.0X // CLICK TO ZOOM';

    inspectBackdrop.hidden = false;
    document.body.style.overflow = "hidden";
  }

  function closeProductInspector() {
    if (!inspectBackdrop) return;
    inspectBackdrop.hidden = true;
    document.body.style.overflow = "";
  }

  if (inspectCloseBtn) inspectCloseBtn.addEventListener("click", closeProductInspector);
  if (inspectBackdrop) {
    inspectBackdrop.addEventListener("click", (e) => {
      if (e.target === inspectBackdrop) closeProductInspector();
    });
  }

  if (inspectImgStage && inspectImg) {
    inspectImgStage.addEventListener("click", (e) => {
      const zoomed = inspectImgStage.classList.toggle("is-zoomed");
      if (zoomed) {
        zoomStatusPill.innerHTML = '<i class="fa-solid fa-magnifying-glass-minus"></i> 2.4X // CLICK TO RESET';
        const rect = inspectImgStage.getBoundingClientRect();
        inspectImg.style.transformOrigin = `${((e.clientX - rect.left) / rect.width) * 100}% ${((e.clientY - rect.top) / rect.height) * 100}%`;
      } else {
        zoomStatusPill.innerHTML = '<i class="fa-solid fa-magnifying-glass-plus"></i> 1.0X // CLICK TO ZOOM';
        inspectImg.style.transformOrigin = "center center";
      }
    });

    inspectImgStage.addEventListener("mousemove", (e) => {
      if (!inspectImgStage.classList.contains("is-zoomed")) return;
      const rect = inspectImgStage.getBoundingClientRect();
      inspectImg.style.transformOrigin = `${((e.clientX - rect.left) / rect.width) * 100}% ${((e.clientY - rect.top) / rect.height) * 100}%`;
    }, { passive: true });
  }

  const inspectSendToVsBtn = document.getElementById("inspectSendToVsBtn");
  if (inspectSendToVsBtn) {
    inspectSendToVsBtn.addEventListener("click", () => {
      if (!currentInspectedProduct) return;
      const rival = vsPair.find((p) => p.title !== currentInspectedProduct.title) || ZIGZOO_STORE.topDeals[0];
      vsPair = [currentInspectedProduct, rival];
      vsVotes = { you: null, friend: null };
      broadcastP2P({ type: "VS_PAIR", pair: vsPair });
      closeProductInspector();
      openP2pDrawer();
    });
  }

  function getProductFromElement(el) {
    if (el.closest(".hero-right-col")) return ZIGZOO_STORE.hero;
    if (el.closest(".book-detail-card")) {
      const b = ZIGZOO_STORE.bookshelf[activeBookIndex];
      return { title: b.title, price: b.price, img: b.cover, category: `READING ROOM // ${b.genre}`, desc: `${b.author} — ${b.synopsis} (${b.specs})`, rating: "★ 4.9" };
    }
    const searchCard = el.closest("[data-search-idx]");
    if (searchCard && window._lastSearchMatches) {
      return window._lastSearchMatches[Number(searchCard.dataset.searchIdx)];
    }
    const card = el.closest("[data-source]");
    if (!card) return null;

    const src = card.dataset.source;
    const idx = Number(card.dataset.index);
    if (src === "topDeals") return { ...ZIGZOO_STORE.topDeals[idx], category: "TOP DEAL" };
    if (src === "spotlights") {
      const s = ZIGZOO_STORE.spotlights[card.dataset.key];
      return { ...s, category: s.badge };
    }
    if (src === "winterSale") {
      const w = ZIGZOO_STORE.winterSale.items[idx];
      return { title: w.title, price: w.price, emoji: w.emoji, category: "WINTER COZY EDIT", desc: w.sub };
    }
    if (src === "gamersZone") return ZIGZOO_STORE.gamersZone[idx];
    if (src === "categories") {
      const c = ZIGZOO_STORE.categories[card.dataset.cat].items[idx];
      return { ...c, category: c.badge };
    }
    return null;
  }

  // ============================================================================
  //  13. SHARED P2P SHOPPING BAG SYSTEM (YOUR_BAG)
  // ============================================================================
  const bagBackdrop = document.getElementById("bagBackdrop");
  const bagCloseBtn = document.getElementById("bagCloseBtn");
  const bagContinueBtn = document.getElementById("bagContinueBtn");
  const bagItemsList = document.getElementById("bagItemsList");
  const bagEmptyState = document.getElementById("bagEmptyState");
  const bagFooter = document.getElementById("bagFooter");
  const bagBadgeCount = document.getElementById("bagBadgeCount");
  const bagDrawerCount = document.getElementById("bagDrawerCount");
  const bagTotalPrice = document.getElementById("bagTotalPrice");
  const bagSplitPrice = document.getElementById("bagSplitPrice");
  const shippingStatusText = document.getElementById("shippingStatusText");
  const shippingFill = document.getElementById("shippingFill");
  const bagClearBtn = document.getElementById("bagClearBtn");
  const bagCheckoutBtn = document.getElementById("bagCheckoutBtn");
  const navbarCartBtn = document.querySelector(".cart-btn");

  let zigzooBag = cleanBag(loadJSON("zigzoo-bag", []));

  function saveAndRenderBag(shouldBroadcast = true) {
    store("zigzoo-bag", JSON.stringify(zigzooBag));

    const totalItems = zigzooBag.reduce((sum, item) => sum + item.qty, 0);
    const totalInr = zigzooBag.reduce((sum, item) => sum + item.price * item.qty, 0);

    if (bagBadgeCount) bagBadgeCount.textContent = totalItems;
    if (bagDrawerCount) bagDrawerCount.textContent = totalItems;
    if (bagTotalPrice) bagTotalPrice.textContent = formatPrice(totalInr);
    if (bagSplitPrice) bagSplitPrice.textContent = `${formatPrice(Math.round(totalInr / 2))} / person`;

    const freeThreshold = FREE_SHIPPING_INR;
    const pct = Math.min(100, Math.round((totalInr / freeThreshold) * 100));
    if (shippingFill) shippingFill.style.width = `${pct}%`;
    if (shippingStatusText) {
      if (totalInr >= freeThreshold) {
        shippingStatusText.innerHTML = `🎉 Unlocked <strong>FREE KRAFT EXPRESS SHIPPING!</strong>`;
      } else {
        shippingStatusText.innerHTML = `Add <strong>${formatPrice(freeThreshold - totalInr)}</strong> more for <strong>FREE KRAFT EXPRESS SHIPPING</strong>`;
      }
    }

    if (shouldBroadcast) {
      broadcastP2P({ type: "CART_SYNC", bag: zigzooBag });
    }

    if (!bagItemsList) return;
    if (zigzooBag.length === 0) {
      bagItemsList.innerHTML = "";
      if (bagEmptyState) {
        bagEmptyState.hidden = false;
        bagItemsList.appendChild(bagEmptyState);
      }
      if (bagFooter) bagFooter.hidden = true;
      return;
    }

    if (bagFooter) bagFooter.hidden = false;
    bagItemsList.innerHTML = zigzooBag
      .map((item, index) => {
        const who = item.addedBy || "You";
        const isFriend = who === "Friend";
        return `
          <div class="bag-item-card">
            <div class="bag-item-thumb">
              ${item.emoji ? `<span>${escapeHTML(item.emoji)}</span>` : item.img ? `<img src="${escapeHTML(item.img)}" alt="${escapeHTML(item.title)}" />` : `<span>🛍️</span>`}
            </div>
            <div class="bag-item-info">
              <div class="bag-item-meta-row">
                <span class="bag-item-cat">${escapeHTML(item.category)}</span>
                <span class="added-by-badge ${isFriend ? "friend" : "you"}">ADDED BY ${who.toUpperCase()}</span>
              </div>
              <h4 class="bag-item-title">${escapeHTML(item.title)}</h4>
              <div class="bag-item-bottom">
                <span class="bag-item-price">${formatPrice(item.price * item.qty)}</span>
                <div class="bag-qty-controls">
                  <button type="button" class="qty-btn" data-action="dec" data-index="${index}">-</button>
                  <span class="qty-val">${item.qty}</span>
                  <button type="button" class="qty-btn" data-action="inc" data-index="${index}">+</button>
                  <button type="button" class="bag-remove-btn" data-action="del" data-index="${index}">
                    <i class="fa-solid fa-trash-can"></i>
                  </button>
                </div>
              </div>
            </div>
          </div>
        `;
      })
      .join("");
  }

  function addToBag(product, addedBy = "You", shouldBroadcast = true) {
    if (!product) return;
    const existing = zigzooBag.find((item) => item.title === product.title);
    if (existing) {
      existing.qty = Math.min(99, existing.qty + 1);
    } else {
      zigzooBag.push({
        title: product.title,
        price: Number(product.price) || 0,
        category: (product.category || product.badge || "STUDIO PICK").toUpperCase(),
        img: product.img || "",
        emoji: product.emoji || "",
        addedBy,
        qty: 1
      });
    }
    saveAndRenderBag(shouldBroadcast);
  }

  function openBagDrawer() {
    if (!bagBackdrop) return;
    saveAndRenderBag(false);
    bagBackdrop.hidden = false;
    document.body.style.overflow = "hidden";
  }

  function closeBagDrawer() {
    if (!bagBackdrop) return;
    bagBackdrop.hidden = true;
    document.body.style.overflow = "";
  }

  if (navbarCartBtn) navbarCartBtn.addEventListener("click", openBagDrawer);
  if (bagCloseBtn) bagCloseBtn.addEventListener("click", closeBagDrawer);
  if (bagContinueBtn) bagContinueBtn.addEventListener("click", closeBagDrawer);
  if (bagBackdrop) bagBackdrop.addEventListener("click", (e) => { if (e.target === bagBackdrop) closeBagDrawer(); });

  if (bagItemsList) {
    bagItemsList.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-action]");
      if (!btn) return;
      const idx = Number(btn.dataset.index);
      if (!zigzooBag[idx]) return;
      if (btn.dataset.action === "inc") zigzooBag[idx].qty = Math.min(99, zigzooBag[idx].qty + 1);
      else if (btn.dataset.action === "dec") {
        zigzooBag[idx].qty -= 1;
        if (zigzooBag[idx].qty <= 0) zigzooBag.splice(idx, 1);
      } else if (btn.dataset.action === "del") zigzooBag.splice(idx, 1);
      saveAndRenderBag(true);
    });
  }

  if (bagClearBtn) bagClearBtn.addEventListener("click", () => { zigzooBag = []; saveAndRenderBag(true); });
  if (bagCheckoutBtn) {
    bagCheckoutBtn.addEventListener("click", () => {
      if (bagCheckoutBtn.disabled) return;
      bagCheckoutBtn.disabled = true;
      flashBtn(bagCheckoutBtn, "SHARED ORDER DISPATCHED!", 1400, "fa-solid fa-check");
      bagCheckoutBtn.style.backgroundColor = "#A7F3D0";
      bagCheckoutBtn.style.color = "#111111";
      setTimeout(() => {
        zigzooBag = [];
        saveAndRenderBag(true);
        bagCheckoutBtn.disabled = false;
        bagCheckoutBtn.style.backgroundColor = "";
        bagCheckoutBtn.style.color = "";
        closeBagDrawer();
      }, 1400);
    });
  }

  document.addEventListener("click", (e) => {
    const addBtn = e.target.closest(".hero-add-btn, .bag-btn, .catalog-bag-btn, .card-btn, .winter-add-btn, #addSingleBookBtn");
    if (addBtn) {
      const prod = getProductFromElement(addBtn);
      if (prod) {
        addToBag(prod, "You");
        flashBtn(addBtn);
      }
      return;
    }

    if (e.target.closest(".winter-cta-btn")) {
      addToBag({ title: ZIGZOO_STORE.winterSale.bundleTitle, price: ZIGZOO_STORE.winterSale.bundlePrice, category: "WINTER BUNDLE", emoji: "🎁" }, "You");
      flashBtn(e.target.closest(".winter-cta-btn"), "WINTER BOX ADDED ✓");
      return;
    }

    if (e.target.closest("#addAllBooksBtn")) {
      ZIGZOO_STORE.bookshelf.forEach((b) => addToBag({ title: b.title, price: b.price, category: b.genre, img: b.cover }, "You"));
      flashBtn(e.target.closest("#addAllBooksBtn"), "ALL 6 ADDED ✓");
      return;
    }

    if (e.target.closest("#inspectAddBagBtn") && currentInspectedProduct) {
      const variantTitle = `${currentInspectedProduct.title} (${activeColorVariant}, ${activeEditionVariant})`;
      addToBag({ ...currentInspectedProduct, title: variantTitle }, "You");
      flashBtn(e.target.closest("#inspectAddBagBtn"), "ADDED TO SHARED BAG!", 950, "fa-solid fa-check");
      return;
    }

    if (e.target.closest(".deal-card, .spotlight-card, .catalog-card, .hero-right-card, .book-cover-frame")) {
      const prod = getProductFromElement(e.target);
      if (prod) openProductInspector(prod);
    }
  });

  // ============================================================================
  //  14. ZIGGY CONCIERGE AI MODAL
  // ============================================================================
  const ziggyModal = document.getElementById("ziggyModal");
  const askZiggyNavBtn = document.querySelector(".AI-btn");
  const launchTerminalBtn = document.getElementById("launchTerminalBtn");
  const ziggyCloseBtn = document.getElementById("ziggyCloseBtn");
  const ziggyChatFeed = document.getElementById("ziggyChatFeed");
  const ziggyForm = document.getElementById("ziggyForm");
  const ziggyInput = document.getElementById("ziggyInput");

  function openZiggyModal() {
    if (!ziggyModal) return;
    ziggyModal.hidden = false;
    document.body.style.overflow = "hidden";
    if (ziggyInput) ziggyInput.focus();
  }
  function closeZiggyModal() {
    if (!ziggyModal) return;
    ziggyModal.hidden = true;
    document.body.style.overflow = "";
  }
  function handleZiggyQuery(q) {
    const clean = q.trim();
    if (!clean || !ziggyChatFeed) return;
    const userMsg = document.createElement("div");
    userMsg.className = "ziggy-msg user-msg";
    userMsg.textContent = clean;
    ziggyChatFeed.appendChild(userMsg);
    const key = clean.toLowerCase();
    let reply = "✨ Everything in the <strong>ZIGZOO</strong> catalog is bench-tested and dispatches within 24–48h in plastic-free kraft wrap! Tap <strong>CO-SHOP</strong> in the navbar to invite a friend via WebRTC.";
    if (key.includes("winter") || key.includes("gift")) reply = `❄️ Our <strong>Winter Comfort Hamper (${formatPrice(ZIGZOO_STORE.winterSale.bundlePrice)})</strong> includes a Monte Carlo Merino Muffler, Vahdam Darjeeling Tea, Soy Candle & Jockey Thermal Socks!`;
    else if (key.includes("studio") || key.includes("headphone") || key.includes("sony")) reply = `🎧 <strong>Sony WH-1000XM5 ANC Headphones (${formatPrice(24999)})</strong> feature 30-hour battery life, 8 mics & industry-leading noise cancellation.`;
    else if (key.includes("deliver") || key.includes("time")) reply = `🚚 Dispatched within <strong>24–48 hours</strong> from Kolkata & Bengaluru! Free shipping on orders over ${formatPrice(999)}.`;

    setTimeout(() => {
      ziggyChatFeed.insertAdjacentHTML("beforeend", `<div class="ziggy-msg bot-msg">${reply}</div>`);
      ziggyChatFeed.scrollTop = ziggyChatFeed.scrollHeight;
    }, 300);
  }

  if (askZiggyNavBtn) askZiggyNavBtn.addEventListener("click", openZiggyModal);
  if (launchTerminalBtn) launchTerminalBtn.addEventListener("click", openZiggyModal);
  if (ziggyCloseBtn) ziggyCloseBtn.addEventListener("click", closeZiggyModal);
  if (ziggyModal) ziggyModal.addEventListener("click", (e) => { if (e.target === ziggyModal) closeZiggyModal(); });
  document.querySelectorAll(".prompt-pill").forEach((pill) => pill.addEventListener("click", () => handleZiggyQuery(pill.dataset.prompt || pill.textContent)));
  if (ziggyForm && ziggyInput) {
    ziggyForm.addEventListener("submit", (e) => {
      e.preventDefault();
      handleZiggyQuery(ziggyInput.value);
      ziggyInput.value = "";
    });
  }

  // ============================================================================
  //  15. MEMBER PROFILE DRAWER & LIVE CURRENCY SYNC
  // ============================================================================
  const profileBackdrop = document.getElementById("profileBackdrop");
  const navbarProfileBtn = document.querySelector(".profile-btn");
  const profileCloseBtn = document.getElementById("profileCloseBtn");
  const profileHandleInput = document.getElementById("profileHandleInput");
  const profilePincodeInput = document.getElementById("profilePincodeInput");
  const profileDisplayName = document.getElementById("profileDisplayName");
  const profileLocationText = document.getElementById("profileLocationText");
  const profileBigInitial = document.getElementById("profileBigInitial");
  const navCoinInner = document.querySelector(".profile-btn .coin-inner");
  const currencyBtns = document.querySelectorAll(".curr-btn");
  const courierBtns = document.querySelectorAll(".courier-btn");
  const courierStatusTag = document.getElementById("courierStatusTag");
  const saveProfileBtn = document.getElementById("saveProfileBtn");

  function updateAllStorePrices(currencyCode) {
    activeCurrency = currencyCode;
    document.querySelectorAll("[data-base-inr]").forEach((el) => {
      const base = Number(el.dataset.baseInr) || 0;
      el.textContent = formatPrice(base, currencyCode);
    });
    const expressShipVal = document.querySelector(".profile-stats-card .val-green");
    if (expressShipVal) expressShipVal.textContent = `ACTIVE (FREE > ${formatPrice(FREE_SHIPPING_INR, currencyCode)})`;
    renderVersusArena();
    saveAndRenderBag(false);
  }

  function applyProfileUI(data) {
    const handle = cleanText(data.handle, 24).trim() || "Explorer X";
    const pincode = /^\d{6}$/.test(data.pincode) ? data.pincode : "700114";
    const currency = Object.hasOwn(currencyConfig, data.currency) ? data.currency : "INR";
    const courier = data.courier || "EXPRESS";

    if (profileHandleInput) profileHandleInput.value = handle;
    if (profilePincodeInput) profilePincodeInput.value = pincode;
    if (profileDisplayName) profileDisplayName.textContent = handle;
    if (profileLocationText) profileLocationText.textContent = `Panihati, WB • ${pincode}`;

    const initial = handle === "Explorer X" ? "X" : handle.charAt(0).toUpperCase();
    if (profileBigInitial) profileBigInitial.textContent = initial;
    if (navCoinInner) navCoinInner.textContent = initial;

    currencyBtns.forEach((btn) => btn.classList.toggle("active", btn.dataset.currency === currency));
    courierBtns.forEach((btn) => {
      const isMatch = btn.dataset.courier === courier;
      btn.classList.toggle("active", isMatch);
      if (isMatch && courierStatusTag) courierStatusTag.textContent = btn.dataset.label || courier;
    });

    updateAllStorePrices(currency);
  }

  applyProfileUI(savedProfile);

  function openProfileDrawer() {
    if (!profileBackdrop) return;
    profileBackdrop.hidden = false;
    document.body.style.overflow = "hidden";
  }
  function closeProfileDrawer() {
    if (!profileBackdrop) return;
    profileBackdrop.hidden = true;
    document.body.style.overflow = "";
  }

  if (navbarProfileBtn) navbarProfileBtn.addEventListener("click", openProfileDrawer);
  if (profileCloseBtn) profileCloseBtn.addEventListener("click", closeProfileDrawer);
  if (profileBackdrop) profileBackdrop.addEventListener("click", (e) => { if (e.target === profileBackdrop) closeProfileDrawer(); });

  if (profileHandleInput) {
    profileHandleInput.addEventListener("input", () => {
      const val = profileHandleInput.value.trim() || "Explorer X";
      if (profileDisplayName) profileDisplayName.textContent = val;
      if (profileBigInitial) profileBigInitial.textContent = val === "Explorer X" ? "X" : val.charAt(0).toUpperCase();
    });
  }
  if (profilePincodeInput) {
    profilePincodeInput.addEventListener("input", () => {
      profilePincodeInput.value = profilePincodeInput.value.replace(/\D/g, "");
      if (profileLocationText) profileLocationText.textContent = `Panihati, WB • ${profilePincodeInput.value || "700114"}`;
    });
  }

  currencyBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      currencyBtns.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      updateAllStorePrices(btn.dataset.currency || "INR");
    });
  });

  courierBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      courierBtns.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      if (courierStatusTag) courierStatusTag.textContent = btn.dataset.label || btn.dataset.courier;
    });
  });

  if (saveProfileBtn) {
    saveProfileBtn.addEventListener("click", () => {
      const updated = {
        handle: profileHandleInput?.value.trim() || "Explorer X",
        pincode: profilePincodeInput?.value.trim() || "700114",
        currency: document.querySelector(".curr-btn.active")?.dataset.currency || "INR",
        courier: document.querySelector(".courier-btn.active")?.dataset.courier || "EXPRESS"
      };
      store("zigzoo-profile", JSON.stringify(updated));
      applyProfileUI(updated);
      flashBtn(saveProfileBtn, "SAVED TO ARCHIVE ✓");
      setTimeout(closeProfileDrawer, 900);
    });
  }

  // 16. Global Escape Key Handler
  document.addEventListener("keydown", (e) => {
    if (e.key !== "Escape") return;
    if (inspectBackdrop && !inspectBackdrop.hidden) closeProductInspector();
    if (bagBackdrop && !bagBackdrop.hidden) closeBagDrawer();
    if (ziggyModal && !ziggyModal.hidden) closeZiggyModal();
    if (profileBackdrop && !profileBackdrop.hidden) closeProfileDrawer();
    if (p2pBackdrop && !p2pBackdrop.hidden) closeP2pDrawer();
  });
});

// Scroll reveal: sections and cards fade and slide up as they enter the screen.
window.addEventListener("DOMContentLoaded", () => {
  // Skip for people who ask for less motion; everything simply stays visible.
  if (!("IntersectionObserver" in window) || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  const SELECTOR = [
    ".deals-header", ".deal-card", ".ziggy-banner",
    ".spotlights-header", ".spotlight-card",
    ".standard-header", ".standard-card",
    ".essential-header", ".essential-card",
    ".winter-banner",
    ".catalog-header", ".catalog-card",
    ".bookshelf-header", ".shelf-card", ".book-detail-card",
    ".category-banner-card", ".footer-container"
  ].join(",");

  const DISTANCE = 50;  // pixels the element travels upwards
  const DURATION = 700; // milliseconds
  const STAGGER = 120;  // delay between neighbours that appear together

  const observer = new IntersectionObserver((entries) => {
    entries
      .filter((entry) => entry.isIntersecting)
      .forEach((entry, order) => {
        const el = entry.target;
        observer.unobserve(el);
        el.classList.remove("reveal");
        // "translate" is separate from "transform", so card hover effects still work.
        el.animate(
          [{ opacity: 0, translate: `0 ${DISTANCE}px` }, { opacity: 1, translate: "0 0" }],
          { duration: DURATION, delay: order * STAGGER, easing: "cubic-bezier(0.22, 1, 0.36, 1)", fill: "backwards" }
        );
      });
  }, { rootMargin: "0px 0px -8% 0px" });

  function watch(root) {
    root.querySelectorAll(SELECTOR).forEach((el) => {
      el.classList.add("reveal");
      observer.observe(el);
    });
  }

  watch(document);

  // Category and search results are rebuilt on demand, so watch the new cards too.
  const grid = document.getElementById("categoryProductsGrid");
  if (grid) new MutationObserver(() => watch(grid)).observe(grid, { childList: true });
});
