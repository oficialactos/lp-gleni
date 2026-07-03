const header = document.querySelector("[data-header]");
const revealItems = document.querySelectorAll(".reveal");
const navToggle = document.querySelector("[data-nav-toggle]");
const mobileNav = document.querySelector("[data-mobile-nav]");

const updateHeader = () => {
  header.classList.toggle("is-scrolled", window.scrollY > 24);
};

const setMenuOpen = (open) => {
  if (!navToggle || !mobileNav) {
    return;
  }

  header.classList.toggle("menu-open", open);
  navToggle.setAttribute("aria-expanded", String(open));
  navToggle.setAttribute("aria-label", open ? "Fechar menu" : "Abrir menu");
  mobileNav.setAttribute("aria-hidden", String(!open));
};

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        revealObserver.unobserve(entry.target);
      }
    });
  },
  {
    rootMargin: "0px 0px -12% 0px",
    threshold: 0.16,
  }
);

revealItems.forEach((item) => revealObserver.observe(item));
window.addEventListener("scroll", updateHeader, { passive: true });
updateHeader();

if (navToggle && mobileNav) {
  setMenuOpen(false);

  navToggle.addEventListener("click", () => {
    setMenuOpen(!header.classList.contains("menu-open"));
  });

  mobileNav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => setMenuOpen(false));
  });

  window.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      setMenuOpen(false);
    }
  });
}

document.querySelectorAll('a[href^="#"]').forEach((link) => {
  link.addEventListener("click", (event) => {
    const target = document.querySelector(link.getAttribute("href"));

    if (!target) {
      return;
    }

    event.preventDefault();
    target.scrollIntoView({ behavior: "smooth", block: "start" });
  });
});

document.querySelectorAll(".media-frame video").forEach((video) => {
  const frame = video.closest(".media-frame");
  const showVideo = () => frame.classList.add("is-video-ready");
  const keepFallback = () => frame.classList.remove("is-video-ready");

  video.addEventListener("loadeddata", showVideo, { once: true });
  video.addEventListener("playing", showVideo, { once: true });
  video.addEventListener("error", keepFallback, { once: true });
});
