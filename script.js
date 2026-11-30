/* =========================================================
   ÖZKELEŞ TEL - ETKİLEŞİM VE İŞ MANTIĞI
   ========================================================= */

const WHATSAPP_NUMBER = "905370104265";

// 1. Mobil Menü ve Sticky Navbar
const navbar = document.getElementById("navbar");
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");
const scrollTopBtn = document.getElementById("scrollTopBtn");

menuToggle.addEventListener("click", () => {
  navLinks.classList.toggle("open");
  const isOpen = navLinks.classList.contains("open");
  menuToggle.innerHTML = isOpen
    ? '<i class="fa-solid fa-xmark"></i>'
    : '<i class="fa-solid fa-bars"></i>';
});

navLinks.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("open");
    menuToggle.innerHTML = '<i class="fa-solid fa-bars"></i>';
  });
});

window.addEventListener("scroll", () => {
  navbar.classList.toggle("scrolled", window.scrollY > 30);
  scrollTopBtn.classList.toggle("visible", window.scrollY > 500);
});

scrollTopBtn.addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
});

// Güncel yıl
const yearEl = document.getElementById("currentYear");
if (yearEl) yearEl.textContent = new Date().getFullYear();

// 2. Akıllı Metraj & WhatsApp Teklif Sihirbazı
const metersInput = document.getElementById("qMeters");
const metersValue = document.getElementById("qMetersValue");
const quoteForm = document.getElementById("quoteForm");

metersInput.addEventListener("input", () => {
  metersValue.textContent = metersInput.value >= 1000 ? "1000+" : metersInput.value;
});

quoteForm.addEventListener("submit", (e) => {
  e.preventDefault();

  const product = document.getElementById("qProduct").value;
  const height = document.getElementById("qHeight").value;
  const district = document.getElementById("qDistrict").value;
  const meters = metersInput.value >= 1000 ? "1000+ metre" : `${metersInput.value} metre`;
  const note = document.getElementById("qNote").value.trim();

  let message = `Merhaba Özkeleş Tel, web sitenizden fiyat teklifi almak istiyorum:\n\n`;
  message += `• Ürün Türü: ${product}\n`;
  message += `• Yükseklik: ${height}\n`;
  message += `• Tahmini Uzunluk: ${meters}\n`;
  message += `• Bölge / Durum: ${district}\n`;
  if (note) {
    message += `• Ek Not: ${note}\n`;
  }
  message += `\nUygun olduğunuzda dönüş yapabilir misiniz?`;

  const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
  window.open(url, "_blank", "noopener");
});

// 3. Hizmet Detay Modalı
const serviceDetails = {
  panel: {
    tag: "EN ÇOK TERCİH EDİLEN",
    title: "Panel Çit Sistemleri",
    desc: "Estetik görünümü ve bükümlü tel yapısı sayesinde sarkma yapmayan, site, villa, fabrika ve park çevreleri için ideal modern çit sistemidir.",
    specs: [
      "4.0 mm - 4.5 mm sıcak daldırma galvaniz üzeri elektrostatik fırın boya",
      "Standart yeşil (RAL 6005) ve antrasit gri renk seçenekleri",
      "Beton zemine çelik dübelli veya toprak zemine beton ankrajlı montaj",
      "100 cm, 120 cm, 150 cm ve 200 cm yükseklik alternatifleri"
    ]
  },
  telorgu: {
    tag: "EKONOMİK & DAYANIKLI",
    title: "Kafes Tel Örgü Sistemleri",
    desc: "Tarla, hobi bahçesi, meyvelik ve geniş arazilerin çevrelenmesinde hem maliyet avantajı hem de yüksek dayanıklılık sağlar.",
    specs: [
      "Sıcak daldırma galvaniz veya ekstra korumalı PVC kaplı seçenekler",
      "5x5 cm, 6x6 cm ve 7x7 cm göz aralığı alternatifleri",
      "Beton direk veya boru direk üzerine gergi telli sıkı uygulama",
      "Engebeli ve eğimli arazilerde bile pürüzsüz uyum"
    ]
  },
  cimcit: {
    tag: "ESTETİK & MAHREMİYET",
    title: "Dekoratif Çim Çit Uygulaması",
    desc: "Dışarıdan görüşü keserek tam mahremiyet sağlarken bahçenize ve duvarlarınıza dört mevsim yemyeşil, şık bir görünüm kazandırır.",
    specs: [
      "UV korumalı, güneş ışığında solma ve dökülme yapmayan PVC yapraklar",
      "Alev almaz ve yıkanabilir hijyenik malzeme yapısı",
      "Mevcut panel çit, tel örgü veya duvar üzerine hızlı montaj",
      "Konya'nın yaz sıcağına ve kış soğuğuna tam dayanıklılık"
    ]
  },
  jiletli: {
    tag: "YÜKSEK GÜVENLİK",
    title: "Jiletli & Dikenli Tel Sistemleri",
    desc: "Fabrika, depo, şantiye ve özel mülklerde izinsiz girişleri engelleyen en etkili caydırıcı çevre güvenlik sistemidir.",
    specs: [
      "45 cm, 60 cm ve 90 cm çapında helezonik veya düzlemsel jiletli tel",
      "Paslanmaz çelik veya yüksek karbonlu galvaniz bıçak yapısı",
      "Panel çit üstü, duvar üstü veya eğri beton direk başlıklarına uygulama",
      "Sıcak daldırma çift bükümlü dikenli tel alternatifleri"
    ]
  },
  beton: {
    tag: "SAĞLAM ALTYAPI",
    title: "Beton Çit Direkleri",
    desc: "Tel örgünün uzun yıllar gergin ve dik durmasını sağlayan, içi nervürlü inşaat demiri ile güçlendirilmiş dayanıklı beton direklerdir.",
    specs: [
      "200 cm, 240 cm ve 280 cm boy seçenekleri (Düz ve eğri boyunlu)",
      "Vibrasyonlu kalıp dökümü ile pürüzsüz ve çatlamaya dirençli gövde",
      "Payanda (destek) direkleri ile köşe ve germe noktalarında tam sabitleme",
      "Konya iklimindeki don ve sıcaklık farklarına karşı yüksek ömür"
    ]
  },
  kapi: {
    tag: "ÖZEL İMALAT",
    title: "Sürgülü & Yaya Bahçe Kapıları",
    desc: "Çevrelenen alanın giriş-çıkış konforunu tamamlayan, seçtiğiniz çit sistemiyle aynı renk ve dokuda üretilen sağlam kapı sistemleridir.",
    specs: [
      "İstenilen genişlikte raylı sürgülü veya çift kanatlı araç kapıları",
      "Kilitli, menteşeli tek kanatlı yaya giriş kapıları",
      "Otomatik motor kurulumuna uyumlu güçlü profil karkas",
      "Panel çit veya çim çit dolgulu estetik tasarım"
    ]
  }
};

const serviceModal = document.getElementById("serviceModal");
const modalTag = document.getElementById("modalTag");
const modalTitle = document.getElementById("modalTitle");
const modalDesc = document.getElementById("modalDesc");
const modalSpecs = document.getElementById("modalSpecs");
const modalWhatsappBtn = document.getElementById("modalWhatsappBtn");

document.querySelectorAll(".service-card").forEach((card) => {
  card.addEventListener("click", () => {
    const key = card.dataset.service;
    const data = serviceDetails[key];
    if (!data) return;

    modalTag.textContent = data.tag;
    modalTitle.textContent = data.title;
    modalDesc.textContent = data.desc;
    modalSpecs.innerHTML = data.specs
      .map((item) => `<li><i class="fa-solid fa-check"></i> <span>${item}</span></li>`)
      .join("");

    const waText = `Merhaba Özkeleş Tel, "${data.title}" hakkında detaylı bilgi ve fiyat teklifi almak istiyorum.`;
    modalWhatsappBtn.href = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(waText)}`;

    serviceModal.classList.add("open");
    document.body.style.overflow = "hidden";
  });
});

function closeServiceModal() {
  serviceModal.classList.remove("open");
  document.body.style.overflow = "";
}

document.querySelectorAll("[data-close-modal]").forEach((el) => {
  el.addEventListener("click", closeServiceModal);
});

// 4. Galeri Filtreleme & Tam Ekran Lightbox
const filterBtns = document.querySelectorAll(".filter-btn");
const galleryItems = document.querySelectorAll(".gallery-item");

filterBtns.forEach((btn) => {
  btn.addEventListener("click", () => {
    filterBtns.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");

    const filter = btn.dataset.filter;
    galleryItems.forEach((item) => {
      const matches = filter === "all" || item.dataset.category === filter;
      item.classList.toggle("hidden", !matches);
    });
  });
});

const lightbox = document.getElementById("lightbox");
const lightboxImg = document.getElementById("lightboxImg");
const lightboxCaption = document.getElementById("lightboxCaption");
const lightboxClose = document.getElementById("lightboxClose");

galleryItems.forEach((item) => {
  item.addEventListener("click", () => {
    const img = item.querySelector("img");
    lightboxImg.src = img.src;
    lightboxImg.alt = img.alt;
    lightboxCaption.textContent = item.dataset.title || img.alt;
    lightbox.classList.add("open");
    document.body.style.overflow = "hidden";
  });
});

function closeLightbox() {
  lightbox.classList.remove("open");
  document.body.style.overflow = "";
}

lightboxClose.addEventListener("click", closeLightbox);
lightbox.addEventListener("click", (e) => {
  if (e.target === lightbox) closeLightbox();
});

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    closeServiceModal();
    closeLightbox();
  }
});

// 5. Kaydırma (Scroll Reveal) Animasyonu
const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.12 }
);

document.querySelectorAll(".reveal").forEach((el) => revealObserver.observe(el));

// 6. Akıllı Önizleme Görseli Üreticisi (Gerçek Fotoğraflar Gelene Kadar)
function createArchitecturalVisual(type) {
  const configs = {
    hero: { bg1: "#0F172A", bg2: "#1E293B", accent: "#F59E0B", label: "PANEL ÇİT & TEL ÖRGÜ", pattern: "panel" },
    panel: { bg1: "#14532D", bg2: "#0F172A", accent: "#4ADE80", label: "PANEL ÇİT SİSTEMLERİ", pattern: "panel" },
    telorgu: { bg1: "#1E293B", bg2: "#334155", accent: "#F59E0B", label: "GALVANİZ TEL ÖRGÜ", pattern: "mesh" },
    cimcit: { bg1: "#064E3B", bg2: "#166534", accent: "#86EFAC", label: "DEKORATİF ÇİM ÇİT", pattern: "grass" },
    jiletli: { bg1: "#18181B", bg2: "#27272A", accent: "#F59E0B", label: "JİLETLİ & DİKENLİ TEL", pattern: "razor" },
    beton: { bg1: "#334155", bg2: "#1E293B", accent: "#CBD5E1", label: "BETON ÇİT DİREĞİ", pattern: "post" },
    kapi: { bg1: "#0F172A", bg2: "#1E293B", accent: "#F59E0B", label: "SÜRGÜLÜ & YAYA KAPISI", pattern: "gate" }
  };

  const c = configs[type] || configs.panel;
  let graphic = "";

  if (c.pattern === "panel") {
    graphic = `
      <defs>
        <pattern id="pGrid" width="28" height="56" patternUnits="userSpaceOnUse">
          <path d="M 28 0 L 0 0 0 56" fill="none" stroke="${c.accent}" stroke-opacity="0.35" stroke-width="1.5"/>
          <path d="M 0 24 L 28 24 M 0 32 L 28 32" stroke="${c.accent}" stroke-opacity="0.6" stroke-width="1.5"/>
        </pattern>
      </defs>
      <rect width="800" height="500" fill="url(#pGrid)"/>
      <rect x="180" y="70" width="18" height="360" rx="3" fill="#090E1A" stroke="${c.accent}" stroke-width="2"/>
      <rect x="602" y="70" width="18" height="360" rx="3" fill="#090E1A" stroke="${c.accent}" stroke-width="2"/>
    `;
  } else if (c.pattern === "mesh") {
    graphic = `
      <defs>
        <pattern id="mGrid" width="44" height="44" patternUnits="userSpaceOnUse">
          <path d="M22 0 L44 22 L22 44 L0 22 Z" fill="none" stroke="${c.accent}" stroke-opacity="0.4" stroke-width="1.6"/>
        </pattern>
      </defs>
      <rect width="800" height="500" fill="url(#mGrid)"/>
    `;
  } else if (c.pattern === "grass") {
    graphic = `
      <defs>
        <pattern id="gGrid" width="24" height="24" patternUnits="userSpaceOnUse">
          <circle cx="6" cy="6" r="4" fill="#22C55E" fill-opacity="0.28"/>
          <circle cx="18" cy="14" r="5" fill="#4ADE80" fill-opacity="0.2"/>
          <path d="M0 24 L12 0 L24 24" fill="none" stroke="#86EFAC" stroke-opacity="0.22" stroke-width="1.2"/>
        </pattern>
      </defs>
      <rect width="800" height="500" fill="url(#gGrid)"/>
    `;
  } else if (c.pattern === "razor") {
    graphic = `
      <g stroke="${c.accent}" stroke-opacity="0.55" fill="none" stroke-width="2.5">
        <circle cx="160" cy="210" r="85"/><circle cx="240" cy="210" r="85"/>
        <circle cx="320" cy="210" r="85"/><circle cx="400" cy="210" r="85"/>
        <circle cx="480" cy="210" r="85"/><circle cx="560" cy="210" r="85"/>
        <circle cx="640" cy="210" r="85"/>
      </g>
    `;
  } else if (c.pattern === "post") {
    graphic = `
      <g fill="#475569" stroke="${c.accent}" stroke-width="2" fill-opacity="0.65">
        <polygon points="150,430 182,430 182,150 225,95 200,82 150,142"/>
        <polygon points="370,430 402,430 402,150 445,95 420,82 370,142"/>
        <polygon points="590,430 622,430 622,150 665,95 640,82 590,142"/>
      </g>
    `;
  } else {
    graphic = `
      <rect x="130" y="100" width="540" height="290" rx="6" fill="none" stroke="${c.accent}" stroke-width="4" stroke-opacity="0.7"/>
      <line x1="400" y1="100" x2="400" y2="390" stroke="${c.accent}" stroke-width="3" stroke-opacity="0.7"/>
      <path d="M180 100 V390 M230 100 V390 M280 100 V390 M330 100 V390 M470 100 V390 M520 100 V390 M570 100 V390 M620 100 V390" stroke="${c.accent}" stroke-opacity="0.3" stroke-width="2"/>
    `;
  }

  const svg = `
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 500">
      <defs>
        <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="${c.bg1}"/>
          <stop offset="100%" stop-color="${c.bg2}"/>
        </linearGradient>
      </defs>
      <rect width="800" height="500" fill="url(#bg)"/>
      ${graphic}
      <rect x="24" y="424" width="320" height="44" rx="10" fill="#090E1A" fill-opacity="0.75"/>
      <text x="44" y="452" fill="#FFFFFF" font-family="sans-serif" font-size="18" font-weight="700" letter-spacing="1.5">ÖZKELEŞ TEL • ${c.label}</text>
    </svg>
  `.trim();

  return `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg)}`;
}

// img/ klasöründe dosya henüz yoksa şık mimari görseli devreye al
document.querySelectorAll("img[data-visual]").forEach((img) => {
  const applyFallback = () => {
    if (img.dataset.fallbackApplied) return;
    img.dataset.fallbackApplied = "true";
    img.src = createArchitecturalVisual(img.dataset.visual);
  };

  img.addEventListener("error", applyFallback);
  if (img.complete && img.naturalWidth === 0) {
    applyFallback();
  }
});