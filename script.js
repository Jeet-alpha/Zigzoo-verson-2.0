window.addEventListener("DOMContentLoaded", () => {
  // =========================================
  // 1. GSAP SCROLL-SCRUBBED HERO VIDEO
  // =========================================
  gsap.registerPlugin(ScrollTrigger);

  const video = document.getElementById("scrollVideo");
  if (video) {
    let targetTime = 0;
    let currentTime = 0;

    function setupVideoScroll() {
      const duration = video.duration || 12;

      ScrollTrigger.create({
        trigger: ".hero-frame",
        start: () => {
          const header = document.querySelector(".top-sticky-header");
          return `top ${header ? header.offsetHeight + 20 : 170}px`;
        },
        end: "+=2400",
        pin: true,
        onUpdate: (self) => {
          targetTime = self.progress * duration;
        }
      });

      function renderSmoothFrame() {
        currentTime += (targetTime - currentTime) * 0.12;
        if (Math.abs(video.currentTime - currentTime) > 0.01 && video.readyState >= 2) {
          video.currentTime = currentTime;
        }
        requestAnimationFrame(renderSmoothFrame);
      }
      requestAnimationFrame(renderSmoothFrame);
    }

    if (video.readyState >= 1) {
      setupVideoScroll();
    } else {
      video.addEventListener("loadedmetadata", setupVideoScroll);
    }

    document.addEventListener("touchstart", () => {
      video.play().then(() => video.pause()).catch(() => {});
    }, { once: true });
  }

  // =========================================
  // 2. TOP DEALS HORIZONTAL CAROUSEL
  // =========================================
  const track = document.getElementById("dealsTrack");
  const prevBtn = document.getElementById("prevBtn");
  const nextBtn = document.getElementById("nextBtn");
  const scrollAmount = 288;

  if (track && prevBtn && nextBtn) {
    nextBtn.addEventListener("click", () => {
      track.scrollBy({ left: scrollAmount, behavior: "smooth" });
    });

    prevBtn.addEventListener("click", () => {
      track.scrollBy({ left: -scrollAmount, behavior: "smooth" });
    });
  }

  // =========================================
  // 3. ZIGGY TERMINAL BUTTON
  // =========================================
  const launchTerminalBtn = document.getElementById("launchTerminalBtn");
  if (launchTerminalBtn) {
    launchTerminalBtn.addEventListener("click", () => {
      const ziggyModal = document.getElementById("ziggyModal");
      if (ziggyModal) {
        ziggyModal.classList.add("open");
      }
    });
  }

  // =========================================
  // 4. INTERACTIVE ZIGZOO BOOKSHELF
  // =========================================
  const zigzooBooks = [
    {
      genre: "INDUSTRIAL DESIGN",
      specs: "368 PAGES // PAPERBACK",
      author: "DON NORMAN",
      title: "The Design of Everyday Things",
      synopsis: "Why some objects delight us while others frustrate—an indispensable manual on intuitive product craft.",
      quote: "“Good design is actually a lot harder to notice than poor design, in part because good designs fit our needs so well that the design is invisible.”",
      price: "₹549",
      cover: "book-cover.jpg"
    },
    {
      genre: "AUTOBIOGRAPHY",
      specs: "196 PAGES // PAPERBACK",
      author: "A.P.J. ABDUL KALAM",
      title: "Wings of Fire",
      synopsis: "An inspiring chronicle of resilience, aerospace engineering, and dreaming big against all odds.",
      quote: "“Dream, dream, dream. Dreams transform into thoughts and thoughts result in action.”",
      price: "₹349",
      cover: "wings-of-fire.jpg"
    },
    {
      genre: "BEHAVIORAL SCIENCE",
      specs: "320 PAGES // HARDCOVER",
      author: "JAMES CLEAR",
      title: "Atomic Habits",
      synopsis: "Tiny changes, remarkable results—a practical framework for building good habits and breaking bad ones.",
      quote: "“You do not rise to the level of your goals. You fall to the level of your systems.”",
      price: "₹499",
      cover: "atomic-habits.jpg"
    },
    {
      genre: "CREATIVE PROCESS",
      specs: "224 PAGES // PAPERBACK",
      author: "AUSTIN KLEON",
      title: "Show Your Work!",
      synopsis: "Ten ways to share your creativity and get discovered without feeling like a self-promoting machine.",
      quote: "“Carve out a space for yourself online, somewhere where you can express yourself and share your work.”",
      price: "₹399",
      cover: "show-your-work.jpg"
    },
    {
      genre: "ART & PHILOSOPHY",
      specs: "432 PAGES // CLOTHBOUND",
      author: "RICK RUBIN",
      title: "The Creative Act: A Way of Being",
      synopsis: "A luminous meditation on noticing the world deeply and bringing unseen ideas into physical reality.",
      quote: "“Look for what you notice but no one else sees.”",
      price: "₹799",
      cover: "creative-act.jpg"
    },
    {
      genre: "SOFTWARE CRAFT",
      specs: "464 PAGES // PAPERBACK",
      author: "ROBERT C. MARTIN",
      title: "Clean Code",
      synopsis: "A handbook of agile software craftsmanship for writing readable, resilient, and elegant codebases.",
      quote: "“Clean code always looks like it was written by someone who cares.”",
      price: "₹649",
      cover: "clean-code.jpg"
    }
  ];

  const spines = document.querySelectorAll(".book-spine");
  spines.forEach((spine) => {
    spine.addEventListener("click", () => {
      spines.forEach((s) => s.classList.remove("active"));
      spine.classList.add("active");

      const book = zigzooBooks[Number(spine.dataset.index)];
      if (!book) return;

      document.getElementById("bookGenre").textContent = book.genre;
      document.getElementById("bookSpecs").textContent = book.specs;
      document.getElementById("bookAuthor").textContent = book.author;
      document.getElementById("bookTitle").textContent = book.title;
      document.getElementById("bookSynopsis").textContent = book.synopsis;
      document.getElementById("bookQuote").textContent = book.quote;
      document.getElementById("bookPrice").textContent = book.price;
      document.getElementById("bookCoverImg").src = book.cover;
    });
  });

  // =========================================
  // 5. CUSTOM NEO-BRUTALIST CURSOR
  // =========================================
  const cursor = document.getElementById("zigzooCursor");
  if (cursor) {
    let mouseX = window.innerWidth / 2;
    let mouseY = window.innerHeight / 2;
    let cursorX = mouseX;
    let cursorY = mouseY;

    window.addEventListener("mousemove", (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      cursor.classList.add("visible");
    });

    document.addEventListener("mouseleave", () => {
      cursor.classList.remove("visible");
    });

    window.addEventListener("mousedown", () => cursor.classList.add("is-clicking"));
    window.addEventListener("mouseup", () => cursor.classList.remove("is-clicking"));

    const interactiveSelectors = "a, button, input, .book-spine, .spotlight-card, .catalog-card, .essential-card, .deal-card";
    document.addEventListener("mouseover", (e) => {
      if (e.target.closest(interactiveSelectors)) {
        cursor.classList.add("is-hovering");
      }
    });
    document.addEventListener("mouseout", (e) => {
      if (e.target.closest(interactiveSelectors)) {
        cursor.classList.remove("is-hovering");
      }
    });

    function animateCursor() {
      cursorX += (mouseX - cursorX) * 0.25;
      cursorY += (mouseY - cursorY) * 0.25;
      cursor.style.left = `${cursorX}px`;
      cursor.style.top = `${cursorY}px`;
      requestAnimationFrame(animateCursor);
    }
    requestAnimationFrame(animateCursor);
  }

  // =========================================
  // 6. CATEGORY SWITCHER (SPA BODY SWAP)
  // =========================================
  const categoryCatalog = {
    Electronics: {
      tag: "DEPARTMENT // ELECTRONICS",
      title: "AUDIO & ANALOG TECH",
      desc: "Tactile cameras, studio monitor headphones, and field synthesizers bench-tested for 48 hours.",
      items: [
        { badge: "AUDIO", title: "Studio Retro Cans", desc: "Open-back 40mm planar drivers with brushed steel headband.", price: "₹12,499", img: "headphones.png" },
        { badge: "CAMERA", title: "Retro Instant Film Camera", desc: "Tactile shutter button, glass 60mm lens & USB-C rechargeable battery.", price: "₹4,499", img: "instant-camera.jpg" },
        { badge: "DESK TECH", title: "75% Mechanical Keyboard", desc: "Hot-swappable tactile switches with PBT retro keycaps.", price: "₹6,999", img: "keyboard.jpg" }
      ]
    },
    Mobiles: {
      tag: "DEPARTMENT // MOBILES",
      title: "FOLDABLES & POCKET GEAR",
      desc: "Next-gen foldable flagships, magnetic GaN power banks, and braided kevlar charging gear.",
      items: [
        { badge: "FLAGSHIP", title: "Iphonee Duo", desc: "Dual-display foldable OLED with titanium hinge & studio camera array.", price: "₹3,49,999", img: "image-1.png" },
        { badge: "POWER", title: "MagSnap 10,000mAh Power Pack", desc: "Anodized slate casing with 22.5W fast PD charging & braided cable.", price: "₹1,599", img: "power-pack.jpg" },
        { badge: "CASE", title: "Aramid Fiber Snap Case", desc: "Ultra-thin 0.85mm matte weave with magnetic ring alignment.", price: "₹1,299", img: "case.jpg" }
      ]
    },
    Laptops: {
      tag: "DEPARTMENT // LAPTOPS",
      title: "LAPTOPS & WORKSTATIONS",
      desc: "CNC-milled aluminum ultrabooks and high-output creator machines ready to ship same day.",
      items: [
        { badge: "PRO 14", title: "ZigBook Studio 14 M-Series", desc: "120Hz mini-LED display, 32GB unified memory & 18-hour battery.", price: "₹1,44,999", img: "laptop1.jpg" },
        { badge: "AIR 13", title: "AeroBook Feather 13", desc: "1.1kg magnesium alloy chassis with silent fanless architecture.", price: "₹89,999", img: "laptop2.jpg" },
        { badge: "DOCK", title: "Thunderbolt 4 Studio Hub", desc: "12-port aluminum desk dock with dual 4K display output.", price: "₹14,999", img: "dock.jpg" }
      ]
    },
    Home: {
      tag: "DEPARTMENT // HOME",
      title: "LIGHTING & CERAMIC OBJECTS",
      desc: "Warm architectural desk lamps, Khurja stoneware vessels, and small-batch home goods.",
      items: [
        { badge: "LIGHTING", title: "Architect Swing Desk Lamp", desc: "Matte powder-coated aluminum arm with warm 3000K flicker-free bulb.", price: "₹1,399", img: "desk-lamp.jpg" },
        { badge: "CERAMICS", title: "Artisan Stoneware Pour-Over", desc: "Hand-thrown speckled clay vessels fired at 1200°C.", price: "₹399", img: "your-image-1.jpg" },
        { badge: "AROMA", title: "Cedar & Clove Soy Candle", desc: "40-hour slow burn in amber apothecary jar.", price: "₹349", img: "candle.jpg" }
      ]
    },
    Fashion: {
      tag: "DEPARTMENT // FASHION",
      title: "EVERYDAY CARRY & APPAREL",
      desc: "Hand-cured acetate eyewear, Kullu merino woolens, and heavyweight combed cotton essentials.",
      items: [
        { badge: "EYEWEAR", title: "Hand-Cured Acetate Shades", desc: "Polarized UV400 CR-39 lenses with 5-barrel stainless steel hinges.", price: "₹1,149", img: "acetate-shades.jpg" },
        { badge: "WINTER", title: "Kullu Merino Scarf", desc: "100% pure Himalayan hand-loomed wool.", price: "₹699", img: "scarf.jpg" },
        { badge: "ESSENTIAL", title: "Thermal Waffle Crew Socks", desc: "Thick brushed cotton-merino blend (Set of 2).", price: "₹399", img: "socks.jpg" }
      ]
    },
    Beauty: {
      tag: "DEPARTMENT // BEAUTY & CARE",
      title: "BOTANICAL APOTHECARY",
      desc: "Cold-pressed Kashmiri saffron soaps, bamboo oral care kits, and clean daily formulations.",
      items: [
        { badge: "APOTHECARY", title: "Cold-Pressed Botanical Soaps", desc: "Small-batch Kashmiri saffron, wild neem & shea butter bars.", price: "₹249", img: "your-image-3.jpg" },
        { badge: "DAILY CARE", title: "Gentle Clean & Bamboo Kit", desc: "Charcoal bamboo brushes, copper tongue cleaner & organic wash.", price: "₹499", img: "bamboo-kit.jpg" },
        { badge: "HYDRATION", title: "Vetiver & Clay Face Cleanser", desc: "pH-balanced botanical gel cleanser for sensitive skin.", price: "₹599", img: "cleanser.jpg" }
      ]
    },
    Books: {
      tag: "DEPARTMENT // BOOKS",
      title: "THE READING ROOM ARCHIVE",
      desc: "Curated volumes on industrial design, software craft, creativity, and timeless biographies.",
      items: [
        { badge: "DESIGN", title: "The Design of Everyday Things", desc: "Don Norman's essential field manual on human-centered industrial objects.", price: "₹549", img: "book-cover.jpg" },
        { badge: "HABITS", title: "Atomic Habits", desc: "James Clear's practical framework for building good daily systems.", price: "₹499", img: "atomic-habits.jpg" },
        { badge: "CREATIVITY", title: "The Creative Act", desc: "Rick Rubin's luminous meditation on art and noticing the world.", price: "₹799", img: "creative-act.jpg" }
      ]
    },
    Furniture: {
      tag: "DEPARTMENT // FURNITURE",
      title: "STUDIO SEATING & DESK RISERS",
      desc: "Kiln-dried pinewood monitor shelves and bent-plywood stools finished in natural beeswax.",
      items: [
        { badge: "SEATING", title: "Stackable Birch Accent Stool", desc: "Bent-plywood studio seating finished in matte natural beeswax.", price: "₹2,199", img: "accent-stool.jpg" },
        { badge: "WORKSPACE", title: "Warm Pinewood Desk Riser", desc: "Solid kiln-dried pine monitor shelf with merino wool felt mat.", price: "₹649", img: "your-image-2.jpg" },
        { badge: "STORAGE", title: "Modular Oak Crate Shelf", desc: "Interlocking solid oak storage cubes for vinyl records & books.", price: "₹3,499", img: "crate.jpg" }
      ]
    }
  };

  const forYouView = document.getElementById("forYouView");
  const categoryView = document.getElementById("categoryView");
  const catButtons = document.querySelectorAll(".categories button");

  function switchCategory(categoryName) {
    catButtons.forEach((btn) => {
      const label = btn.dataset.category || btn.textContent.trim();
      btn.classList.toggle("active", label.toLowerCase() === categoryName.toLowerCase());
    });

    window.scrollTo({ top: 0, behavior: "instant" });

    if (categoryName.toLowerCase() === "for you") {
      categoryView.hidden = true;
      forYouView.hidden = false;
      ScrollTrigger.refresh();
      return;
    }

    const data = categoryCatalog[categoryName];
    if (!data) return;

    document.getElementById("catViewTag").textContent = data.tag;
    document.getElementById("catViewTitle").textContent = data.title;
    document.getElementById("catViewDesc").textContent = data.desc;

    const grid = document.getElementById("categoryProductsGrid");
    grid.innerHTML = data.items
      .map(
        (item) => `
        <article class="catalog-card">
          <div class="catalog-img-wrap">
            <span class="catalog-cat-badge">${item.badge}</span>
            <img src="${item.img}" alt="${item.title}" />
          </div>
          <h3 class="catalog-card-title">${item.title}</h3>
          <p class="catalog-card-desc">${item.desc}</p>
          <div class="catalog-card-footer">
            <span class="catalog-price">${item.price}</span>
            <button type="button" class="catalog-bag-btn">+ BAG</button>
          </div>
        </article>
      `
      )
      .join("");

    forYouView.hidden = true;
    categoryView.hidden = false;
  }

  catButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const categoryName = btn.dataset.category || btn.textContent.trim();
      switchCategory(categoryName);
    });
  });

  const backBtn = document.getElementById("backToForYouBtn");
  if (backBtn) {
    backBtn.addEventListener("click", () => switchCategory("For you"));
  }
});