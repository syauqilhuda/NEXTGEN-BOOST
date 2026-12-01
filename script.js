const CONFIG = {
  whatsappNumber: "6285129065170",

  serviceHours: "08.00 – 23.00 WIB",
};

// Daftar layanan. Harga awal dapat diedit sesuai kebutuhan bisnis.
const services = [
  {
    name: "Joki Push Rank",
    description: "Naik rank dengan proses yang mudah dan terarah.",
    price: 15000,
    symbol: "♛",
  },
  {
    name: "Joki Push Bintang",
    description: "Tambah bintang untuk mencapai target rank.",
    price: 10000,
    symbol: "★",
  },
  {
    name: "Joki Win Streak",
    description: "Membantu mengejar kemenangan beruntun.",
    price: 20000,
    symbol: "⚡",
  },
  {
    name: "Joki Menuju Mythic",
    description: "Dari rank Epic atau Legend menuju Mythic.",
    price: 50000,
    symbol: "♜",
  },
  {
    name: "Joki Mythical Honor",
    description: "Lanjutkan perjalanan menuju Mythical Honor.",
    price: 90000,
    symbol: "✦",
  },
  {
    name: "Joki Mythical Glory",
    description: "Kejar target Mythical Glory bersama kami.",
    price: 120000,
    symbol: "♕",
  },
  {
    name: "Joki Mythical Immortal",
    description: "Untuk target rank tertinggi dan tantangan lebih besar.",
    price: 200000,
    symbol: "⚔",
  },
];

// Daftar harga contoh per rank. Nilainya bebas diubah.
const rankPrices = [
  { rank: "Warrior", price: 10000 },
  { rank: "Elite", price: 15000 },
  { rank: "Master", price: 20000 },
  { rank: "Grandmaster", price: 30000 },
  { rank: "Epic", price: 50000 },
  { rank: "Legend", price: 80000 },
  { rank: "Mythic", price: 120000 },
  { rank: "Mythical Honor", price: 160000 },
  { rank: "Mythical Glory", price: 200000 },
  { rank: "Mythical Immortal", price: 300000 },
];

// Format angka menjadi mata uang Rupiah.
function formatRupiah(value) {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0,
  }).format(value);
}

// Membuat pesan WhatsApp dengan format otomatis.
function openWhatsApp(serviceName = "Belum ditentukan") {
  const message = [
    "Halo Admin NEXTGEN-BOOST!",
    "",
    "Saya ingin memesan jasa joki Mobile Legends.",
    "",
    "Nama:",
    `Layanan: ${serviceName}`,
    "Rank Saat Ini:",
    "Rank Tujuan:",
    "",
    "Mohon informasi lebih lanjut mengenai harga dan proses pemesanannya.",
  ].join("\n");

  const encodedMessage = encodeURIComponent(message);
  const whatsappUrl = `https://wa.me/${CONFIG.whatsappNumber}?text=${encodedMessage}`;
  window.open(whatsappUrl, "_blank", "noopener,noreferrer");
}

// Render card layanan dari data JavaScript.
function renderServices() {
  const container = document.getElementById("servicesGrid");
  if (!container) return;

  container.innerHTML = services
    .map(
      (service) => `
    <article class="service-card">
      <span class="service-symbol" aria-hidden="true">${service.symbol}</span>
      <h3>${service.name}</h3>
      <p>${service.description}</p>
      <div class="service-price">Mulai dari<strong>${formatRupiah(service.price)}</strong></div>
      <button class="btn btn-gold service-order" type="button" data-service="${service.name}">Pesan Sekarang</button>
    </article>
  `,
    )
    .join("");
}

// Render daftar harga rank.
function renderPrices() {
  const container = document.getElementById("priceList");
  if (!container) return;

  container.innerHTML = rankPrices
    .map(
      (item) => `
    <div class="price-row">
      <span>${item.rank}</span>
      <strong>${formatRupiah(item.price)}</strong>
    </div>
  `,
    )
    .join("");
}

// Semua tombol dengan atribut data-order dan tombol layanan diarahkan ke WhatsApp.
function setupWhatsAppButtons() {
  document.querySelectorAll("[data-order]").forEach((button) => {
    button.addEventListener("click", (event) => {
      event.preventDefault();
      openWhatsApp(button.dataset.order || "Konsultasi layanan");
    });
  });

  document.addEventListener("click", (event) => {
    const serviceButton = event.target.closest(".service-order");
    if (!serviceButton) return;
    openWhatsApp(serviceButton.dataset.service);
  });
}

// Hamburger menu untuk tablet dan smartphone.
function setupMobileMenu() {
  const toggle = document.getElementById("menuToggle");
  const menu = document.getElementById("navMenu");
  if (!toggle || !menu) return;

  toggle.addEventListener("click", () => {
    const isOpen = menu.classList.toggle("open");
    toggle.setAttribute("aria-expanded", String(isOpen));
    toggle.setAttribute("aria-label", isOpen ? "Tutup menu" : "Buka menu");
  });

  menu.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      menu.classList.remove("open");
      toggle.setAttribute("aria-expanded", "false");
      toggle.setAttribute("aria-label", "Buka menu");
    });
  });

  // Tutup menu jika pengguna menekan tombol Escape.
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      menu.classList.remove("open");
      toggle.setAttribute("aria-expanded", "false");
    }
  });
}

// Inisialisasi semua komponen halaman.
document.addEventListener("DOMContentLoaded", () => {
  renderServices();
  renderPrices();
  setupWhatsAppButtons();
  setupMobileMenu();

  document.getElementById("serviceHours").textContent = CONFIG.serviceHours;
  document.getElementById("currentYear").textContent = new Date().getFullYear();
});
