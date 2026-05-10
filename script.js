/* ═══════════════════════════════════════════════════════════════
   CONFIGURAÇÃO DE FOTOS
   ─────────────────────────────────────────────────────────────
   Adicione os nomes dos arquivos de cada pasta abaixo.
   Coloque as 4 melhores fotos de cada mãe/vó na pasta certa.
   Para a /geral, liste TODAS as fotos — elas aparecem no fundo.
   Exemplo: 'vo/nome-do-arquivo.jpg'
═══════════════════════════════════════════════════════════════ */
const FOTOS_CONFIG = {
  "vo-clair": [
    "vo-clair/foto1.jpg",
    "vo-clair/foto2.jpg",
    "vo-clair/foto3.jpg",
    "vo-clair/foto4.jpg",
  ],
  "vo-dina": [
    "vo-dina/foto1.jpg",
    "vo-dina/foto2.jpg",
    "vo-dina/foto3.jpg",
    "vo-dina/foto4.jpg",
  ],
  "vo-naira": [
    "vo-naira/foto1.jpg",
    "vo-naira/foto2.jpg",
    "vo-naira/foto3.jpg",
    "vo-naira/foto4.jpg",
  ],
  "ana-claudia": [
    "ana-claudia/foto1.jpg",
    "ana-claudia/foto2.jpg",
    "ana-claudia/foto3.jpg",
    "ana-claudia/foto4.jpg",
  ],
  leticia: [
    "leticia/foto1.jpg",
    "leticia/foto2.jpg",
    "leticia/foto3.jpg",
    "leticia/foto4.jpg",
  ],
  patricia: [
    "patricia/foto1.jpg",
    "patricia/foto2.jpg",
    "patricia/foto3.jpg",
    "patricia/foto4.jpg",
  ],
  simone: [
    "simone/foto1.jpg",
    "simone/foto2.jpg",
    "simone/foto3.jpg",
    "simone/foto4.jpg",
  ],
  familia: ["familia/foto1.jpg", "familia/foto2.jpg", "familia/foto3.jpg"],
  geral: [
    "geral/IMG-20230520-WA0000(1).jpg",
    "geral/IMG-20230520-WA0000.jpg",
    "geral/IMG-20230603-WA0010.jpg",
    "geral/IMG-20230603-WA0011.jpg",
    "geral/IMG-20230611-WA0006.jpg",
    "geral/IMG-20230612-WA0025.jpg",
    "geral/IMG-20230613-WA0046.jpg",
    "geral/IMG-20230613-WA0056.jpg",
    "geral/IMG-20230615-WA0039.jpg",
    "geral/IMG-20230620-WA0074.jpg",
    "geral/IMG-20230624-WA0003.jpg",
    "geral/IMG-20230624-WA0025.jpg",
    "geral/IMG-20230625-WA0004.jpg",
    "geral/IMG-20230625-WA0005.jpg",
    "geral/IMG-20230625-WA0021.jpg",
    "geral/IMG-20230708-WA0010.jpg",
    "geral/IMG-20230710-WA0000.jpg",
    "geral/IMG-20230712-WA0010.jpg",
    "geral/IMG-20230714-WA0048.jpg",
    "geral/IMG-20230722-WA0015.jpg",
    "geral/IMG-20230804-WA0002.jpg",
    "geral/IMG-20230807-WA0010.jpg",
    "geral/IMG-20230814-WA0001.jpg",
    "geral/IMG-20230814-WA0012.jpg",
    "geral/IMG-20230815-WA0001.jpg",
    "geral/IMG-20230816-WA0000.jpg",
    "geral/IMG-20230817-WA0006.jpg",
    "geral/IMG-20230818-WA0004.jpg",
    "geral/IMG-20230901-WA0008.jpg",
    "geral/IMG-20230906-WA0028.jpg",
    "geral/IMG-20230906-WA0030.jpg",
    "geral/IMG-20230906-WA0031.jpg",
    "geral/IMG-20230908-WA0001.jpg",
    "geral/IMG-20230908-WA0006.jpg",
    "geral/IMG-20230909-WA0003.jpg",
    "geral/IMG-20230910-WA0000.jpg",
    "geral/IMG-20230914-WA0020.jpg",
    "geral/IMG-20230915-WA0004.jpg",
    "geral/IMG-20230916-WA0000.jpg",
    "geral/IMG-20230920-WA0023.jpg",
    "geral/IMG-20230923-WA0004.jpg",
    "geral/IMG-20231003-WA0030.jpg",
    "geral/IMG-20231003-WA0032.jpg",
    "geral/IMG-20231007-WA0002.jpg",
    "geral/IMG-20231010-WA0001.jpg",
    "geral/IMG-20231012-WA0001.jpg",
    "geral/IMG-20231018-WA0000.jpg",
    "geral/IMG-20231022-WA0000.jpg",
    "geral/IMG-20231124-WA0024.jpg",
    "geral/IMG-20231126-WA0002.jpg",
    "geral/IMG-20231128-WA0005.jpg",
    "geral/IMG-20231128-WA0006.jpg",
    "geral/IMG-20231206-WA0031.jpg",
    "geral/IMG-20231227-WA0031.jpg",
    "geral/IMG-20240104-WA0009.jpg",
    "geral/IMG-20240109-WA0018.jpg",
    "geral/IMG-20240112-WA0002.jpg",
    "geral/IMG-20240123-WA0004.jpg",
    "geral/IMG-20240123-WA0006.jpg",
    "geral/IMG-20240125-WA0006.jpg",
    "geral/IMG-20240201-WA0003.jpg",
    "geral/IMG-20240209-WA0003.jpg",
    "geral/IMG-20240216-WA0014.jpg",
    "geral/IMG-20240302-WA0000.jpg",
    "geral/IMG-20240303-WA0012.jpg",
    "geral/IMG-20240309-WA0003.jpg",
    "geral/IMG-20240310-WA0005.jpg",
    "geral/IMG-20240406-WA0035.jpg",
    "geral/IMG-20240421-WA0008.jpg",
    "geral/IMG-20240430-WA0005.jpg",
    "geral/IMG-20240518-WA0007.jpg",
    "geral/IMG-20240519-WA0020.jpg",
    "geral/IMG-20240519-WA0022.jpg",
    "geral/IMG-20240519-WA0023.jpg",
    "geral/IMG-20240521-WA0008.jpg",
    "geral/IMG-20240531-WA0007.jpg",
    "geral/IMG-20240630-WA0004.jpg",
    "geral/IMG-20240703-WA0024.jpg",
    "geral/IMG-20240703-WA0034.jpg",
    "geral/IMG-20240715-WA0020.jpg",
    "geral/IMG-20240726-WA0005.jpg",
    "geral/IMG-20240911-WA0027.jpg",
    "geral/IMG-20240913-WA0020.jpg",
    "geral/IMG-20240913-WA0022.jpg",
    "geral/IMG-20240917-WA0008.jpg",
    "geral/IMG-20240921-WA0005.jpg",
    "geral/IMG-20240923-WA0007.jpg",
    "geral/IMG-20241011-WA0049.jpg",
    "geral/IMG-20241107-WA0004.jpg",
    "geral/IMG-20250128-WA0019.jpg",
    "geral/IMG-20250302-WA0035.jpg",
    "geral/IMG-20250314-WA0033.jpg",
    "geral/IMG-20250314-WA0037.jpg",
    "geral/IMG-20250330-WA0019.jpg",
    "geral/IMG-20250425-WA0009.jpg",
    "geral/IMG-20250427-WA0001.jpg",
    "geral/IMG-20250427-WA0010.jpg",
    "geral/IMG-20250427-WA0016.jpg",
    "geral/IMG-20250623-WA0000.jpg",
    "geral/IMG-20250803-WA0001.jpg",
    "geral/IMG-20250803-WA0003.jpg",
    "geral/IMG-20250809-WA0057.jpg",
    "geral/IMG-20250927-WA0052.jpg",
    "geral/IMG-20251010-WA0152.jpg",
    "geral/IMG-20251017-WA0065.jpg",
    "geral/IMG-20251030-WA0068.jpg",
    "geral/IMG-20251030-WA0073.jpg",
    "geral/IMG-20251114-WA0065.jpg",
    "geral/IMG-20251123-WA0010.jpg",
    "geral/IMG-20251204-WA0083.jpg",
    "geral/IMG-20251213-WA0050.jpg",
    "geral/IMG-20251213-WA0053.jpg",
    "geral/IMG-20251219-WA0069.jpg",
    "geral/IMG-20260104-WA0051.jpg",
    "geral/IMG-20260105-WA0027.jpg",
    "geral/IMG-20260117-WA0002.jpg",
    "geral/IMG-20260212-WA0139.jpg",
    "geral/IMG-20260225-WA0054.jpg",
    "geral/IMG-20260225-WA0062.jpg",
    "geral/IMG-20260226-WA0069.jpg",
    "geral/IMG-20260227-WA0223.jpg",
    "geral/IMG-20260306-WA0237.jpg",
    "geral/IMG-20260421-WA0172.jpg",
    "geral/IMG-20260503-WA0011.jpg",
    "geral/IMG-20260503-WA0031.jpg",
    "geral/IMG-20260503-WA0032.jpg",
    "geral/IMG-20260509-WA0091.jpg",
    "geral/IMG-20260509-WA0093.jpg",
    "geral/Screenshot_20260509_203110_Instagram.jpg",
    "geral/Screenshot_20260509_203129_Instagram.jpg",
    "foto (1).jpg",
    "foto (2).jpg",
    "foto (3).jpg",
    "foto (4).jpg",
    "foto (5).jpg",
    "foto (6).jpg",
    "foto (7).jpg",
  ],
};

const GERAL_WORDS = [
  "Mãe",
  "Amor",
  "Filho",
  "Carinho",
  "Afeto",
  "Felicidade",
  "Família",
  "Ternura",
  "Saudade",
  "Coração",
];

/* ─────────────────────────────────────────
   DOM REFS
───────────────────────────────────────── */
const nav = document.getElementById("main-nav");
const navToggle = document.getElementById("nav-toggle");
const navLinks = document.getElementById("nav-links");
const backToTop = document.getElementById("back-to-top");

/* ─────────────────────────────────────────
   LIGHTBOX
───────────────────────────────────────── */
const lb = {
  el: null,
  imgEl: null,
  images: [], // img elements registrados
  current: 0,
};

function lbRegister(imgEl) {
  lb.images.push(imgEl);
  imgEl.addEventListener("click", () => lbOpen(imgEl));
}

function lbAlive() {
  return lb.images.filter((el) => el.isConnected && el.src);
}

function lbOpen(imgEl) {
  const alive = lbAlive();
  lb.current = alive.indexOf(imgEl);
  if (lb.current < 0) lb.current = 0;
  lb.imgEl.src = imgEl.src;
  lb.el.classList.add("open");
  lb.el.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
}

function lbClose() {
  lb.el.classList.remove("open");
  lb.el.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
}

function lbNav(dir) {
  const alive = lbAlive();
  if (!alive.length) return;
  lb.current = (lb.current + dir + alive.length) % alive.length;
  lb.imgEl.style.opacity = "0";
  setTimeout(() => {
    lb.imgEl.src = alive[lb.current].src;
    lb.imgEl.style.opacity = "1";
  }, 150);
}

function initLightbox() {
  lb.el = document.getElementById("lightbox");
  lb.imgEl = document.getElementById("lightbox-img");

  document.getElementById("lightbox-close").addEventListener("click", lbClose);
  document
    .getElementById("lightbox-prev")
    .addEventListener("click", () => lbNav(-1));
  document
    .getElementById("lightbox-next")
    .addEventListener("click", () => lbNav(1));

  lb.el.addEventListener("click", (e) => {
    if (e.target === lb.el || e.target.id === "lightbox-img-wrap") lbClose();
  });

  document.addEventListener("keydown", (e) => {
    if (!lb.el.classList.contains("open")) return;
    if (e.key === "Escape") lbClose();
    if (e.key === "ArrowLeft") lbNav(-1);
    if (e.key === "ArrowRight") lbNav(1);
  });
}

/* ─────────────────────────────────────────
   GALERIAS — popula imgs a partir do config
───────────────────────────────────────── */
function initGalleries() {
  // Galerias de polaroids (4 fotos por pessoa)
  document
    .querySelectorAll(".tribute-gallery[data-person]")
    .forEach((gallery) => {
      const photos = FOTOS_CONFIG[gallery.dataset.person] || [];
      gallery.querySelectorAll(".polaroid-img").forEach((div, i) => {
        if (!photos[i]) return;
        const img = document.createElement("img");
        img.src = photos[i];
        img.alt = "";
        img.addEventListener("error", function () {
          this.remove();
        });
        div.appendChild(img);
        lbRegister(img);
      });
    });

  // Seção "Nossa União" (3 fotos da família)
  const grid = document.querySelector(
    '.togetherness-grid[data-person="familia"]',
  );
  if (grid) {
    const photos = FOTOS_CONFIG["familia"] || [];
    grid.querySelectorAll(".t-photo-inner").forEach((div, i) => {
      if (!photos[i]) return;
      const img = document.createElement("img");
      img.src = photos[i];
      img.alt = "Nossa família";
      img.addEventListener("error", function () {
        this.remove();
      });
      div.appendChild(img);
      lbRegister(img);
    });
  }
}

/* ─────────────────────────────────────────
   GALERIA COMPLETA — /geral
───────────────────────────────────────── */
function initGaleria() {
  const grid = document.getElementById("galeria-grid");
  if (!grid) return;

  FOTOS_CONFIG["geral"].forEach((src) => {
    const item = document.createElement("div");
    item.className = "galeria-item";

    const img = document.createElement("img");
    img.src = src;
    img.alt = "";
    img.loading = "eager";
    img.addEventListener("error", function () {
      item.remove();
    });

    item.appendChild(img);
    grid.appendChild(item);
    lbRegister(img);
    item.addEventListener("click", () => lbOpen(img));
  });
}

/* ─────────────────────────────────────────
   FUNDO ANIMADO — fotos /geral + palavras
───────────────────────────────────────── */
function rnd(min, max) {
  return min + Math.random() * (max - min);
}

function animateWord(el, words, startIdx, initialDelay) {
  let idx = startIdx;

  function show() {
    el.style.left = rnd(3, 84) + "%";
    el.style.top = rnd(6, 87) + "%";
    el.style.fontSize = rnd(1.4, 3.4) + "rem";
    el.textContent = words[idx];
    idx = (idx + 1) % words.length;

    el.classList.add("geral-active");
    setTimeout(
      () => {
        el.classList.remove("geral-active");
        setTimeout(show, 2200);
      },
      rnd(3500, 8000),
    );
  }

  setTimeout(show, initialDelay);
}

function animatePhoto(el, img, photos, startIdx, initialDelay) {
  let idx = startIdx;

  function show() {
    img.src = photos[idx];
    idx = (idx + 1) % photos.length;

    el.style.left = rnd(1, 78) + "%";
    el.style.top = rnd(3, 78) + "%";
    const w = rnd(160, 340);
    el.style.width = w + "px";
    el.style.height = w * rnd(0.65, 0.85) + "px";
    el.style.transform = `rotate(${rnd(-10, 10)}deg)`;

    img.onload = () => {
      el.classList.add("geral-active");
      setTimeout(() => {
        el.classList.remove("geral-active");
        setTimeout(show, 1200);
      }, 2500);
    };
    img.onerror = () => setTimeout(show, 800);
  }

  setTimeout(show, initialDelay);
}

function initGeralBackground() {
  const bg = document.getElementById("geral-bg");
  if (!bg) return;
  const photos = FOTOS_CONFIG["geral"];
  const words = GERAL_WORDS;

  // Palavras flutuantes (sempre ativas)
  const NUM_WORDS = 7;
  for (let i = 0; i < NUM_WORDS; i++) {
    const span = document.createElement("span");
    span.className = "geral-word";
    bg.appendChild(span);
    animateWord(span, words, i % words.length, i * 1300);
  }

  // Fotos flutuantes (só se houver arquivos no config)
  if (photos.length === 0) return;
  const NUM_PHOTOS = Math.min(photos.length, 24);
  for (let i = 0; i < NUM_PHOTOS; i++) {
    const div = document.createElement("div");
    div.className = "geral-photo";
    const img = document.createElement("img");
    img.alt = "";
    div.appendChild(img);
    bg.appendChild(div);
    animatePhoto(div, img, photos, i % photos.length, i * 900);
  }
}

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
    { threshold: 0.1 },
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
   ÁUDIO
───────────────────────────────────────── */
function initAudio() {
  const audio = document.getElementById("bg-audio");
  const btn = document.getElementById("audio-toggle");
  if (!audio || !btn) return;

  // Esconde o botão se não houver nenhuma source configurada
  if (!audio.querySelector("source") && !audio.src) {
    btn.style.display = "none";
    return;
  }

  btn.addEventListener("click", () => {
    if (audio.paused) {
      audio
        .play()
        .then(() => {
          btn.classList.add("playing");
          btn.setAttribute("aria-label", "Pausar música");
          btn.title = "Pausar música";
        })
        .catch(() => {});
    } else {
      audio.pause();
      btn.classList.remove("playing");
      btn.setAttribute("aria-label", "Tocar música");
      btn.title = "Tocar música";
    }
  });

  audio.addEventListener("ended", () => {
    btn.classList.remove("playing");
  });
}

/* ─────────────────────────────────────────
   BACK TO TOP
───────────────────────────────────────── */
backToTop.addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
});

/* ─────────────────────────────────────────
   SLIDESHOW
───────────────────────────────────────── */
const ss = {
  el: null,
  imgEl: null,
  counterEl: null,
  photos: [],
  current: 0,
  timer: null,
  DURATION: 4000,
  playing: false,
};

function ssOpen() {
  ss.photos = FOTOS_CONFIG["geral"].filter(Boolean);
  if (!ss.photos.length) return;
  ss.current = 0;
  ss.playing = true;
  ss.el.classList.add("open");
  ss.el.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
  ssShow(0);
  ssSchedule();
  ssUpdateBtn();
}

function ssClose() {
  clearTimeout(ss.timer);
  ss.playing = false;
  ss.el.classList.remove("open");
  ss.el.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
}

function ssShow(idx) {
  ss.current = ((idx % ss.photos.length) + ss.photos.length) % ss.photos.length;
  const img = ss.imgEl;
  img.style.opacity = "0";
  img.onload = () => {
    img.style.opacity = "1";
  };
  img.onerror = () => {
    if (ss.playing) {
      clearTimeout(ss.timer);
      ssAdvance();
    }
  };
  img.src = ss.photos[ss.current];
  ss.counterEl.textContent = `${ss.current + 1} / ${ss.photos.length}`;
}

function ssSchedule() {
  clearTimeout(ss.timer);
  ss.timer = setTimeout(ssAdvance, ss.DURATION);
}

function ssAdvance() {
  if (ss.current >= ss.photos.length - 1) {
    setTimeout(ssClose, 700);
    return;
  }
  ssShow(ss.current + 1);
  ssSchedule();
}

function ssTogglePlay() {
  ss.playing = !ss.playing;
  if (ss.playing) {
    ssSchedule();
  } else {
    clearTimeout(ss.timer);
  }
  ssUpdateBtn();
}

function ssUpdateBtn() {
  const btn = document.getElementById("slideshow-play-pause");
  if (!btn) return;
  btn.textContent = ss.playing ? "⏸" : "▶";
  btn.setAttribute("aria-label", ss.playing ? "Pausar" : "Reproduzir");
}

function initSlideshow() {
  ss.el = document.getElementById("slideshow");
  if (!ss.el) return;
  ss.imgEl = document.getElementById("slideshow-img");
  ss.counterEl = document.getElementById("slideshow-counter");

  document.getElementById("slideshow-btn").addEventListener("click", ssOpen);
  document.getElementById("slideshow-close").addEventListener("click", ssClose);
  document
    .getElementById("slideshow-play-pause")
    .addEventListener("click", ssTogglePlay);

  document.getElementById("slideshow-prev").addEventListener("click", () => {
    clearTimeout(ss.timer);
    ssShow(ss.current - 1);
    if (ss.playing) ssSchedule();
  });
  document.getElementById("slideshow-next").addEventListener("click", () => {
    clearTimeout(ss.timer);
    if (ss.current >= ss.photos.length - 1) {
      ssClose();
      return;
    }
    ssShow(ss.current + 1);
    if (ss.playing) ssSchedule();
  });

  document.addEventListener("keydown", (e) => {
    if (!ss.el.classList.contains("open")) return;
    if (e.key === "Escape") {
      ssClose();
      return;
    }
    if (e.key === " ") {
      e.preventDefault();
      ssTogglePlay();
      return;
    }
    if (e.key === "ArrowLeft") {
      clearTimeout(ss.timer);
      ssShow(ss.current - 1);
      if (ss.playing) ssSchedule();
    }
    if (e.key === "ArrowRight") {
      clearTimeout(ss.timer);
      if (ss.current >= ss.photos.length - 1) {
        ssClose();
        return;
      }
      ssShow(ss.current + 1);
      if (ss.playing) ssSchedule();
    }
  });

  let _swipeX = 0;
  ss.el.addEventListener(
    "touchstart",
    (e) => {
      _swipeX = e.touches[0].clientX;
    },
    { passive: true },
  );
  ss.el.addEventListener(
    "touchend",
    (e) => {
      const dx = e.changedTouches[0].clientX - _swipeX;
      if (Math.abs(dx) < 40) return;
      clearTimeout(ss.timer);
      if (dx < 0) {
        if (ss.current >= ss.photos.length - 1) {
          ssClose();
          return;
        }
        ssShow(ss.current + 1);
      } else {
        ssShow(ss.current - 1);
      }
      if (ss.playing) ssSchedule();
    },
    { passive: true },
  );
}

/* ─────────────────────────────────────────
   INIT
───────────────────────────────────────── */
initLightbox();
initGalleries();
initGaleria();
initReveal();
initNav();
initAudio();
initGeralBackground();
initSlideshow();
