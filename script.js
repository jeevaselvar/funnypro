/* ============================================
   DATA
============================================ */
const FRIEND_NAMES = [
  "JATHIN C RAMESH",
  "JAYASURYA N",
  "JEEVA JOTHI BALAN R",
  "KARTHICK D",
  "KARTHIK RAGUL B",
  "KHARTHIKEYA R K",
  "KISHORE V",
  "KREESHAB P",
  "MADHAN S",
  "MADHANRAJ R",
  "MAHARISHI B",
  "MOUNISH G",
  "MUKESH V",
  "MURALIPRASHAD V",
  "MUSHARAF K",
  "NAVEENRAJ K",
  "PARVAT R",
  "PATOLE SUDIP AMOL",
  "HARI VIGNESH M",
  "KRISHNA PRANAV A",
  "LASHWARTH K",
  "LINKESHWARA N S",
  "NAVEEN RAJ R"
];

/* ============================================
   FRIEND IMAGE MAPPING (23 Cards)
============================================ */
const CATALOG_IMAGES = {
  "friend-img-1": "cse boys/61781922102049.jpg",  // JATHIN C RAMESH
  "friend-img-2": "cse boys/61781922102050.jpg",  // JAYASURYA N
  "friend-img-3": "cse boys/61781922102052.jpg",  // JEEVA JOTHI BALAN R
  "friend-img-4": "cse boys/61781922102059.JPG",  // KARTHICK D
  "friend-img-5": "cse boys/61781922102060.JPG",  // KARTHIK RAGUL B
  "friend-img-6": "cse boys/61781922102063.JPG",  // KHARTHIKEYA R K
  "friend-img-7": "cse boys/61781922102065.JPG",  // KISHORE V
  "friend-img-8": "cse boys/61781922102066.JPG",  // KREESHAB P
  "friend-img-9": "cse boys/61781922102069.JPG",  // MADHAN S
  "friend-img-10": "cse boys/61781922102070.JPG", // MADHANRAJ R
  "friend-img-11": "cse boys/61781922102073.JPG", // MAHARISHI B
  "friend-img-12": "cse boys/61781922102082.JPG", // MOUNISH G
  "friend-img-13": "cse boys/61781922102084.JPG", // MUKESH V
  "friend-img-14": "cse boys/61781922102085.JPG", // MURALIPRASHAD V
  "friend-img-15": "cse boys/61781922102086.JPG", // MUSHARAF K
  "friend-img-16": "cse boys/61781922102089.JPG", // NAVEENRAJ K
  "friend-img-17": "cse boys/61781922102094.JPG", // PARVAT R
  "friend-img-18": "cse boys/61781922102095.JPG", // PATOLE SUDIP AMOL
  "friend-img-19": "cse boys/61781922102706.JPG", // HARI VIGNESH M
  "friend-img-20": "cse boys/61781922102708.JPG", // KRISHNA PRANAV A
  "friend-img-21": "cse boys/61781922102709.JPG", // LASHWARTH K
  "friend-img-22": "cse boys/61781922102710.JPG", // LINKESHWARA N S
  "friend-img-23": "cse boys/61781922102711.JPG"  // NAVEEN RAJ R
};

/* ============================================
   HANGING PHOTO GARLANDS (Clothespins on Twine)
   Mix of "landscape" and "portrait" frames.
   Replace `src` with your Drive direct image links or local files!
============================================ */
const GARLAND_MEMORY_SLOTS = {
  topGarland: [
    { src: "second update img/IMG_20221228_162124.jpg", orientation: "landscape", rot: "-4deg" },
    { src: "second update img/IMG_20250728_104942.jpg",  orientation: "portrait", rot: "3deg" },
    { src: "second update img/IMG_20240315_113612.jpg",  orientation: "landscape", rot: "-2deg" },
    { src: "second update img/IMG-20230505-WA0030.jpg",  orientation: "portrait", rot: "4deg" },
    { src: "second update img/IMG_20240511_091911.jpg",  orientation: "landscape", rot: "-3deg" },
    { src: "second update img/IMG_20250728_102015.jpg",  orientation: "portrait", rot: "2deg" },
   
  ],
  midGarland: [
    { src: "second update img/IMG_20250315_175835.jpg",  orientation: "landscape", rot: "3deg" },
    { src: "second update img/IMG_20250128_121018.jpg",  orientation: "portrait", rot: "-4deg" },
    { src: "second update img/IMG_20250316_064925.jpg",  orientation: "landscape", rot: "2deg" },
    { src: "second update img/IMG_20250316_064921.jpg",  orientation: "portrait", rot: "-3deg" },
    { src: "second update img/IMG_20250316_064932.jpg",  orientation: "landscape", rot: "4deg" },
    { src: "second update img/IMG-20240202-WA0007.jpg",  orientation: "portrait", rot: "-2deg" },
    { src: "second update img/IMG_20250316_064943.jpg",  orientation: "landscape", rot: "3deg" },
     { src: "second update img/IMG_20230915_105323.jpg",  orientation: "landscape", rot: "-3deg" }
  ]
};

/* ============================================
   BACKGROUND SCRAPBOOK COLLAGE SLOTS
   Mix of "landscape" and "portrait" photos taped across sections.
   Replace any `src` below with your own image path or Drive URL!
============================================ */
const BACKGROUND_MEMORY_SLOTS = {
  roamCollage: [
    { src: "second update img/IMG-20230724-WA0030.jpg",  orientation: "landscape", rot: "-5deg" },
    { src: "second update img/IMG-20240915-WA0010.jpg", orientation: "portrait", rot: "4deg" },
    { src: "second update img/IMG-20230927-WA0016.jpg",  orientation: "landscape", rot: "-3deg" },
    { src: "second update img/IMG-20241019-WA0009.jpg",  orientation: "portrait", rot: "5deg" },
    { src: "second update img/IMG-20241114-WA0007.jpg",  orientation: "landscape", rot: "-4deg" },
    { src: "second update img/IMG-20260324-WA0047.jpg",  orientation: "portrait", rot: "3deg" },
    { src: "second update img/IMG-20250228-WA0009.jpg",  orientation: "landscape", rot: "-5deg" },
    { src: "second update img/IMG-20251231-WA0087.jpg",  orientation: "landscape", rot: "4deg" }
  ],
  archiveCollage: [
    { src: "second update img/WhatsApp Image 2026-12-06 at 8.10.45 AM.jpeg",  orientation: "portrait", rot: "-4deg" },
    { src: "second update img/WhatsApp Image 2026-12-06 at 8.10.46 AM.jpeg", orientation: "portrait", rot: "5deg" },
    { src: "second update img/WhatsApp Image 2026-12-06 at 8.10.47 AM (1).jpeg",  orientation: "portrait", rot: "-3deg" },
    { src: "second update img/WhatsApp Image 2026-12-06 at 8.10.49 AM (1).jpeg",  orientation: "landscape", rot: "4deg" },
    { src: "second update img/WhatsApp Image 2026-12-06 at 8.10.48 AM.jpeg",  orientation: "portrait", rot: "-5deg" },
    { src: "second update img/WhatsApp Image 2026-12-06 at 8.10.49 AM.jpeg",  orientation: "portrait", rot: "3deg" },
    { src: "second update img/WhatsApp Image 2026-12-06 at 8.10.50 AM (1).jpeg",  orientation: "portrait", rot: "-4deg" },
    { src: "second update img/WhatsApp Image 2026-12-06 at 8.10.50 AM.jpeg", orientation: "portrait", rot: "5deg" }
  ]
};

/* ============================================
   TOAST HELPER
============================================ */
let toastEl;
function showToast(msg) {
  if (!toastEl) {
    toastEl = document.createElement('div');
    toastEl.className = 'toast';
    document.body.appendChild(toastEl);
  }
  toastEl.textContent = msg;
  toastEl.classList.add('show');
  clearTimeout(showToast._t);
  showToast._t = setTimeout(() => toastEl.classList.remove('show'), 2200);
}

/* ============================================
   HELPER TO CREATE SCRAPBOOK PHOTO FRAME
============================================ */
function buildPhotoFrame(slot, baseClass) {
  const frame = document.createElement('div');
  frame.className = baseClass;
  if (slot.orientation === 'landscape') {
    frame.classList.add('is-landscape');
  } else if (slot.orientation === 'portrait') {
    frame.classList.add('is-portrait');
  }

  const hasSrc = slot.src && slot.src !== '#';
  if (hasSrc) {
    const img = document.createElement('img');
    img.src = slot.src;
    img.alt = slot.caption || 'Memory photo';
    img.loading = 'lazy';
    frame.appendChild(img);
  } else {
    const placeholder = document.createElement('div');
    placeholder.className = 'bg-polaroid-empty';
    placeholder.textContent = 'Add memory photo';
    frame.appendChild(placeholder);
  }

  if (slot.caption) {
    const caption = document.createElement('span');
    caption.className = baseClass === 'garland-photo' ? 'garland-photo-caption' : 'bg-polaroid-caption';
    caption.textContent = slot.caption;
    frame.appendChild(caption);
  }

  return frame;
}

/* ============================================
   HANGING GARLANDS RENDERER
============================================ */
function initGarlands() {
  Object.entries(GARLAND_MEMORY_SLOTS).forEach(([containerId, slots]) => {
    const container = document.getElementById(containerId);
    if (!container) return;

    slots.forEach((slot) => {
      const frame = buildPhotoFrame(slot, 'garland-photo');
      frame.style.setProperty('--g-rot', slot.rot || '0deg');
      container.appendChild(frame);
    });
  });
}

/* ============================================
   BACKGROUND SCRAPBOOK COLLAGE RENDERER
============================================ */
function initBackgroundCollage() {
  Object.entries(BACKGROUND_MEMORY_SLOTS).forEach(([containerId, slots]) => {
    const container = document.getElementById(containerId);
    if (!container) return;

    slots.forEach((slot) => {
      const frame = buildPhotoFrame(slot, 'bg-polaroid');
      frame.style.setProperty('--bg-rot', slot.rot || '0deg');
      if (slot.width) frame.style.setProperty('--bg-w', slot.width);
      if (slot.top) frame.style.top = slot.top;
      if (slot.bottom) frame.style.bottom = slot.bottom;
      if (slot.left) frame.style.left = slot.left;
      if (slot.right) frame.style.right = slot.right;
      container.appendChild(frame);
    });
  });
}

/* ============================================
   MOVING SURPRISE BUTTON (constantly moving + instant pointerdown capture)
============================================ */
function initSecretButton() {
  const btn = document.getElementById('secretBtn');
  const imageContainer = document.getElementById('imageContainer');
  if (!btn || !imageContainer) return;

  let x = 100;
  let y = 100;
  let vx = 130; // pixels per second (frame-rate independent)
  let vy = 130;
  let lastTime = performance.now();
  let hideTimer;

  function moveButton(now) {
    const dt = Math.min((now - lastTime) / 1000, 0.05);
    lastTime = now;

    const maxX = Math.max(window.innerWidth - btn.offsetWidth, 0);
    const maxY = Math.max(window.innerHeight - btn.offsetHeight, 0);

    x += vx * dt;
    y += vy * dt;

    if (x >= maxX || x <= 0) {
      x = Math.min(Math.max(x, 0), maxX);
      vx = -vx;
    }

    if (y >= maxY || y <= 0) {
      y = Math.min(Math.max(y, 0), maxY);
      vy = -vy;
    }

    btn.style.left = `${x}px`;
    btn.style.top = `${y}px`;

    requestAnimationFrame(moveButton);
  }

  requestAnimationFrame(moveButton);

  function revealImage() {
    imageContainer.style.display = 'block';
    clearTimeout(hideTimer);
    hideTimer = setTimeout(() => {
      imageContainer.style.display = 'none';
    }, 5000);
  }

  // Trigger on pointerdown AND click so moving button never drops the interaction
  btn.addEventListener('pointerdown', (e) => {
    e.preventDefault();
    revealImage();
  });

  btn.addEventListener('click', () => {
    revealImage();
  });

  // Keyboard accessibility fallback
  btn.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      revealImage();
    }
  });
}

/* ============================================
   AUDIO (plays completely, then next page click plays again)
============================================ */
function initClickAudio() {
  const music = document.getElementById('bgMusic') || new Audio('billaram.mp3');

  document.addEventListener('click', () => {
    // Wait until current playback finishes completely before playing again
    if (!music.paused && !music.ended) {
      return;
    }

    music.currentTime = 0;
    music.play().catch(() => {});
  });
}

/* ============================================
   ROAMING NAMES — bouncing physics
============================================ */
function initRoamArea() {
  const area = document.getElementById('roamArea');
  if (!area) return;

  const items = [];

  FRIEND_NAMES.forEach((name) => {
    const el = document.createElement('div');
    el.className = 'roam-name';
    el.textContent = name;
    area.appendChild(el);

    const w = area.clientWidth;
    const h = area.clientHeight;
    const x = Math.random() * Math.max(w - 160, 40);
    const y = Math.random() * Math.max(h - 50, 40);
    const speed = 0.35 + Math.random() * 0.55;
    const angle = Math.random() * Math.PI * 2;

    const item = {
      el,
      x,
      y,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed,
      paused: false
    };

    el.addEventListener('click', () => {
      item.paused = !item.paused;
      el.classList.toggle('paused', item.paused);
      showToast(item.paused ? `${name} is taking a break ⏸️` : `${name} is back at it 🏃`);
    });

    items.push(item);
  });

  function tick() {
    const w = area.clientWidth;
    const h = area.clientHeight;

    items.forEach((item) => {
      if (!item.paused) {
        item.x += item.vx;
        item.y += item.vy;

        const elW = item.el.offsetWidth;
        const elH = item.el.offsetHeight;

        if (item.x <= 0) { item.x = 0; item.vx *= -1; }
        if (item.x + elW >= w) { item.x = w - elW; item.vx *= -1; }
        if (item.y <= 0) { item.y = 0; item.vy *= -1; }
        if (item.y + elH >= h) { item.y = h - elH; item.vy *= -1; }
      }
      item.el.style.transform = `translate(${item.x}px, ${item.y}px)`;
    });

    requestAnimationFrame(tick);
  }

  requestAnimationFrame(tick);

  window.addEventListener('resize', () => {
    const w = area.clientWidth;
    const h = area.clientHeight;
    items.forEach((item) => {
      item.x = Math.min(item.x, Math.max(w - item.el.offsetWidth, 0));
      item.y = Math.min(item.y, Math.max(h - item.el.offsetHeight, 0));
    });
  });
}

/* ============================================
   CATALOG GRID — 23 Scrapbook Polaroid Cards
============================================ */
function initCatalog() {
  const grid = document.getElementById('catalogGrid');
  if (!grid) return;

  FRIEND_NAMES.forEach((name, i) => {
    const card = document.createElement('div');
    card.className = 'product-card';

    const rank = i + 1;
    const frameNo = String(rank).padStart(2, '0');
    const imgKey = `friend-img-${rank}`;
    const imgSrc = CATALOG_IMAGES[imgKey] || '#';
    const hasImage = imgSrc && imgSrc !== '#';

    card.innerHTML = `
      <span class="product-badge">#${frameNo}</span>
      <div class="product-image" data-img-slot="${imgKey}">
        <img alt="${name}" src="${imgSrc}" style="${hasImage ? 'display: block;' : 'display: none;'}" loading="lazy" />
      </div>
      <div class="product-info">
        <p class="product-name">${name}</p>
      </div>
    `;

    grid.appendChild(card);
  });
}

/* ============================================
   ARCHIVE CARDS — placeholder hrefs
============================================ */
function initArchive() {
  document.querySelectorAll('.archive-card').forEach((card) => {
    card.addEventListener('click', (e) => {
      const href = card.getAttribute('href');
      if (!href || href === '#') {
        e.preventDefault();
        const slot = card.getAttribute('data-fill');
        showToast(`Drop your link in for "${slot}" inside index.html 🔗`);
      }
    });
  });
}

/* ============================================
   INIT
============================================ */
document.addEventListener('DOMContentLoaded', () => {
  initGarlands();
  initBackgroundCollage();
  initSecretButton();
  initClickAudio();
  initRoamArea();
  initCatalog();
  initArchive();
});
