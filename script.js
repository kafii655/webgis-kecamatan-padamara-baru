
const PETA_KECAMATAN_URL = "./maps/peta%20kecamatan/index.html";


const dataDesa = [
  "Desa Bojanegara",
  "Desa Dawuhan",
  "Desa Gemuruh",
  "Desa Kalitinggar",
  "Desa Kalitinggar Kidul",
  "Desa Karanggambas",
  "Desa Karangjambe",
  "Desa Karangpule",
  "Desa Mipiran",
  "Desa Padamara",
  "Desa Prigi",
  "Desa Purbayasa",
  "Desa Sokawera",
  "Kelurahan Karangsentul"
].map((nama) => {
  const data = {
    "Desa Mipiran": { luas: "119,90 Ha", penduduk: "3.542 jiwa" },
    "Desa Karanggambas": { luas: "250,56 Ha", penduduk: "3.002 jiwa" },
    "Desa Kalitinggar": { luas: "86,87 Ha", penduduk: "3.018 jiwa" },
    "Desa Purbayasa": { luas: "97,24 Ha", penduduk: "2.429 jiwa" }
  };

  return {
    nama,
    luas: data[nama]?.luas || "Data belum tersedia",
    penduduk: data[nama]?.penduduk || "Data belum tersedia",
    deskripsi: `Ringkasan wilayah dan peta tematik ${nama}, Kecamatan Padamara.`,
    mapUrl: {
      "Desa Mipiran": "maps/peta desa/mipiran/index.html",
      "Desa Karanggambas": "maps/peta desa/karanggambas/index.html",
      "Desa Kalitinggar": "maps/peta desa/kalitinggar/index.html",
      "Desa Purbayasa": "maps/peta desa/purbayasa/index.html"
    }[nama] || ""
  };
});


const sekolahPadamara = {
  sdMi: [
    "MIS Ma'arif NU 1 Karanggambas",
    "MIS Ma'arif NU 2 Karanggambas",
    "MIS Ma'arif NU Gemuruh",
    "MIS Ma'arif NU Sokawera",
    "SD Negeri 1 Padamara",
    "SD Negeri 1 Gemuruh",
    "SD Negeri 1 Bojanegara",
    "SD Negeri 2 Bojanegara",
    "SD Negeri 1 Dawuhan",
    "SD Negeri 2 Dawuhan",
    "SD Negeri 1 Kalitinggar",
    "SD Negeri 2 Kalitinggar",
    "SD Negeri 1 Kalitinggar Kidul",
    "SD Negeri 1 Karanggambas",
    "SD Negeri 1 Karangjambe",
    "SD Negeri 2 Karangjambe",
    "SD Negeri 1 Karangpule",
    "SD Negeri 1 Karangsentul",
    "SD Negeri 2 Karangsentul",
    "SD Negeri 1 Mipiran",
    "SD Negeri 1 Prigi",
    "SD Negeri 1 Purbayasa",
    "SD Negeri 2 Purbayasa",
    "SD Negeri 1 Sokawera",
    "SD Islam Terpadu Bina Cita Bangsa"
  ],
  smpMts: [
    "SMP Negeri 1 Padamara",
    "SMP Negeri 2 Padamara",
    "SMP Abdi Negara 2 Padamara"
  ],
  smaSmk: [
    "SMA Negeri 1 Padamara"
  ]
};

/* =========================
   NAVIGASI HALAMAN
========================= */

function bukaMenu(targetId) {
  const pages = document.querySelectorAll(".page");
  const navButtons = document.querySelectorAll(".nav-btn");

  pages.forEach((p) => p.classList.remove("active"));
  navButtons.forEach((b) => b.classList.remove("active"));

  const targetPage = document.getElementById(targetId);

  if (targetPage) {
  targetPage.classList.add("active");

  if (targetId === "kecamatan") {
    initPetaKecamatan();
  }
}
  const activeBtn = document.querySelector(
    `.nav-btn[data-target="${targetId}"]`
  );

  if (activeBtn) {
    activeBtn.classList.add("active");
  }

  window.scrollTo({
    top: 0,
    behavior: "smooth"
  });

  setTimeout(initScrollReveal, 100);
}

/* =========================
   DAFTAR SEKOLAH
========================= */

function renderDaftarSekolah(titleId, listId, baseTitle, items) {
  const titleEl = document.getElementById(titleId);
  const listEl = document.getElementById(listId);

  if (titleEl) {
    titleEl.textContent = `${baseTitle} (${items.length} Data)`;
  }

  if (!listEl) return;

  listEl.innerHTML = "";

  items.forEach((nama) => {
    const li = document.createElement("li");
    li.textContent = nama;
    listEl.appendChild(li);
  });
}

/* =========================
   PETA KECAMATAN
========================= */

function initPetaKecamatan() {
  const frame = document.getElementById("frame-kecamatan");
  const placeholder = document.getElementById("placeholder-kecamatan");

  if (!frame || !placeholder) return;

  if (PETA_KECAMATAN_URL) {
    frame.src = PETA_KECAMATAN_URL;
    frame.style.display = "block";
    placeholder.style.display = "none";
  } else {
    frame.src = "";
    frame.style.display = "none";
    placeholder.style.display = "flex";
  }
}

/* =========================
   KARTU DESA
========================= */

function renderKartuDesa(list) {
  const cardsGrid = document.getElementById("desa-cards-grid");

  if (!cardsGrid) return;

  cardsGrid.innerHTML = "";

  list.forEach((desa) => {
    const btn = document.createElement("button");

    btn.type = "button";
    btn.className = "desa-tile";

    const nama = document.createElement("strong");
    nama.textContent = desa.nama;

    const status = document.createElement("span");
    status.textContent = desa.mapUrl
      ? "Peta siap"
      : "Belum dihubungkan";

    btn.append(nama, status);

    btn.addEventListener("click", () => {
      pilihDesa(desa, btn);
    });

    cardsGrid.appendChild(btn);
  });

  // Terapkan animasi pada kartu desa yang baru dibuat.
  initScrollReveal();
}

function pilihDesa(desa, el) {
  document.querySelectorAll(".desa-tile").forEach((t) => {
    t.classList.remove("active");
  });

  if (el) {
    el.classList.add("active");
  }

  const judul = document.getElementById("judul-desa");
  const desk = document.getElementById("deskripsi-desa");
  const luas = document.getElementById("luas-desa");
  const penduduk = document.getElementById("penduduk-desa");
  const status = document.getElementById("status-peta");
  const meta = document.getElementById("meta-desa");

  if (judul) judul.textContent = desa.nama;
  if (desk) desk.textContent = desa.deskripsi;
  if (luas) luas.textContent = desa.luas;
  if (penduduk) penduduk.textContent = desa.penduduk;

  if (status) {
    status.textContent = desa.mapUrl
      ? "Terhubung"
      : "Belum dihubungkan";
  }

  if (meta) {
    meta.style.display = "flex";
  }

  const frame = document.getElementById("frame-desa");
  const placeholder = document.getElementById("placeholder-desa");
  const teks = document.getElementById("teks-placeholder-desa");

  if (!frame || !placeholder || !teks) return;

  if (desa.mapUrl) {
    frame.src = desa.mapUrl;
    frame.style.display = "block";
    placeholder.style.display = "none";
  } else {
    frame.src = "";
    frame.style.display = "none";
    placeholder.style.display = "flex";

    teks.textContent =
      `Peta ${desa.nama} belum dihubungkan ke sub-folder maps/.`;
  }
}

/* =========================
   PENCARIAN DESA
========================= */

function filterDesa() {
  const input = document.getElementById("search-desa");
  const q = input ? input.value.toLowerCase() : "";

  renderKartuDesa(
    dataDesa.filter((d) =>
      d.nama.toLowerCase().includes(q)
    )
  );
}

/* =========================
   FORM MASUKAN
========================= */

function kirimMasukan(event) {
  event.preventDefault();

  const subjekEl = document.getElementById("subjek-masukan");
  const statusEl = document.getElementById("status-masukan");

  const subjek = subjekEl
    ? subjekEl.value
    : "Masukan";

  if (statusEl) {
    statusEl.textContent =
      `Masukan (${subjek}) tercatat secara lokal (belum terhubung ke server/email).`;
  }

  event.target.reset();
}

/* =========================
   ANIMASI SAAT SCROLL
========================= */

function initScrollReveal() {
  const elements = document.querySelectorAll(
    [
      "#beranda .kpi-card",
      "#beranda .section-block",
      "#beranda .two-col > .card",
      "#beranda .three-col > .edu-box",
      "#beranda .border-table",
      "#beranda .edu-intro",
      "#tentang .about-grid > *",
      "#tentang .feedback-shell",
      "#tentang .section-block",
      "#kecamatan .page-head-row",
      "#kecamatan .map-box",
      "#desa .page-head-row",
      "#desa .desa-tile",
      "#desa .detail-panel"
    ].join(",")
  );

  // Jika browser tidak mendukung IntersectionObserver.
  if (!("IntersectionObserver" in window)) {
    elements.forEach((el) => {
      el.classList.add("visible");
    });
    return;
  }

  const observer = new IntersectionObserver(
    (entries, currentObserver) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          currentObserver.unobserve(entry.target);
        }
      });
    },
    {
      threshold: 0.08,
      rootMargin: "0px 0px -30px 0px"
    }
  );

  elements.forEach((el) => {
    el.classList.add("reveal");

    if (!el.classList.contains("visible")) {
      observer.observe(el);
    }
  });
}

/* =========================
   ANIMASI BERANDA BERTAHAP
========================= */

function initAnimasiBeranda() {
  const kpiCards = document.querySelectorAll(
    "#beranda .kpi-card"
  );

  const visiCards = document.querySelectorAll(
    "#beranda .two-col > .card"
  );

  const eduCards = document.querySelectorAll(
    "#beranda .three-col > .edu-box"
  );

  kpiCards.forEach((card, index) => {
    card.style.transitionDelay = `${index * 0.12}s`;
  });

  visiCards.forEach((card, index) => {
    card.style.transitionDelay = `${index * 0.15}s`;
  });

  eduCards.forEach((card, index) => {
    card.style.transitionDelay = `${index * 0.15}s`;
  });
}

/* =========================
   SAAT HALAMAN DIMUAT
========================= */

document.addEventListener("DOMContentLoaded", () => {

  // Navigasi menu.
  document.querySelectorAll(".nav-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      bukaMenu(btn.dataset.target);
    });
  });

  // Daftar desa untuk informasi cakupan.
  const coverageEl = document.getElementById(
    "coverage-desa-text"
  );

  if (coverageEl) {
    coverageEl.textContent = dataDesa
      .map((d) => d.nama)
      .join(" • ");
  }

  // Hubungkan tampilan peta kecamatan.
  initPetaKecamatan();

  // Tampilkan daftar sekolah.
  renderDaftarSekolah(
    "title-sd-mi",
    "list-sd-mi",
    "SD / MI",
    sekolahPadamara.sdMi
  );

  renderDaftarSekolah(
    "title-smp-mts",
    "list-smp-mts",
    "SMP / MTs",
    sekolahPadamara.smpMts
  );

  renderDaftarSekolah(
    "title-sma-smk",
    "list-sma-smk",
    "SMA / SMK / MA",
    sekolahPadamara.smaSmk
  );

  // Tampilkan kartu desa.
  renderKartuDesa(dataDesa);

  // Jalankan animasi.
  initAnimasiBeranda();
  initScrollReveal();

});

const menuToggle = document.getElementById("menu-toggle");
const navLinks = document.getElementById("nav-links");

if (menuToggle && navLinks) {
  menuToggle.addEventListener("click", () => {
    navLinks.classList.toggle("show");
  });
}