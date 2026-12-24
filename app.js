/* ==========================================================================
   MukhoshGram — Storefront, Order Taking, Event Alerts, Live Stage & Tickets
   ========================================================================== */

const STORAGE_KEY = 'mukhoshgram_state_v2';

const DEFAULT_MASKS = [
  {
    id: 'chhau-durga-01',
    title: 'Goddess Durga (Chala Crown)',
    titleBn: 'মা দুর্গা মুখোশ (চালা মুকুট)',
    category: 'mythological',
    artisan: 'Ramesh & Putul Sutradhar',
    artisanBn: 'রমেশ ও পুতুল সূত্রধর',
    cluster: 'Mukhosgram North Hamlet, Charida',
    clusterBn: 'মুখোশগ্রাম উত্তর পাড়া, চড়িদা',
    size: '18 inch (Performance)',
    sizeBn: '১৮ ইঞ্চি (মঞ্চ পরিবেশনা)',
    price: 1250,
    middlemanRetail: 2800,
    image: 'assets/mask-durga.jpg',
    giId: 'GI-WB-CHHAU-0412',
    inStock: true,
    backstory:
      'Third-generation Sutradhar family workshop. Ramesh shapes the river-clay and paper-mâché mould while Putul Devi leads the fine brushwork, kohl eyes, and golden chala crown detailing.',
    backstoryBn:
      'তৃতীয় প্রজন্মের সূত্রধর পরিবারের কর্মশালা। রমেশ নদীর মাটি ও কাগজের মণ্ডের ছাঁচ গড়েন আর পুতুল দেবী সূক্ষ্ম তুলির কাজ, কাজল চোখ ও সোনালী চালা মুকুট সাজান।'
  },
  {
    id: 'chhau-mahishasura-02',
    title: 'Mahishasura (Warrior Edition)',
    titleBn: 'মহিষাসুর মুখোশ (বীর সংস্করণ)',
    category: 'warrior',
    artisan: 'Bimal & Malati Karmakar',
    artisanBn: 'বিমল ও মালতী কর্মকার',
    cluster: 'Chourda Road Workshop, Charida',
    clusterBn: 'চৌড়দা রোড কর্মশালা, চড়িদা',
    size: '16 inch (Performance)',
    sizeBn: '১৬ ইঞ্চি (মঞ্চ পরিবেশনা)',
    price: 950,
    middlemanRetail: 2150,
    image: 'assets/mask-mahishasura.jpg',
    giId: 'GI-WB-CHHAU-0489',
    inStock: true,
    backstory:
      'Crafted using sun-dried Purulia alluvial clay, recycled cotton rag paper layers, and mineral pigments. Malati Karmakar specializes in the bold emerald-green shading and white folk motifs.',
    backstoryBn:
      'পুরুলিয়ার রোদে শুকানো পলিমাটি, সুতির কাগজের স্তর ও প্রাকৃতিক খনিজ রঙে তৈরি। মালতী কর্মকার উজ্জ্বল রঙ ও লোকজ নকশার কাজে বিশেষজ্ঞ।'
  },
  {
    id: 'chhau-ganesha-03',
    title: 'Lord Ganesha (Wall & Stage)',
    titleBn: 'শ্রী গণেশ মুখোশ (দেয়াল ও মঞ্চ)',
    category: 'mythological',
    artisan: 'Subhash & Lakshmi Dutta',
    artisanBn: 'সুভাষ ও লক্ষ্মী দত্ত',
    cluster: 'NH 116B Kiosk Collective',
    clusterBn: 'NH 116B কিয়স্ক সমবায়',
    size: '12 inch (Wall Decor)',
    sizeBn: '১২ ইঞ্চি (দেয়াল সাজসজ্জা)',
    price: 780,
    middlemanRetail: 1750,
    image: 'assets/mask-ganesha.jpg',
    giId: 'GI-WB-CHHAU-0516',
    inStock: true,
    backstory:
      'Created by the Dutta household at the Mukhosgram facilitation kiosk. Women artisans finish the vermilion tilak, curved trunk shading, and mirrorwork chala crown.',
    backstoryBn:
      'মুখোশগ্রাম সহায়তা কিয়স্কে দত্ত পরিবারের হাতে গড়া। নারী শিল্পীরা সিঁদুরের তিলক, বাঁকা শুঁড়ের রঙ ও আয়নার কাজের চালা মুকুট সম্পূর্ণ করেন।'
  },
  {
    id: 'chhau-kirat-04',
    title: 'Kirat Arjuna (Folk Hunter)',
    titleBn: 'কিরাত অর্জুন মুখোশ (লোক-বীর)',
    category: 'warrior',
    artisan: 'Tapan & Anima Mahato',
    artisanBn: 'তপন ও অনিমা মাহাতো',
    cluster: 'Baghmundi Approach Hamlet',
    clusterBn: 'বাঘমুন্ডি সংলগ্ন পাড়া',
    size: '14 inch (Medium)',
    sizeBn: '১৪ ইঞ্চি (মাঝারি)',
    price: 880,
    middlemanRetail: 1950,
    image: 'assets/mask-kathakali-green.jpg',
    giId: 'GI-WB-CHHAU-0602',
    inStock: true,
    backstory:
      'The Mahato family preserves forest-inspired folk characterizations using Purulia oral traditions passed down through local Chhau dance troupes.',
    backstoryBn:
      'মাহাতো পরিবার স্থানীয় ছৌ নৃত্যদলের মাধ্যমে প্রবাহিত পুরুলিয়ার মৌখিক ঐতিহ্য অনুযায়ী অরণ্য-অনুপ্রাণিত লোকচরিত্রের মুখোশ সংরক্ষণ করে।'
  },
  {
    id: 'chhau-decor-05',
    title: 'Dual-Tone Folk Wall Decor',
    titleBn: 'দ্বৈত রঙের লোক মুখোশ',
    category: 'folk',
    artisan: 'Charida Women SHG Guild',
    artisanBn: 'চড়িদা মহিলা স্বনির্ভর দল',
    cluster: 'Mukhosgram Kiosk, NH 116B',
    clusterBn: 'মুখোশগ্রাম কিয়স্ক, NH 116B',
    size: '10 inch (Collector Decor)',
    sizeBn: '১০ ইঞ্চি (সংগ্রহ সাজসজ্জা)',
    price: 690,
    middlemanRetail: 1550,
    image: 'assets/mask-kathakali-dual.jpg',
    giId: 'GI-WB-CHHAU-0645',
    inStock: true,
    backstory:
      'Painted exclusively by women SHG artisans in Charida and packed in crush-proof molded-pulp travel boxes for safe India Post delivery.',
    backstoryBn:
      'সম্পূর্ণভাবে চড়িদার নারী স্বনির্ভর দলের শিল্পীদের আঁকা এবং ইন্ডিয়া পোস্টে নিরাপদ ডেলিভারির জন্য আঘাত-নিরোধক পাল্প বাক্সে প্যাক করা।'
  },
  {
    id: 'chhau-durga-06',
    title: 'Maa Gauri Collector Mask',
    titleBn: 'মা গৌরী সংগ্রহ মুখোশ',
    category: 'folk',
    artisan: 'Kartik & Sandhya Sutradhar',
    artisanBn: 'কার্তিক ও সন্ধ্যা সূত্রধর',
    cluster: 'Charida Shilpi Samity',
    clusterBn: 'চড়িদা শিল্পী সমিতি',
    size: '10 inch (Decor Pair)',
    sizeBn: '১০ ইঞ্চি (সংগ্রহ সাজসজ্জা)',
    price: 1050,
    middlemanRetail: 2300,
    image: 'assets/mask-gauri.jpg',
    giId: 'GI-WB-CHHAU-0688',
    inStock: true,
    backstory:
      'Hand-moulded and sun-dried over 7 days with peacock-feather crown detailing—ideal for cultural collectors and home galleries.',
    backstoryBn:
      '৭ দিন ধরে রোদে শুকিয়ে হাতে গড়া এবং সোনালী ও প্রবাল রঙের সূক্ষ্ম মুকুটে সাজানো—সংগ্রাহক ও ঘরের গ্যালারির জন্য আদর্শ।'
  }
];

const DEFAULT_ORDERS = [
  {
    id: 'ORD-CHH-1041',
    buyerName: 'Anirban Chatterjee',
    phone: '+91 98301 44210',
    address: 'Salt Lake Sector II, Kolkata, WB',
    pin: '700091',
    payment: 'UPI Zero-Commission Escrow',
    items: [{ id: 'chhau-durga-01', title: 'Goddess Durga (Chala Crown)', qty: 1, price: 1250 }],
    total: 1250,
    status: 'New',
    createdAt: 'Today, 2:15 PM'
  },
  {
    id: 'ORD-CHH-1040',
    buyerName: 'Meera Nair',
    phone: '+91 94471 88120',
    address: 'Indiranagar 100ft Rd, Bengaluru, KA',
    pin: '560038',
    payment: 'UPI Zero-Commission Escrow',
    items: [{ id: 'chhau-ganesha-03', title: 'Lord Ganesha (Wall & Stage)', qty: 2, price: 780 }],
    total: 1560,
    status: 'Packed',
    createdAt: 'Yesterday, 5:40 PM'
  }
];

const DEFAULT_EVENTS = [
  {
    id: 'evt-1',
    title: 'Mahishasuramardini Chhau Dance Night & Mask Mela',
    titleBn: 'মহিষাসুরমর্দিনী ছৌ নৃত্য সন্ধ্যা ও মুখোশ মেলা',
    date: 'Tonight · 7:00 PM IST',
    dateBn: 'আজ রাত · সন্ধ্যা ৭:০০টা',
    type: 'Live Dance Program',
    typeBn: 'লাইভ নৃত্যানুষ্ঠান',
    venue: '116B NH, Mukhosgram Open Cultural Arena, Chourda',
    venueBn: '১১৬বি জাতীয় সড়ক, মুখোশগ্রাম মুক্ত সাংস্কৃতিক মঞ্চ, চড়িদা',
    desc: 'Live Purulia Chhau performance by local troupes with fresh handcrafted masks available at the village kiosk and online.',
    descBn: 'স্থানীয় দলের লাইভ পুরুলিয়া ছৌ নৃত্যানুষ্ঠান এবং গ্রাম্য কিয়স্ক ও অনলাইনে নতুন হাতে গড়া মুখোশ প্রদর্শনী।',
    reminded: false
  },
  {
    id: 'evt-2',
    title: 'Weekend Charida Chhau Mask Exhibition & Workshop',
    titleBn: 'সাপ্তাহিক চড়িদা ছৌ মুখোশ প্রদর্শনী ও কর্মশালা',
    date: 'Saturday · 4:00 PM – 8:30 PM',
    dateBn: 'শনিবার · বিকাল ৪:০০টা – রাত ৮:৩০টা',
    type: 'Cultural Fest & Mela',
    typeBn: 'সাংস্কৃতিক মেলা ও উৎসব',
    venue: 'Mukhosgram Facilitation Desk, 116B NH, Purulia',
    venueBn: 'মুখোশগ্রাম সহায়তা কেন্দ্র, ১১৬বি জাতীয় সড়ক, পুরুলিয়া',
    desc: 'Meet women mask painters live, watch clay-to-crown crafting demonstrations, and enjoy evening Dhamsa folk performances.',
    descBn: 'নারী মুখোশ শিল্পীদের সাথে সরাসরি সাক্ষাৎ, মাটি থেকে মুকুট তৈরির প্রদর্শনী এবং সন্ধ্যায় ধামসা লোকসঙ্গীত।',
    reminded: false
  },
  {
    id: 'evt-3',
    title: 'Full-Moon Virtual & Arena Chhau Festival',
    titleBn: 'পূর্ণিমা ভার্চুয়াল ও মঞ্চ ছৌ উৎসব',
    date: 'Next Sunday · 5:30 PM IST',
    dateBn: 'আগামী রবিবার · বিকাল ৫:৩০টা',
    type: 'Cultural Fest & Mela',
    typeBn: 'সাংস্কৃতিক মেলা ও উৎসব',
    venue: 'Charida Village Arena + Global HD Live Stream',
    venueBn: 'চড়িদা গ্রাম্য মঞ্চ + বিশ্বব্যাপী HD লাইভ স্ট্রিম',
    desc: 'Special 3-act mythological Chhau recital featuring Nataraja Tandav, Kirat Arjuna, and artisan storytelling.',
    descBn: 'নটরাজ তাণ্ডব, কিরাত অর্জুন এবং শিল্পীদের গল্প নিয়ে বিশেষ ৩-অঙ্কের পৌরাণিক ছৌ পালা।',
    reminded: false
  }
];

const DEFAULT_TICKETS = [
  {
    id: 'TKT-CHH-8812',
    program: 'Evening Mahishasuramardini Chhau Recital · Tonight 7:00 PM',
    tier: 'Front-Row Cultural Pass',
    qty: 2,
    unitPrice: 499,
    total: 998,
    guestName: 'Soumya Sen',
    contact: '+91 98311 22019',
    checkedIn: false,
    bookedAt: 'Today, 1:10 PM'
  }
];

const VOICE_PRESETS = {
  durga: {
    title: 'Goddess Durga (Chala Crown)',
    artisan: 'Ramesh & Putul Sutradhar',
    size: '18 inch (Performance)',
    price: 1250,
    category: 'mythological',
    photo: 'assets/mask-durga.jpg',
    transcript: 'দুর্গা মুখোশ, বড় সাইজ ১৮ ইঞ্চি, দাম ১২৫০ টাকা'
  },
  mahishasura: {
    title: 'Mahishasura (Warrior Edition)',
    artisan: 'Bimal & Malati Karmakar',
    size: '14 inch (Medium)',
    price: 950,
    category: 'warrior',
    photo: 'assets/mask-mahishasura.jpg',
    transcript: 'মহিষাসুর মুখা, মাঝারি ১৪ ইঞ্চি, দাম ৯৫০ টাকা'
  }
};

const LIVE_ACTS = [
  {
    name: 'Act I: Mahishasuramardini',
    nameBn: 'অঙ্ক ১: মহিষাসুরমর্দিনী',
    troupe: 'Charida Baghmundi Chhau Troupe',
    troupeBn: 'চড়িদা বাঘমুন্ডি ছৌ দল',
    note: 'Dramatic clash between Goddess Durga and Mahishasura accompanied by Dhamsa & Dhol.',
    noteBn: 'ধামসা ও ঢোলের তালে মা দুর্গা ও মহিষাসুরের নাটকীয় সংগ্রাম।'
  },
  {
    name: 'Act II: Nataraja Tandav',
    nameBn: 'অঙ্ক ২: নটরাজ তাণ্ডব',
    troupe: 'Mukhosgram Youth Cultural Guild',
    troupeBn: 'মুখোশগ্রাম যুব সাংস্কৃতিক সংঘ',
    note: 'High-leap cosmic rhythm showcasing featherlight clay & paper-mâché Chhau headgear.',
    noteBn: 'হালকা মাটি ও কাগজের মণ্ডের ছৌ মুকুট মাথায় শূন্যে লম্ফের মহাজাগতিক ছন্দ।'
  },
  {
    name: 'Act III: Kirat Arjuna',
    nameBn: 'অঙ্ক ৩: কিরাত অর্জুন',
    troupe: 'Purulia Folk Heritage Ensemble',
    troupeBn: 'পুরুলিয়া লোক ঐতিহ্য দল',
    note: 'Traditional martial storytelling blending Kudmali drum cadences and classical leaps.',
    noteBn: 'কুড়মালি মাদলের বোল ও ধ্রুপদী লম্ফের মিশেলে ঐতিহ্যবাহী বীরগাথা।'
  }
];

let state = loadState();
let cart = [];
let activeFilter = 'all';
let searchQuery = '';
let activeActIdx = 0;
let isStreamPlaying = true;
let isAudioPlaying = false;
let audioTimer = null;
let audioCtx = null;
let uploadedPhotoDataUrl = null;

function pickLang(obj, field) {
  if (!obj) return '';
  if (currentLang === 'bn' && obj[field + 'Bn']) return obj[field + 'Bn'];
  return obj[field] ?? '';
}

let isYoutubeMode = true;

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      const defaultById = new Map(DEFAULT_MASKS.map(m => [m.id, m]));
      const defaultEvtById = new Map(DEFAULT_EVENTS.map(ev => [ev.id, ev]));
      const masks = parsed.masks?.length
        ? parsed.masks.map(m => {
            const def = defaultById.get(m.id);
            if (!def) return m;
            return {
              ...def,
              ...m,
              image: def.image,
              title: def.title,
              titleBn: def.titleBn,
              artisanBn: def.artisanBn,
              clusterBn: def.clusterBn,
              sizeBn: def.sizeBn,
              backstoryBn: def.backstoryBn
            };
          })
        : [...DEFAULT_MASKS];
      const events = parsed.events?.length
        ? parsed.events.map(ev => {
            const def = defaultEvtById.get(ev.id);
            if (!def) return ev;
            return { ...def, ...ev };
          })
        : [...DEFAULT_EVENTS];
      return {
        masks,
        orders: parsed.orders || [...DEFAULT_ORDERS],
        events,
        tickets: parsed.tickets || [...DEFAULT_TICKETS],
        subscribers: parsed.subscribers || 142
      };
    }
  } catch (_) {}
  return {
    masks: [...DEFAULT_MASKS],
    orders: [...DEFAULT_ORDERS],
    events: [...DEFAULT_EVENTS],
    tickets: [...DEFAULT_TICKETS],
    subscribers: 142
  };
}

function saveState() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch (_) {}
}

function resetDemoData() {
  state = {
    masks: [...DEFAULT_MASKS],
    orders: [...DEFAULT_ORDERS],
    events: [...DEFAULT_EVENTS],
    tickets: [...DEFAULT_TICKETS],
    subscribers: 142
  };
  cart = [];
  saveState();
  renderAll();
  showToast(t('toastReset'));
}

/* --------------------------------------------------------------------------
   Helpers: Escape HTML, QR SVG, Toast
   -------------------------------------------------------------------------- */

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function generateQrSvg(seedText) {
  let hash = 0;
  for (let i = 0; i < seedText.length; i++) {
    hash = (hash * 31 + seedText.charCodeAt(i)) >>> 0;
  }
  const size = 9;
  const cell = 10;
  let cells = '';
  for (let r = 0; r < size; r++) {
    for (let c = 0; c < size; c++) {
      const inFinder = (r < 3 && c < 3) || (r < 3 && c >= size - 3) || (r >= size - 3 && c < 3);
      if (inFinder) continue;
      const bit = ((hash >> ((r * size + c) % 24)) ^ (r + c)) & 1;
      if (bit) {
        cells += `<rect x="${c * cell + 8}" y="${r * cell + 8}" width="${cell - 1.5}" height="${cell - 1.5}" rx="1.5" fill="#1c1613"/>`;
      }
    }
  }
  return `<svg width="108" height="108" viewBox="0 0 106 106" xmlns="http://www.w3.org/2000/svg" aria-label="QR Verification Code">
    <rect width="106" height="106" fill="#ffffff"/>
    <rect x="6" y="6" width="26" height="26" rx="4" fill="none" stroke="#1c1613" stroke-width="4"/>
    <rect x="13" y="13" width="12" height="12" rx="1.5" fill="#1c1613"/>
    <rect x="74" y="6" width="26" height="26" rx="4" fill="none" stroke="#1c1613" stroke-width="4"/>
    <rect x="81" y="13" width="12" height="12" rx="1.5" fill="#1c1613"/>
    <rect x="6" y="74" width="26" height="26" rx="4" fill="none" stroke="#1c1613" stroke-width="4"/>
    <rect x="13" y="81" width="12" height="12" rx="1.5" fill="#1c1613"/>
    ${cells}
  </svg>`;
}

function showToast(message) {
  const toast = document.getElementById('appToast');
  toast.textContent = message;
  toast.classList.add('is-visible');
  clearTimeout(window.__toastTimer);
  window.__toastTimer = setTimeout(() => toast.classList.remove('is-visible'), 3600);
}

/* --------------------------------------------------------------------------
   Navigation & Header Badges
   -------------------------------------------------------------------------- */

function initHeaderNav() {
  const header = document.getElementById('siteHeader');
  const toggle = document.getElementById('navToggle');
  toggle.addEventListener('click', () => {
    const open = header.classList.toggle('is-menu-open');
    toggle.setAttribute('aria-expanded', String(open));
  });
  document.querySelectorAll('#navLinks a').forEach((link) => {
    link.addEventListener('click', () => {
      header.classList.remove('is-menu-open');
      toggle.setAttribute('aria-expanded', 'false');
    });
  });
}

function updateBadges() {
  const cartQty = cart.reduce((sum, item) => sum + item.qty, 0);
  document.getElementById('navCartCount').textContent = cartQty;
  document.getElementById('navTicketCount').textContent = state.tickets.length;
  const pendingOrders = state.orders.filter((o) => o.status !== 'Delivered').length;
  document.getElementById('navOrderBadge').textContent = pendingOrders;
}

/* --------------------------------------------------------------------------
   Storefront Catalog & Shopping Cart
   -------------------------------------------------------------------------- */

function renderMaskCatalog() {
  const grid = document.getElementById('maskCatalogGrid');
  const filtered = state.masks.filter((m) => {
    const matchCat = activeFilter === 'all' || m.category === activeFilter;
    const q = searchQuery.trim().toLowerCase();
    const titleStr = pickLang(m, 'title').toLowerCase();
    const artisanStr = pickLang(m, 'artisan').toLowerCase();
    const matchSearch =
      !q ||
      m.title.toLowerCase().includes(q) ||
      (m.titleBn || '').toLowerCase().includes(q) ||
      m.artisan.toLowerCase().includes(q) ||
      titleStr.includes(q) ||
      artisanStr.includes(q);
    return matchCat && matchSearch;
  });

  if (!filtered.length) {
    grid.innerHTML = `<div class="output-card" style="grid-column:1/-1; text-align:center;">
      ${escapeHtml(t('noMasksFound'))}
    </div>`;
    return;
  }

  grid.innerHTML = filtered
    .map((m) => {
      const stockClass = m.inStock ? '' : 'is-out';
      const stockLabel = m.inStock ? t('inStock') : t('soldOut');
      const dispTitle = pickLang(m, 'title');
      const dispArtisan = pickLang(m, 'artisan');
      const dispSize = pickLang(m, 'size');
      const dispBackstory = pickLang(m, 'backstory');
      return `
      <article class="mask-card">
        <div class="mask-card__media">
          <img src="${m.image}" alt="${escapeHtml(dispTitle)} — ${escapeHtml(dispArtisan)}" onerror="this.onerror=null;this.src='assets/mask-durga.jpg';" />
          <span class="mask-card__badge">${escapeHtml(m.giId)}</span>
          <span class="mask-card__stock ${stockClass}">${escapeHtml(stockLabel)}</span>
        </div>
        <div class="mask-card__body">
          <h3 style="margin-bottom:0.2rem; font-size:1.16rem;">${escapeHtml(dispTitle)}</h3>
          <div class="mask-card__meta">
            ${escapeHtml(t('byArtisan'))} <strong>${escapeHtml(dispArtisan)}</strong> &middot; ${escapeHtml(dispSize)}
          </div>
          <p style="font-size:0.86rem; color:var(--text-muted); margin:0 0 0.75rem;">
            ${escapeHtml(dispBackstory.slice(0, 108))}...
          </p>
          <div class="mask-card__price-row">
            <div>
              <span class="mask-price">₹${Number(m.price).toLocaleString('en-IN')}</span>
              <span style="font-size:0.78rem; color:var(--text-soft); text-decoration:line-through; margin-left:0.35rem;">₹${Number(m.middlemanRetail || Math.round(m.price * 2.1)).toLocaleString('en-IN')}</span>
            </div>
            <span style="font-size:0.75rem; font-weight:700; color:var(--accent-forest);">${escapeHtml(t('directArtisan'))}</span>
          </div>
          <div class="mask-card__actions">
            <button type="button" class="btn btn-secondary btn-sm" ${m.inStock ? '' : 'disabled'} onclick="addToCart('${m.id}')">
              ${escapeHtml(t('addToCartBtn'))}
            </button>
            <button type="button" class="btn btn-primary btn-sm" ${m.inStock ? '' : 'disabled'} onclick="buyNowSingle('${m.id}')">
              ${escapeHtml(t('orderNowBtn'))}
            </button>
          </div>
          <button type="button" class="btn btn-secondary btn-sm mask-card__story-btn" onclick="openQrModal('${m.id}')">
            ${escapeHtml(t('scanQrStoryBtn'))}
          </button>
        </div>
      </article>`;
    })
    .join('');
}

function initCatalogControls() {
  document.querySelectorAll('#catalogFilters .filter-pill').forEach((pill) => {
    pill.addEventListener('click', () => {
      document.querySelectorAll('#catalogFilters .filter-pill').forEach((p) => p.classList.remove('is-active'));
      pill.classList.add('is-active');
      activeFilter = pill.dataset.filter;
      renderMaskCatalog();
    });
  });

  document.getElementById('catalogSearch').addEventListener('input', (e) => {
    searchQuery = e.target.value;
    renderMaskCatalog();
  });
}

function addToCart(maskId) {
  const mask = state.masks.find((m) => m.id === maskId);
  if (!mask || !mask.inStock) return;
  const existing = cart.find((c) => c.id === maskId);
  if (existing) existing.qty += 1;
  else cart.push({ id: mask.id, title: mask.title, price: Number(mask.price), qty: 1 });
  updateBadges();
  showToast(t('toastAddedCart', { title: pickLang(mask, 'title') }));
}

function buyNowSingle(maskId) {
  const mask = state.masks.find((m) => m.id === maskId);
  if (!mask || !mask.inStock) return;
  const existing = cart.find((c) => c.id === maskId);
  if (!existing) cart.push({ id: mask.id, title: mask.title, price: Number(mask.price), qty: 1 });
  updateBadges();
  openCartModal();
}

function changeCartQty(maskId, delta) {
  const item = cart.find((c) => c.id === maskId);
  if (!item) return;
  item.qty += delta;
  if (item.qty <= 0) cart = cart.filter((c) => c.id !== maskId);
  updateBadges();
  openCartModal();
}

function openCartModal() {
  if (!cart.length) {
    openModal(`
      <span class="eyebrow" style="margin-bottom:0.6rem;">${escapeHtml(t('modalCartEmptyEyebrow'))}</span>
      <h2 id="modalTitle" style="font-size:1.5rem;">${escapeHtml(t('modalCartEmptyTitle'))}</h2>
      <p style="color:var(--text-muted);">${escapeHtml(t('modalCartEmptyDesc'))}</p>
      <a href="#catalog" class="btn btn-primary" onclick="closeModal()">${escapeHtml(t('navShopMasks'))}</a>
    `);
    return;
  }

  const total = cart.reduce((sum, i) => sum + i.price * i.qty, 0);
  const rowsHtml = cart
    .map(
      (i) => {
        const maskObj = state.masks.find((m) => m.id === i.id);
        const itemTitle = maskObj ? pickLang(maskObj, 'title') : i.title;
        return `
      <div style="display:flex; justify-content:space-between; align-items:center; gap:0.6rem; padding:0.65rem 0; border-bottom:1px solid var(--border-warm);">
        <div>
          <strong style="font-size:0.93rem;">${escapeHtml(itemTitle)}</strong>
          <div style="font-size:0.8rem; color:var(--text-muted);">₹${i.price.toLocaleString('en-IN')} ${escapeHtml(t('eachWord'))}</div>
        </div>
        <div style="display:flex; align-items:center; gap:0.45rem;">
          <button type="button" class="btn btn-secondary btn-sm" onclick="changeCartQty('${i.id}', -1)">&minus;</button>
          <strong>${i.qty}</strong>
          <button type="button" class="btn btn-secondary btn-sm" onclick="changeCartQty('${i.id}', 1)">+</button>
        </div>
      </div>`;
      }
    )
    .join('');

  openModal(`
    <span class="eyebrow" style="margin-bottom:0.55rem;">${escapeHtml(t('modalCheckoutEyebrow'))}</span>
    <h2 id="modalTitle" style="font-size:1.5rem;">${escapeHtml(t('modalCheckoutTitle'))}</h2>
    <div style="margin:0.75rem 0 1rem;">${rowsHtml}</div>
    <div style="display:flex; justify-content:space-between; font-size:1.1rem; font-weight:700; margin-bottom:1rem;">
      <span>${escapeHtml(t('orderTotalLabel'))}</span>
      <span style="color:var(--accent-vermilion);">₹${total.toLocaleString('en-IN')}</span>
    </div>

    <form id="checkoutForm" style="display:grid; gap:0.75rem;">
      <div class="form-row" style="margin-top:0;">
        <div class="field">
          <label for="orderBuyerName">${escapeHtml(t('fullNameLabel'))}</label>
          <input id="orderBuyerName" type="text" required placeholder="e.g., Ritwik Ghosh" />
        </div>
        <div class="field">
          <label for="orderBuyerPhone">${escapeHtml(t('mobileLabel'))}</label>
          <input id="orderBuyerPhone" type="text" required placeholder="+91 98..." />
        </div>
      </div>
      <div class="field">
        <label for="orderAddress">${escapeHtml(t('addressLabel'))}</label>
        <input id="orderAddress" type="text" required placeholder="${escapeHtml(t('addressPlaceholder'))}" />
      </div>
      <div class="form-row" style="margin-top:0;">
        <div class="field">
          <label for="orderPin">${escapeHtml(t('pinLabel'))}</label>
          <input id="orderPin" type="text" required placeholder="e.g., 700001" />
        </div>
        <div class="field">
          <label for="orderPayment">${escapeHtml(t('paymentLabel'))}</label>
          <select id="orderPayment">
            <option value="UPI Zero-Commission Escrow">${escapeHtml(t('payUpi'))}</option>
            <option value="Cash on Delivery (India Post)">${escapeHtml(t('payCod'))}</option>
          </select>
        </div>
      </div>
      <button type="submit" class="btn btn-primary" style="margin-top:0.4rem;">
        ${escapeHtml(t('placeOrderBtn', { total: total.toLocaleString('en-IN') }))}
      </button>
    </form>
  `);

  document.getElementById('checkoutForm').addEventListener('submit', async (e) => {
    e.preventDefault();
    const buyerName = document.getElementById('orderBuyerName').value.trim();
    const phone = document.getElementById('orderBuyerPhone').value.trim();
    const address = document.getElementById('orderAddress').value.trim();
    const pin = document.getElementById('orderPin').value.trim();
    const payment = document.getElementById('orderPayment').value;

    // Prefer the real backend so orders are stored in backend-data.json.
    // This requires a logged-in buyer (OTP-verified). Otherwise fall back to local demo.
    try {
      const token = MM && MM.getToken && MM.getToken();
      const session = MM && MM.getSession && MM.getSession();
      if (token && session && session.type === 'buyer') {
        const r = await MM.api('/api/orders', {
          method: 'POST',
          body: { items: cart.map((c) => ({ id: c.id, qty: c.qty })), address, pin, phone, payment }
        });
        cart = [];
        saveState();
        renderAll();
        closeModal();
        showToast(t('toastOrderSent', { id: (r.order && r.order.id) || 'OK' }));
        return;
      }
    } catch (_) {
      // fall through to local demo
    }

    const orderId = `ORD-CHH-${Math.floor(1042 + Math.random() * 8900)}`;
    const newOrder = {
      id: orderId,
      buyerName,
      phone,
      address,
      pin,
      payment,
      items: cart.map((c) => ({ ...c })),
      total,
      status: 'New',
      createdAt: t('justNow')
    };
    state.orders.unshift(newOrder);
    cart = [];
    saveState();
    renderAll();
    closeModal();
    showToast(t('toastOrderSent', { id: orderId }) + ' (local demo)');
  });
}

async function openQrModal(maskId) {
  // Always fetch the specific product from the backend so the QR/GI data shown
  // comes from the stored product (generated when the mask was registered).
  let backendMask = null;
  try {
    const r = await fetch('/api/masks/' + encodeURIComponent(maskId));
    const d = await r.json();
    if (d && d.ok && d.mask) backendMask = d.mask;
  } catch (_) {}
  const local = state.masks.find((item) => item.id === maskId) || state.masks[0];
  const m = Object.assign({}, local || {}, backendMask || {});
  if (m.id !== maskId) m.id = maskId;
  const dispTitle = pickLang(m, 'title');
  const altSub = currentLang === 'bn' ? m.title : (m.titleBn || '');
  openModal(`
    <span class="tag-chip tag-chip--gi" style="margin-bottom:0.75rem;">${escapeHtml(t('qrBadge', { giId: m.giId }))}</span>
    <h2 id="modalTitle" style="font-size:1.55rem;">${escapeHtml(dispTitle)}</h2>
    <p class="bn" style="color:var(--text-muted); margin-top:-0.35rem;">${escapeHtml(altSub)}</p>
    <div style="display:flex; flex-wrap:wrap; gap:1.2rem; align-items:center; margin:1rem 0; background:var(--bg-paper); padding:1rem; border-radius:12px; border:1px solid var(--border-warm);">
      <div class="qr-svg-box">${m.qrDataUrl ? `<img src="${m.qrDataUrl}" alt="QR" style="width:108px;height:108px;" />` : generateQrSvg(m.id + m.giId)}</div>
      <div style="flex:1; min-width:210px;">
        <p style="margin:0 0 0.4rem; font-size:0.9rem;"><strong>${escapeHtml(t('qrArtisanLabel'))}</strong> ${escapeHtml(pickLang(m, 'artisan'))}</p>
        <p style="margin:0 0 0.4rem; font-size:0.9rem;"><strong>${escapeHtml(t('qrWorkshopLabel'))}</strong> ${escapeHtml(pickLang(m, 'cluster'))}</p>
        <p style="margin:0; font-size:0.9rem;"><strong>${escapeHtml(t('qrPriceLabel'))}</strong> <strong style="color:var(--accent-vermilion);">₹${Number(m.price).toLocaleString('en-IN')}</strong></p>
      </div>
    </div>
    <p style="font-size:0.92rem; color:var(--text-muted);"><strong>${escapeHtml(t('qrBackstoryLabel'))}</strong> ${escapeHtml(pickLang(m, 'backstory'))}</p>
    <div style="display:flex; gap:0.65rem; margin-top:1.1rem;">
      <button type="button" class="btn btn-primary" onclick="closeModal(); buyNowSingle('${m.id}')">${escapeHtml(t('orderDirectlyBtn'))}</button>
      <button type="button" class="btn btn-secondary" onclick="closeModal()">${escapeHtml(t('closeBtn'))}</button>
    </div>
  `);
}

/* --------------------------------------------------------------------------
   Live Performance Broadcast Stage (Canvas + Audio + Chat)
   -------------------------------------------------------------------------- */

function initLiveStage() {
  const youtubeFrame = document.getElementById('youtubeStageFrame');
  const canvas = document.getElementById('liveStageCanvas');
  const stageOverlay = document.getElementById('stageOverlayTop');
  const togglePlayerModeBtn = document.getElementById('togglePlayerModeBtn');
  const toggleStreamBtn = document.getElementById('toggleStreamBtn');
  const ctx = canvas.getContext('2d');
  const stageImg = new Image();
  stageImg.src = 'assets/hero-chhau-bg.jpg';

  isYoutubeMode = true;
  if (stageOverlay) stageOverlay.classList.add('is-hidden');

  let tick = 0;
  function drawFrame() {
    if (!isYoutubeMode) {
      const w = canvas.width;
      const h = canvas.height;
      ctx.clearRect(0, 0, w, h);

      if (stageImg.complete && stageImg.naturalWidth > 0) {
        const zoom = isStreamPlaying ? 1.03 + Math.sin(tick * 0.015) * 0.02 : 1.02;
        const sw = w * zoom;
        const sh = h * zoom;
        const sx = (w - sw) / 2 + (isStreamPlaying ? Math.cos(tick * 0.012) * 10 : 0);
        const sy = (h - sh) / 2;
        ctx.drawImage(stageImg, sx, sy, sw, sh);
      } else {
        ctx.fillStyle = '#1f1614';
        ctx.fillRect(0, 0, w, h);
      }

      const spotX = w * (0.5 + Math.sin(tick * 0.02) * 0.22);
      const grad = ctx.createRadialGradient(spotX, h * 0.35, 30, spotX, h * 0.45, w * 0.52);
      grad.addColorStop(0, 'rgba(255, 210, 120, 0.22)');
      grad.addColorStop(1, 'rgba(15, 10, 9, 0.52)');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, w, h);

      ctx.fillStyle = 'rgba(15, 10, 9, 0.72)';
      ctx.fillRect(0, h - 66, w, 66);

      const act = LIVE_ACTS[activeActIdx];
      const actFont = currentLang === 'bn' ? '"Noto Sans Bengali", sans-serif' : '"Plus Jakarta Sans", sans-serif';
      ctx.fillStyle = '#f4c16d';
      ctx.font = `700 18px ${actFont}`;
      ctx.fillText(`${pickLang(act, 'name')} — ${pickLang(act, 'troupe')}`, 24, h - 36);

      ctx.fillStyle = '#e5dad0';
      ctx.font = `400 13px ${actFont}`;
      ctx.fillText(pickLang(act, 'note'), 24, h - 14);

      if (isAudioPlaying && isStreamPlaying) {
        for (let i = 0; i < 10; i++) {
          const barH = 10 + Math.abs(Math.sin(tick * 0.22 + i * 0.7)) * 28;
          ctx.fillStyle = '#f4c16d';
          ctx.fillRect(w - 150 + i * 12, h - 16 - barH, 7, barH);
        }
      }

      if (!isStreamPlaying) {
        ctx.fillStyle = 'rgba(0,0,0,0.45)';
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = '#ffffff';
        ctx.font = currentLang === 'bn' ? '700 22px "Noto Sans Bengali", sans-serif' : '700 26px "Fraunces", serif';
        ctx.textAlign = 'center';
        ctx.fillText(t('stagePausedCanvas'), w / 2, h / 2);
        ctx.textAlign = 'left';
      }

      if (isStreamPlaying) tick += 1;
    }
    requestAnimationFrame(drawFrame);
  }
  requestAnimationFrame(drawFrame);

  togglePlayerModeBtn.addEventListener('click', () => {
    isYoutubeMode = !isYoutubeMode;
    youtubeFrame.classList.toggle('is-hidden', !isYoutubeMode);
    canvas.classList.toggle('is-hidden', isYoutubeMode);
    if (stageOverlay) stageOverlay.classList.toggle('is-hidden', isYoutubeMode);
    toggleStreamBtn.classList.toggle('is-hidden', isYoutubeMode);
    syncStageControlsLanguage();
  });

  // Controls
  toggleStreamBtn.addEventListener('click', () => {
    isStreamPlaying = !isStreamPlaying;
    syncStageControlsLanguage();
  });

  document.getElementById('toggleAudioBtn').addEventListener('click', () => {
    isAudioPlaying = !isAudioPlaying;
    syncStageControlsLanguage();
    if (isAudioPlaying) startDhamsaBeat();
    else stopDhamsaBeat();
  });

  document.querySelectorAll('.act-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.act-btn').forEach((b) => b.classList.remove('is-active'));
      btn.classList.add('is-active');
      activeActIdx = Number(btn.dataset.act);
      const startSec = Number(btn.dataset.start || 0);
      if (youtubeFrame) {
        youtubeFrame.src = `https://www.youtube.com/embed/hWaumiLwg2U?start=${startSec}&autoplay=1&rel=0&modestbranding=1`;
      }
      const actName = pickLang(LIVE_ACTS[activeActIdx], 'name');
      document.getElementById('liveActTitle').textContent = actName;
      appendChatMessage(t('chatHost'), t('chatSwitchedSession', { name: actName }));
    });
  });

  // Live Viewer counter slight pulse
  setInterval(() => {
    if (!isStreamPlaying) return;
    const el = document.getElementById('liveViewerCount');
    const base = Number(el.textContent) || 348;
    const next = Math.max(310, base + Math.floor(Math.random() * 5 - 2));
    el.textContent = next;
  }, 4500);

  // Initial chat messages
  seedLiveChatMessages();

  document.getElementById('liveChatForm').addEventListener('submit', (e) => {
    e.preventDefault();
    const input = document.getElementById('liveChatInput');
    const text = input.value.trim();
    if (!text) return;
    appendChatMessage(t('chatYou'), text);
    input.value = '';
  });
}

function seedLiveChatMessages() {
  const feed = document.getElementById('liveChatFeed');
  if (!feed) return;
  feed.innerHTML = '';
  appendChatMessage(t('chatSeed1Name'), t('chatSeed1Msg'));
  appendChatMessage(t('chatSeed2Name'), t('chatSeed2Msg'));
}

function syncStageControlsLanguage() {
  const togglePlayerModeBtn = document.getElementById('togglePlayerModeBtn');
  const toggleStreamBtn = document.getElementById('toggleStreamBtn');
  const toggleAudioBtn = document.getElementById('toggleAudioBtn');
  const badge = document.getElementById('liveStreamBadgeText');
  const actTitle = document.getElementById('liveActTitle');

  if (togglePlayerModeBtn) {
    togglePlayerModeBtn.textContent = isYoutubeMode ? t('btnInteractiveStage') : t('btnBackYoutube');
  }
  if (toggleStreamBtn) {
    toggleStreamBtn.textContent = isStreamPlaying ? t('btnPauseStage') : t('btnResumeStage');
  }
  if (toggleAudioBtn) {
    toggleAudioBtn.textContent = isAudioPlaying ? t('btnMuteDhamsa') : t('btnPlayDhamsa');
  }
  if (badge) {
    badge.textContent = isYoutubeMode
      ? t('liveBadgeStreaming')
      : (isStreamPlaying ? t('liveBadgeArena') : t('liveBadgePaused'));
  }
  if (actTitle && LIVE_ACTS[activeActIdx]) {
    actTitle.textContent = pickLang(LIVE_ACTS[activeActIdx], 'name');
  }
}

function appendChatMessage(sender, msg) {
  const feed = document.getElementById('liveChatFeed');
  const line = document.createElement('div');
  line.innerHTML = `<strong style="color:#f4c16d;">${escapeHtml(sender)}:</strong> ${escapeHtml(msg)}`;
  feed.appendChild(line);
  feed.scrollTop = feed.scrollHeight;
}

function sendReactionKey(key) {
  appendChatMessage(t('chatReaction'), t(key));
}

function sendReaction(msg) {
  appendChatMessage(t('chatReaction'), msg);
}

function startDhamsaBeat() {
  try {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;
    if (!audioCtx) audioCtx = new AudioCtx();
    if (audioCtx.state === 'suspended') audioCtx.resume();
    let step = 0;
    const pattern = [95, 0, 140, 95, 180, 0, 130, 95];
    audioTimer = setInterval(() => {
      const freq = pattern[step % pattern.length];
      step += 1;
      if (!freq) return;
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(freq, audioCtx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(42, audioCtx.currentTime + 0.14);
      gain.gain.setValueAtTime(0.18, audioCtx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 0.16);
      osc.connect(gain);
      gain.connect(audioCtx.destination);
      osc.start();
      osc.stop(audioCtx.currentTime + 0.17);
    }, 220);
  } catch (_) {}
}

function stopDhamsaBeat() {
  clearInterval(audioTimer);
  audioTimer = null;
}

/* --------------------------------------------------------------------------
   Dance Program Ticket Booking
   -------------------------------------------------------------------------- */

function updateTicketTotal() {
  const checked = document.querySelector('input[name="ticketTier"]:checked');
  const qtyEl = document.getElementById('ticketQty');
  const submitBtn = document.getElementById('bookTicketSubmitBtn');
  if (!checked || !qtyEl || !submitBtn) return;
  const [, priceStr] = checked.value.split('|');
  const total = Number(priceStr) * Number(qtyEl.value);
  submitBtn.textContent = t('bookTicketsBtn', { total: total.toLocaleString('en-IN') });
}

function initTicketBooking() {
  const tierLabels = document.querySelectorAll('#ticketTierList .tier-option');
  const qtyEl = document.getElementById('ticketQty');

  tierLabels.forEach((lbl) => {
    lbl.addEventListener('click', () => {
      tierLabels.forEach((l) => l.classList.remove('is-selected'));
      lbl.classList.add('is-selected');
      updateTicketTotal();
    });
  });
  qtyEl.addEventListener('change', updateTicketTotal);

  document.getElementById('ticketBookingForm').addEventListener('submit', (e) => {
    e.preventDefault();
    const program = document.getElementById('ticketProgramSelect').value;
    const checked = document.querySelector('input[name="ticketTier"]:checked').value;
    const [tier, priceStr] = checked.split('|');
    const unitPrice = Number(priceStr);
    const qty = Number(qtyEl.value);
    const guestName = document.getElementById('ticketVisitorName').value.trim();
    const contact = document.getElementById('ticketVisitorPhone').value.trim();

    const ticket = {
      id: `TKT-CHH-${Math.floor(1000 + Math.random() * 8999)}`,
      program,
      tier,
      qty,
      unitPrice,
      total: unitPrice * qty,
      guestName,
      contact,
      checkedIn: false,
      bookedAt: t('justNow')
    };

    state.tickets.unshift(ticket);
    saveState();
    renderAll();
    openTicketPassModal(ticket);
    showToast(t('toastTicketConfirmed', { id: ticket.id, name: guestName }));
  });

  updateTicketTotal();
}

function openTicketPassModal(ticket) {
  openModal(`
    <span class="tag-chip tag-chip--gi" style="margin-bottom:0.5rem;">${escapeHtml(t('modalTicketConfirmed'))}</span>
    <h2 id="modalTitle" style="font-size:1.5rem;">${escapeHtml(t('modalTicketReady'))}</h2>
    <div class="ticket-pass">
      <div style="display:flex; flex-wrap:wrap; gap:1rem; align-items:center;">
        <div class="qr-svg-box">${generateQrSvg(ticket.id + ticket.guestName)}</div>
        <div style="flex:1; min-width:210px;">
          <div style="font-size:0.78rem; font-weight:700; color:var(--accent-vermilion);">${escapeHtml(ticket.id)}</div>
          <strong style="font-size:1.05rem; display:block; margin:0.15rem 0;">${escapeHtml(ticket.program)}</strong>
          <div style="font-size:0.86rem; color:var(--text-muted);">${escapeHtml(t('modalPassLabel'))} <strong>${escapeHtml(ticket.tier)}</strong> &times; ${ticket.qty} ${escapeHtml(ticket.qty > 1 ? t('guestsWord') : t('guestWord'))}</div>
          <div style="font-size:0.86rem; color:var(--text-muted);">${escapeHtml(t('modalGuestLabel'))} <strong>${escapeHtml(ticket.guestName)}</strong> (${escapeHtml(ticket.contact)})</div>
          <div style="font-size:0.86rem; margin-top:0.25rem;">${escapeHtml(t('modalPaidLabel'))} <strong style="color:var(--accent-forest);">₹${ticket.total.toLocaleString('en-IN')}</strong></div>
        </div>
      </div>
      <div style="margin-top:0.85rem; padding-top:0.7rem; border-top:1px dashed var(--border-strong); font-size:0.8rem; color:var(--text-muted);">
        ${escapeHtml(t('modalVenueFooter'))}
      </div>
    </div>
    <div style="display:flex; gap:0.65rem; margin-top:1.1rem;">
      <button type="button" class="btn btn-primary" onclick="window.print()">${escapeHtml(t('printTicketBtn'))}</button>
      <button type="button" class="btn btn-secondary" onclick="closeModal()">${escapeHtml(t('doneBtn'))}</button>
    </div>
  `);
}

function openMyTicketsModal() {
  if (!state.tickets.length) {
    openModal(`
      <h2 id="modalTitle">${escapeHtml(t('noTicketsTitle'))}</h2>
      <p style="color:var(--text-muted);">${escapeHtml(t('noTicketsDesc'))}</p>
      <a href="#live-stage" class="btn btn-primary" onclick="closeModal()">${escapeHtml(t('bookProgramTicketsBtn'))}</a>
    `);
    return;
  }

  const list = state.tickets
    .map(
      (tkt) => `
      <div class="ticket-pass" style="margin-top:0.75rem;">
        <div style="display:flex; justify-content:space-between; align-items:center; gap:0.6rem; flex-wrap:wrap;">
          <div>
            <strong style="color:var(--accent-vermilion); font-size:0.82rem;">${escapeHtml(tkt.id)}</strong>
            <div style="font-weight:700;">${escapeHtml(tkt.program)}</div>
            <div style="font-size:0.83rem; color:var(--text-muted);">${escapeHtml(tkt.tier)} &middot; ${tkt.qty} ${escapeHtml(tkt.qty > 1 ? t('guestsWord') : t('guestWord'))} &middot; ${escapeHtml(tkt.guestName)}</div>
          </div>
          <button type="button" class="btn btn-secondary btn-sm" onclick="viewTicketById('${tkt.id}')">${escapeHtml(t('viewQrPassBtn'))}</button>
        </div>
      </div>`
    )
    .join('');

  openModal(`
    <span class="eyebrow" style="margin-bottom:0.5rem;">${escapeHtml(t('yourPassesEyebrow'))}</span>
    <h2 id="modalTitle" style="font-size:1.5rem;">${escapeHtml(t('yourPassesTitle', { count: state.tickets.length }))}</h2>
    ${list}
  `);
}

function viewTicketById(id) {
  const ticket = state.tickets.find((t) => t.id === id);
  if (ticket) openTicketPassModal(ticket);
}

/* --------------------------------------------------------------------------
   Cultural Fests & Visitor Notifications
   -------------------------------------------------------------------------- */

function renderEvents() {
  const topEvent = state.events[0];
  document.getElementById('topEventAnnouncement').innerHTML = `
    <strong>${escapeHtml(pickLang(topEvent, 'date'))}:</strong> ${escapeHtml(pickLang(topEvent, 'title'))} &mdash; ${escapeHtml(pickLang(topEvent, 'venue'))}
  `;

  document.getElementById('eventsListGrid').innerHTML = state.events
    .map(
      (ev) => `
      <article class="event-card">
        <div style="flex:1; min-width:240px;">
          <span class="event-card__date">${escapeHtml(pickLang(ev, 'type'))} &middot; ${escapeHtml(pickLang(ev, 'date'))}</span>
          <h3 style="margin-bottom:0.25rem; font-size:1.18rem;">${escapeHtml(pickLang(ev, 'title'))}</h3>
          <p style="margin:0 0 0.35rem; font-size:0.88rem; color:var(--text-muted);">${escapeHtml(pickLang(ev, 'desc'))}</p>
          <div style="font-size:0.8rem; font-weight:600; color:var(--text-soft);">&#128205; ${escapeHtml(pickLang(ev, 'venue'))}</div>
        </div>
        <div style="display:flex; flex-direction:column; gap:0.45rem;">
          <button type="button" class="btn ${ev.reminded ? 'btn-forest' : 'btn-secondary'} btn-sm" onclick="toggleEventReminder('${ev.id}')">
            ${escapeHtml(ev.reminded ? t('reminderSet') : t('remindMe'))}
          </button>
          <a href="#live-stage" class="btn btn-primary btn-sm">${escapeHtml(t('getTicketsBtn'))}</a>
        </div>
      </article>`
    )
    .join('');

  document.getElementById('subscriberCountNote').textContent = t('subscribersNote', { count: state.subscribers });
  const sellerSub = document.getElementById('sellerSubCount');
  if (sellerSub) sellerSub.textContent = state.subscribers;

  const previewBox = document.getElementById('sellerEventPreviewBox');
  if (previewBox && topEvent) {
    previewBox.innerHTML = `
      <span class="event-card__date">${escapeHtml(pickLang(topEvent, 'date'))}</span>
      <h4 style="margin-bottom:0.35rem;">${escapeHtml(pickLang(topEvent, 'title'))}</h4>
      <p style="font-size:0.88rem; color:var(--text-muted); margin:0 0 0.5rem;">${escapeHtml(pickLang(topEvent, 'desc'))}</p>
      <div style="font-size:0.8rem; color:var(--accent-forest); font-weight:700;">${escapeHtml(t('previewLiveBadge'))}</div>
    `;
  }
}

function toggleEventReminder(eventId) {
  const ev = state.events.find((e) => e.id === eventId);
  if (!ev) return;
  ev.reminded = !ev.reminded;
  saveState();
  renderEvents();
  showToast(ev.reminded ? t('toastReminderSet', { title: pickLang(ev, 'title') }) : t('toastReminderRemoved'));
}

function initVisitorNotifications() {
  document.getElementById('visitorAlertForm').addEventListener('submit', (e) => {
    e.preventDefault();
    const contact = document.getElementById('alertContact').value.trim();
    if (!contact) return;
    state.subscribers += 1;
    saveState();
    renderEvents();
    e.target.reset();
    showToast(t('toastSubscribed', { contact }));
  });

  document.getElementById('enableBrowserNotifBtn').addEventListener('click', () => {
    if (!('Notification' in window)) {
      showToast(t('toastPushUnavailable'));
      return;
    }
    Notification.requestPermission().then((perm) => {
      if (perm === 'granted') {
        new Notification('MukhoshGram', {
          body: pickLang(state.events[0], 'title') || t('notifyTitle')
        });
        showToast(t('toastPushEnabled'));
      } else {
        showToast(t('toastPushDenied'));
      }
    });
  });
}

function openAlertModal() {
  openModal(`
    <span class="eyebrow" style="margin-bottom:0.55rem;">${escapeHtml(t('modalAlertEyebrow'))}</span>
    <h2 id="modalTitle" style="font-size:1.5rem;">${escapeHtml(t('modalAlertTitle'))}</h2>
    <p style="font-size:0.9rem; color:var(--text-muted);">
      ${escapeHtml(t('modalAlertDesc'))}
    </p>
    <form id="modalAlertForm" style="display:grid; gap:0.8rem; margin-top:1rem;">
      <div class="field">
        <label for="modalAlertContact">${escapeHtml(t('notifyContactLabel'))}</label>
        <input id="modalAlertContact" type="text" required placeholder="${escapeHtml(t('notifyContactPlaceholder'))}" />
      </div>
      <button type="submit" class="btn btn-primary">${escapeHtml(t('notifyMeBtn'))}</button>
    </form>
  `);
  document.getElementById('modalAlertForm').addEventListener('submit', (e) => {
    e.preventDefault();
    const c = document.getElementById('modalAlertContact').value.trim();
    state.subscribers += 1;
    saveState();
    renderEvents();
    closeModal();
    showToast(t('toastAlertActivated', { contact: c }));
  });
}

/* --------------------------------------------------------------------------
   Seller Hub: Manage Orders, Sell New Mask, Broadcast Event, Verify Tickets
   -------------------------------------------------------------------------- */

function switchSellerTab(tabName) {
  document.querySelectorAll('[data-seller-tab]').forEach((btn) => {
    btn.classList.toggle('is-active', btn.dataset.sellerTab === tabName);
  });
  document.querySelectorAll('#seller-hub .proto-panel').forEach((panel) => {
    panel.classList.toggle('is-active', panel.id === `seller-${tabName}`);
  });
}

function renderSellerHub() {
  const totalRev = state.orders.reduce((s, o) => s + o.total, 0);
  const pendingCount = state.orders.filter((o) => o.status !== 'Delivered').length;
  const ticketsSold = state.tickets.reduce((s, tkt) => s + tkt.qty, 0);

  document.getElementById('sellerKpiGrid').innerHTML = `
    <div class="kpi-card">
      <div class="kpi-card__val">${pendingCount}</div>
      <div class="kpi-card__lbl">${escapeHtml(t('kpiOrders'))}</div>
    </div>
    <div class="kpi-card">
      <div class="kpi-card__val">₹${totalRev.toLocaleString('en-IN')}</div>
      <div class="kpi-card__lbl">${escapeHtml(t('kpiRev'))}</div>
    </div>
    <div class="kpi-card">
      <div class="kpi-card__val">${state.masks.length}</div>
      <div class="kpi-card__lbl">${escapeHtml(t('kpiMasks'))}</div>
    </div>
    <div class="kpi-card">
      <div class="kpi-card__val">${ticketsSold}</div>
      <div class="kpi-card__lbl">${escapeHtml(t('kpiTickets'))}</div>
    </div>
  `;

  const statusLabelMap = {
    New: t('statusNew'),
    Packed: t('statusPacked'),
    Dispatched: t('statusDispatched'),
    Delivered: t('statusDelivered')
  };

  // Orders list
  const nextStepMap = {
    New: { next: 'Packed', btn: t('btnMarkPacked') },
    Packed: { next: 'Dispatched', btn: t('btnDispatch') },
    Dispatched: { next: 'Delivered', btn: t('btnConfirmDelivery') },
    Delivered: null
  };

  document.getElementById('sellerOrdersList').innerHTML = state.orders
    .map((o) => {
      const action = nextStepMap[o.status];
      const itemSummary = o.items
        .map((i) => {
          const mObj = state.masks.find((m) => m.id === i.id);
          return `${mObj ? pickLang(mObj, 'title') : i.title} ×${i.qty}`;
        })
        .join(', ');
      return `
      <div class="order-row">
        <div style="flex:1; min-width:240px;">
          <div style="display:flex; align-items:center; gap:0.55rem; flex-wrap:wrap; margin-bottom:0.25rem;">
            <strong>${escapeHtml(o.id)}</strong>
            <span class="status-badge status-${o.status}">${escapeHtml(statusLabelMap[o.status] || o.status)}</span>
            <span style="font-size:0.78rem; color:var(--text-soft);">${escapeHtml(o.createdAt)}</span>
          </div>
          <div style="font-size:0.9rem;"><strong>${escapeHtml(itemSummary)}</strong> &mdash; ₹${o.total.toLocaleString('en-IN')}</div>
          <div style="font-size:0.82rem; color:var(--text-muted);">
            ${escapeHtml(t('buyerLabel'))} ${escapeHtml(o.buyerName)} (${escapeHtml(o.phone)}) &middot; ${escapeHtml(o.address)} - ${escapeHtml(o.pin)} &middot; <em>${escapeHtml(o.payment)}</em>
          </div>
        </div>
        <div>
          ${
            action
              ? `<button type="button" class="btn btn-primary btn-sm" onclick="advanceOrderStatus('${o.id}', '${action.next}')">${escapeHtml(action.btn)}</button>`
              : `<span style="color:var(--accent-forest); font-weight:700; font-size:0.84rem;">${escapeHtml(t('settledArtisan'))}</span>`
          }
        </div>
      </div>`;
    })
    .join('');

  // Seller Tickets list
  document.getElementById('sellerTicketsList').innerHTML = state.tickets
    .map(
      (tkt) => `
      <div class="order-row">
        <div>
          <strong>${escapeHtml(tkt.id)}</strong> &middot; ${escapeHtml(tkt.guestName)} (${tkt.qty} ${escapeHtml(tkt.qty > 1 ? t('guestsWord') : t('guestWord'))})
          <div style="font-size:0.84rem; color:var(--text-muted);">${escapeHtml(tkt.program)} &middot; ${escapeHtml(tkt.tier)} (₹${tkt.total.toLocaleString('en-IN')})</div>
        </div>
        <div>
          ${
            tkt.checkedIn
              ? `<span style="color:var(--accent-forest); font-weight:700; font-size:0.84rem;">${escapeHtml(t('checkedInBadge'))}</span>`
              : `<button type="button" class="btn btn-forest btn-sm" onclick="checkInTicket('${tkt.id}')">${escapeHtml(t('checkInBtn'))}</button>`
          }
        </div>
      </div>`
    )
    .join('');
}

function advanceOrderStatus(orderId, nextStatus) {
  const order = state.orders.find((o) => o.id === orderId);
  if (!order) return;
  order.status = nextStatus;
  saveState();
  renderAll();
  showToast(t('toastOrderUpdated', { id: orderId, status: t('status' + nextStatus) }));
}

function checkInTicket(ticketId) {
  const tkt = state.tickets.find((x) => x.id === ticketId);
  if (!tkt) return;
  tkt.checkedIn = true;
  saveState();
  renderSellerHub();
  showToast(t('toastCheckedIn', { name: tkt.guestName, id: tkt.id }));
}

function initSellerForms() {
  // Voice presets inside Seller Tab
  document.querySelectorAll('#voicePresets .preset-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('#voicePresets .preset-btn').forEach((b) => b.classList.remove('is-selected'));
      btn.classList.add('is-selected');
      const p = VOICE_PRESETS[btn.dataset.preset];
      if (!p) return;
      document.getElementById('sellMaskTitle').value = p.title;
      document.getElementById('sellMaskArtisan').value = p.artisan;
      document.getElementById('sellMaskSize').value = p.size;
      document.getElementById('sellMaskPrice').value = p.price;
      document.getElementById('sellMaskCategory').value = p.category;
      document.getElementById('sellMaskPhotoPreset').value = p.photo;
      document.getElementById('micStatus').textContent = t('micParsed', { text: p.transcript });
    });
  });

  document.getElementById('voiceMicBtn').addEventListener('click', () => {
    const SpeechRec = window.SpeechRecognition || window.webkitSpeechRecognition;
    const status = document.getElementById('micStatus');
    if (!SpeechRec) {
      status.textContent = t('micSimulated');
      showToast(t('toastVoiceSim'));
      return;
    }
    const rec = new SpeechRec();
    rec.lang = 'bn-IN';
    status.textContent = t('micListening');
    rec.onresult = (e) => {
      const spoken = e.results[0][0].transcript;
      const num = spoken.match(/\d{3,5}/);
      if (num) document.getElementById('sellMaskPrice').value = num[0];
      document.getElementById('sellMaskTitle').value = spoken.replace(/\d+/g, '').trim() || 'Handcrafted Chhau Mask';
      status.textContent = t('micHeard', { text: spoken });
    };
    rec.onerror = () => {
      status.textContent = t('micUnavailable');
    };
    rec.start();
  });

  document.getElementById('sellMaskPhotoFile').addEventListener('change', (e) => {
    const file = e.target.files?.[0];
    if (!file) {
      uploadedPhotoDataUrl = null;
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      uploadedPhotoDataUrl = reader.result;
      showToast(t('toastPhotoAttached', { name: file.name }));
    };
    reader.readAsDataURL(file);
  });

  document.getElementById('sellerAddMaskForm').addEventListener('submit', async (e) => {
    e.preventDefault();
    const title = document.getElementById('sellMaskTitle').value.trim();
    const artisan = document.getElementById('sellMaskArtisan').value.trim();
    const category = document.getElementById('sellMaskCategory').value;
    const size = document.getElementById('sellMaskSize').value.trim();
    const price = Number(document.getElementById('sellMaskPrice').value) || 900;
    const image = uploadedPhotoDataUrl || document.getElementById('sellMaskPhotoPreset').value;
    const backstory = document.getElementById('sellMaskStory').value.trim();

    // Register on the backend so the server generates the GI tag and QR immediately.
    const token = MM && MM.getToken && MM.getToken();
    const session = MM && MM.getSession && MM.getSession();
    if (!token || !session || session.type !== 'seller') {
      showToast(t('loginRequired'));
      location.href = 'login.html?role=seller';
      return;
    }
    try {
      const r = await MM.api('/api/masks', {
        method: 'POST',
        body: { title, artisan, category, size, price, image, backstory }
      });
      uploadedPhotoDataUrl = null;
      document.getElementById('sellMaskPhotoFile').value = '';
      document.getElementById('sellerAddMaskForm').reset();
      await refreshFromServer();
      showToast(t('toastMaskPublishedGi', { title, giId: (r.mask && r.mask.giId) || '' }));
    } catch (err) {
      showToast(err.message || 'Publish failed');
    }
  });

  document.getElementById('sellerPublishEventForm').addEventListener('submit', (e) => {
    e.preventDefault();
    const newEvt = {
      id: `evt-${Date.now()}`,
      title: document.getElementById('eventTitleInput').value.trim(),
      date: document.getElementById('eventDateInput').value.trim(),
      type: document.getElementById('eventTypeInput').value,
      venue: document.getElementById('eventVenueInput').value.trim(),
      desc: document.getElementById('eventDescInput').value.trim(),
      reminded: false
    };
    state.events.unshift(newEvt);
    saveState();
    renderEvents();
    e.target.reset();
    document.getElementById('eventVenueInput').value = '116B NH, Mukhosgram Open Stage, Chourda';
    showToast(t('toastEventPublished', { count: state.subscribers, title: newEvt.title }));

    if ('Notification' in window && Notification.permission === 'granted') {
      new Notification(`Charida Chhau Event: ${newEvt.title}`, {
        body: `${newEvt.date} · ${newEvt.venue}`
      });
    }
  });
}

/* --------------------------------------------------------------------------
   Modal Controls
   -------------------------------------------------------------------------- */

function openModal(html) {
  document.getElementById('modalBody').innerHTML = html;
  document.getElementById('appModal').classList.add('is-open');
}

function closeModal() {
  document.getElementById('appModal').classList.remove('is-open');
}

function initModal() {
  document.getElementById('modalCloseBtn').addEventListener('click', closeModal);
  document.getElementById('appModal').addEventListener('click', (e) => {
    if (e.target.id === 'appModal') closeModal();
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeModal();
  });
}

function renderAll() {
  updateBadges();
  renderMaskCatalog();
  renderEvents();
  renderSellerHub();
}

function setLanguage(lang) {
  currentLang = lang === 'bn' ? 'bn' : 'en';
  try {
    localStorage.setItem(LANG_STORAGE_KEY, currentLang);
  } catch (_) {}
  applyStaticTranslations();
  syncStageControlsLanguage();
  seedLiveChatMessages();
  updateTicketTotal();
  renderAll();
}

function initLanguageSwitcher() {
  document.querySelectorAll('.lang-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      setLanguage(btn.dataset.lang);
    });
  });
  applyStaticTranslations();
}

/* --------------------------------------------------------------------------
   Boot
   -------------------------------------------------------------------------- */

async function refreshFromServer() {
  try {
    const m = await fetch('/api/masks').then((r) => r.json());
    if (m && m.ok && Array.isArray(m.masks) && m.masks.length) {
      state.masks = m.masks;
      saveState();
    }
  } catch (_) {}
  try {
    const ev = await fetch('/api/events').then((r) => r.json());
    if (ev && ev.ok && Array.isArray(ev.events) && ev.events.length) {
      state.events = ev.events.map((x) => ({ ...x, reminded: x.reminded || false }));
      saveState();
    }
  } catch (_) {}
  renderAll();
}

document.addEventListener('DOMContentLoaded', () => {
  initLanguageSwitcher();
  initHeaderNav();
  initCatalogControls();
  initLiveStage();
  initTicketBooking();
  initVisitorNotifications();
  initSellerForms();
  initModal();
  syncStageControlsLanguage();
  renderAll();
  refreshFromServer();
});
