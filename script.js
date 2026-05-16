const header = document.getElementById("siteHeader");
const menuToggle = document.getElementById("menuToggle");
const navMenu = document.getElementById("navMenu");
const revealItems = document.querySelectorAll(".reveal");

const fallbackGradients = [
  ["#15803d", "#22c55e"],
  ["#dc2626", "#f97316"],
  ["#0f766e", "#22c55e"],
  ["#14532d", "#84cc16"],
];

const createFallbackImage = (label, index) => {
  const [start, end] = fallbackGradients[index % fallbackGradients.length];
  const safeLabel = (label || "Mercado Ponto Certo")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
  const svg = `
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 900 620">
      <defs>
        <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="${start}"/>
          <stop offset="100%" stop-color="${end}"/>
        </linearGradient>
        <radialGradient id="light" cx="24%" cy="18%" r="70%">
          <stop offset="0%" stop-color="#ffffff" stop-opacity=".32"/>
          <stop offset="100%" stop-color="#ffffff" stop-opacity="0"/>
        </radialGradient>
      </defs>
      <rect width="900" height="620" fill="url(#g)"/>
      <rect width="900" height="620" fill="url(#light)"/>
      <circle cx="760" cy="110" r="150" fill="#fff" opacity=".12"/>
      <circle cx="130" cy="540" r="210" fill="#08130d" opacity=".13"/>
      <text x="64" y="92" fill="#fff" font-family="Inter, Arial, sans-serif" font-size="28" font-weight="900">Mercado Ponto Certo</text>
      <text x="64" y="344" fill="#fff" font-family="Poppins, Arial, sans-serif" font-size="72" font-weight="900">${safeLabel}</text>
      <text x="64" y="410" fill="#fff" opacity=".86" font-family="Inter, Arial, sans-serif" font-size="30" font-weight="700">Oferta selecionada para você</text>
    </svg>`;

  return `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg)}`;
};

document.querySelectorAll("img").forEach((image, index) => {
  const applyFallback = () => {
    image.src = createFallbackImage(image.alt, index);
    image.classList.add("image-fallback");
  };

  image.addEventListener(
    "error",
    applyFallback,
    { once: true }
  );

  if (image.complete && image.naturalWidth === 0) {
    applyFallback();
  }
});

const closeMenu = () => {
  document.body.classList.remove("menu-open");
  navMenu.classList.remove("is-open");
  menuToggle.setAttribute("aria-expanded", "false");
};

const updateHeader = () => {
  header.classList.toggle("scrolled", window.scrollY > 18);
};

menuToggle.addEventListener("click", () => {
  const isOpen = navMenu.classList.toggle("is-open");
  document.body.classList.toggle("menu-open", isOpen);
  menuToggle.setAttribute("aria-expanded", String(isOpen));
});

navMenu.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", closeMenu);
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    closeMenu();
  }
});

window.addEventListener("scroll", updateHeader, { passive: true });
updateHeader();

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
    threshold: 0.14,
    rootMargin: "0px 0px -40px 0px",
  }
);

revealItems.forEach((item, index) => {
  item.style.transitionDelay = `${Math.min(index * 35, 220)}ms`;
  revealObserver.observe(item);
});

document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", (event) => {
    const targetId = anchor.getAttribute("href");
    const target = document.querySelector(targetId);

    if (!target) {
      return;
    }

    event.preventDefault();
    const headerOffset = header.offsetHeight + 10;
    const targetPosition = target.getBoundingClientRect().top + window.scrollY - headerOffset;

    window.scrollTo({
      top: targetPosition,
      behavior: "smooth",
    });
  });
});
