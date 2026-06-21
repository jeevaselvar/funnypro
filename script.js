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

// 24th slot — catalog asked for 24 items, roam list has 23. Reusing first name's
// vibe isn't right, so we add a placeholder "YOU?" slot to keep the count honest.
const CATALOG_NAMES = [...FRIEND_NAMES, "      "];

/* ============================================
   IMAGE MAPPING — Replace '#' with your image links
============================================ */
const CATALOG_IMAGES = {
  "friend-img-1": "cse boys/61781922102049.jpg",  // JATHIN C RAMESH
  "friend-img-2": "cse boys/61781922102050.jpg",  // JAYASURYA N
  "friend-img-3": "cse boys/61781922102052.jpg",  // JEEVA JOTHI BALAN R
  "friend-img-4": "cse boys/61781922102059.jpg",  // KARTHICK D
  "friend-img-5": "cse boys/61781922102060.jpg",  // KARTHIK RAGUL B
  "friend-img-6": "cse boys/61781922102063.jpg",  // KHARTHIKEYA R K
  "friend-img-7": "cse boys/61781922102065.jpg",  // KISHORE V
  "friend-img-8": "cse boys/61781922102066.jpg",  // KREESHAB P
  "friend-img-9": "cse boys/61781922102069.jpg",  // MADHAN S
  "friend-img-10": "cse boys/61781922102070.jpg", // MADHANRAJ R
  "friend-img-11": "cse boys/61781922102073.jpg", // MAHARISHI B
  "friend-img-12": "cse boys/61781922102082.jpg", // MOUNISH G
  "friend-img-13": "cse boys/61781922102084.jpg", // MUKESH V
  "friend-img-14": "cse boys/61781922102085.jpg", // MURALIPRASHAD V
  "friend-img-15": "cse boys/61781922102086.jpg", // MUSHARAF K
  "friend-img-16": "cse boys/61781922102089.jpg", // NAVEENRAJ K
  "friend-img-17": "cse boys/61781922102094.jpg", // PARVAT R
  "friend-img-18": "cse boys/61781922102095.jpg", // PATOLE SUDIP AMOL
  "friend-img-19": "cse boys/61781922102706.JPG", // HARI VIGNESH M
  "friend-img-20": "cse boys/61781922102708.JPG", // KRISHNA PRANAV A
  "friend-img-21": "cse boys/61781922102709.JPG", // LASHWARTH K
  "friend-img-22": "cse boys/61781922102710.JPG", // LINKESHWARA N S
  "friend-img-23": "cse boys/61781922102711.JPG", // NAVEEN RAJ R
  "friend-img-24": "#"  // Placeholder "YOU?" slot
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
   ROAMING NAMES — bouncing physics
============================================ */
function initRoamArea() {
  const area = document.getElementById('roamArea');
  const bounds = area.getBoundingClientRect();
  const items = [];

  FRIEND_NAMES.forEach((name, i) => {
    const el = document.createElement('div');
    el.className = 'roam-name';
    el.textContent = name;
    area.appendChild(el);

    // random starting position & velocity
    const w = area.clientWidth;
    const h = area.clientHeight;
    const x = Math.random() * Math.max(w - 160, 40);
    const y = Math.random() * Math.max(h - 50, 40);
    const speed = 0.35 + Math.random() * 0.55;
    const angle = Math.random() * Math.PI * 2;

    const item = {
      el,
      x, y,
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

    items.forEach(item => {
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

  // reposition on resize so names don't get stuck off-screen
  window.addEventListener('resize', () => {
    const w = area.clientWidth;
    const h = area.clientHeight;
    items.forEach(item => {
      item.x = Math.min(item.x, Math.max(w - item.el.offsetWidth, 0));
      item.y = Math.min(item.y, Math.max(h - item.el.offsetHeight, 0));
    });
  });
}

/* ============================================
   CATALOG GRID — Amazon-style product cards
============================================ */
function initCatalog() {
  const grid = document.getElementById('catalogGrid');

  CATALOG_NAMES.forEach((name, i) => {
    const card = document.createElement('div');
    card.className = 'product-card';

    const rank = i + 1;
    const linkKey = `friend-link-${rank}`;
    const imgKey = `friend-img-${rank}`;

    // Grab the image URL from the map; default to '#' if missing
    const imgSrc = CATALOG_IMAGES[imgKey] || '#';
    const hasImage = imgSrc && imgSrc !== '#';

    card.innerHTML = `
      <span class="product-badge">#${rank}</span>
      <div class="product-image" data-img-slot="${imgKey}">
        
        <img alt="${name}" src="${imgSrc}" style="${hasImage ? 'display: block;' : 'display: none;'}" />
      </div>
      <div class="product-info">
        <span class="product-rank">CSE&ndash;B EXCLUSIVE &middot; UNIT ${String(rank).padStart(2, '0')}</span>
        <button class="product-name-btn" type="button" data-link-slot="${linkKey}">${name}</button>
      </div>
    `;

    grid.appendChild(card);
  });

  // wire up empty link placeholders
  grid.querySelectorAll('[data-link-slot]').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      const slot = btn.getAttribute('data-link-slot');
      showToast(`Link not added yet for this slot (${slot}) — paste it in script.js 📎`);
    });
  });
}

/* ============================================
   ARCHIVE CARDS — placeholder hrefs
============================================ */
function initArchive() {
  document.querySelectorAll('.archive-card').forEach(card => {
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
  initRoamArea();
  initCatalog();
  initArchive();
});