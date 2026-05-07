/* ─────────────────────────────────────────
   DOM REFS
───────────────────────────────────────── */
const nav       = document.getElementById("main-nav");
const navToggle = document.getElementById("nav-toggle");
const navLinks  = document.getElementById("nav-links");
const backToTop = document.getElementById("back-to-top");

/* ─────────────────────────────────────────
   SCROLL ANIMATIONS (Intersection Observer)
───────────────────────────────────────── */
function initReveal() {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.1 }
  );
  document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));
}

/* ─────────────────────────────────────────
   STICKY NAV
───────────────────────────────────────── */
function initNav() {
  const sections = document.querySelectorAll("section[id], header[id]");

  const onScroll = () => {
    nav.classList.toggle("scrolled", window.scrollY > 80);
    backToTop.classList.toggle("visible", window.scrollY > 400);

    let current = "";
    sections.forEach((section) => {
      if (window.scrollY >= section.offsetTop - 100) {
        current = section.getAttribute("id");
      }
    });
    document.querySelectorAll(".nav-links a").forEach((a) => {
      a.classList.toggle("active", a.getAttribute("href") === `#${current}`);
    });
  };

  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  navToggle.addEventListener("click", () => {
    const open = navLinks.classList.toggle("open");
    navToggle.setAttribute("aria-expanded", open);
    navToggle.textContent = open ? "✕" : "☰";
  });

  document.querySelectorAll(".nav-links a").forEach((a) => {
    a.addEventListener("click", () => {
      navLinks.classList.remove("open");
      navToggle.setAttribute("aria-expanded", "false");
      navToggle.textContent = "☰";
    });
  });
}

/* ─────────────────────────────────────────
   BACK TO TOP
───────────────────────────────────────── */
backToTop.addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
});

/* ─────────────────────────────────────────
   INIT
───────────────────────────────────────── */
initReveal();
initNav();
