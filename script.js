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