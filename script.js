window.addEventListener("DOMContentLoaded", () => {
  gsap.registerPlugin(ScrollTrigger);

  const video = document.getElementById("scrollVideo");
  if (!video) return;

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
});
const track = document.getElementById('dealsTrack');
const prevBtn = document.getElementById('prevBtn');
const nextBtn = document.getElementById('nextBtn');

// Scroll by 1 card width (260px) + gap (20px)
const scrollAmount = 280;

nextBtn.addEventListener('click', () => {
  track.scrollBy({ left: scrollAmount, behavior: 'smooth' });
});

prevBtn.addEventListener('click', () => {
  track.scrollBy({ left: -scrollAmount, behavior: 'smooth' });
});
document.getElementById('launchTerminalBtn').addEventListener('click', () => {
  // Replace '#ziggyModal' with your actual Ziggy chat modal ID or trigger
  const ziggyModal = document.getElementById('ziggyModal');
  if (ziggyModal) {
    ziggyModal.classList.add('open');
  }
});
// book shelf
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
// mouse cursor
const cursor = document.getElementById("zigzooCursor");

if (cursor) {
  let mouseX = window.innerWidth / 2;
  let mouseY = window.innerHeight / 2;
  let cursorX = mouseX;
  let cursorY = mouseY;

  // Track real mouse coordinates
  window.addEventListener("mousemove", (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
    cursor.classList.add("visible");
  });

  // Hide when leaving browser window
  document.addEventListener("mouseleave", () => {
    cursor.classList.remove("visible");
  });

  // Click feedback
  window.addEventListener("mousedown", () => cursor.classList.add("is-clicking"));
  window.addEventListener("mouseup", () => cursor.classList.remove("is-clicking"));

  // Expand & turn mint when hovering clickable elements
  const interactiveSelectors = "a, button, input, .book-spine, .spotlight-card, .catalog-card, .essential-card";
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

  // Smooth 60fps follow loop
  function animateCursor() {
    cursorX += (mouseX - cursorX) * 0.25;
    cursorY += (mouseY - cursorY) * 0.25;
    cursor.style.left = `${cursorX}px`;
    cursor.style.top = `${cursorY}px`;
    requestAnimationFrame(animateCursor);
  }
  requestAnimationFrame(animateCursor);
}