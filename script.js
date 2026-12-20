
const pengalaman = [
  {
    nama: "HIMSI",
    peran: "Staff Departemen Pengembangan Minat dan Bakat, Divisi Seni",
    tahun: "2025 sampai 2026",
    kategori: "kampus",
    poin: [
      "Penanggung jawab Divisi Seni Porgeselsi 2026",
      "Panitia SI FEST 2026 divisi Seminar dan Sales",
      "Mentor PKKMB Sistem Informasi Unsri 2026",
      "Panitia dan pengisi hiburan di SSMO dan SJF 2026"
    ]
  },
  {
    nama: "UKM Harmoni",
    peran: "Anggota Divisi Tari, Subdivisi Tari Tradisional",
    tahun: "2025 sampai sekarang",
    kategori: "kampus",
    poin: [
      "Pemeran utama Pagelaran 2026",
      "Pembimbing Ladas dan Pensi 2026",
      "Penanggung jawab Divisi Kestari Oprec 2026",
      "Panitia Divisi Acara Raker 2026"
    ]
  },
  {
    nama: "Owithy Business",
    peran: "Founder",
    tahun: "2025 sampai sekarang",
    kategori: "usaha",
    poin: [
      "Ngurus bisnis online reseller sendiri",
      "Jualan kosmetik, makeup, makanan ringan, fashion, dan banyak lagi"
    ]
  },
  {
    nama: "Princess Kitchen",
    peran: "Digital Marketing dan Business Development",
    tahun: "Usaha kuliner keluarga",
    kategori: "usaha",
    poin: [
      "Pegang media sosial usahanya",
      "Bikin desain promosi dan menu",
      "Bikin sistem pencatatan penjualan"
    ]
  },
  {
    nama: "Ekstrakurikuler Seni Tari",
    peran: "Ketua Seni Tari",
    tahun: "2023 sampai 2024",
    kategori: "sekolah",
    poin: [
      "Mengatur latihan dan pentas seni",
      "Membimbing adik adik junior",
      "Mewakili sekolah di lomba tari"
    ]
  },
  {
    nama: "Putra Putri Srijaya Negara",
    peran: "Putri Adiwiyata",
    tahun: "2022 sampai 2023",
    kategori: "sekolah",
    poin: [
      "Membuat pojok baca buat lingkungan sekolah",
      "Merealisasikan program kelas terbersih"
    ]
  },
  {
    nama: "OSIS SMA",
    peran: "Anggota Sekbid 7",
    tahun: "2022 sampai 2025",
    kategori: "sekolah",
    poin: [
      "Menjadi pembawa acara (MC)",
      "Panitia 17-an, Hari Guru, Hari Kartini, dan MPLS",
      "Mewakili OSIS di Festival Berbudaya FOSTAN"
    ]
  },
  {
    nama: "OSIS SMP dan Pramuka",
    peran: "Anggota",
    tahun: "2019 sampai 2022",
    kategori: "sekolah",
    poin: [
      "Mengikuti bikin pentas seni dan MPLS",
      "Ikut pelatihan kepemimpinan dan perkemahan"
    ]
  }
];

const wadah = document.getElementById("daftarPengalaman");
const tombolFilter = document.querySelectorAll(".filter");
const menuBtn = document.getElementById("menuBtn");
const menu = document.getElementById("menu");
const salinBtn = document.getElementById("salinBtn");

// Membuat elemen HTML
function buatEl(tag, kelas, teks) {
  const el = document.createElement(tag);
  if (kelas) el.className = kelas;
  if (teks) el.textContent = teks;
  return el;
}

// Membuat kartu pengalaman
function buatKartu(item) {
  const kartu = buatEl("article", "kartu");
  const daftar = buatEl("ul");

  item.poin.forEach(function (teks) {
    daftar.appendChild(buatEl("li", "", teks));
  });

  kartu.append(
    buatEl("h3", "", item.nama),
    buatEl("p", "peran", item.peran),
    buatEl("p", "tahun", item.tahun),
    daftar
  );

  return kartu;
}

// Menampilkan pengalaman berdasarkan kategori
function tampilkan(kategori) {
  wadah.innerHTML = "";

  pengalaman
    .filter(function (p) {
      return kategori === "semua" || p.kategori === kategori;
    })
    .forEach(function (p) {
      wadah.appendChild(buatKartu(p));
    });
}

// Filter pengalaman
tombolFilter.forEach(function (tombol) {
  tombol.addEventListener("click", function () {
    tombolFilter.forEach(function (t) {
      t.classList.remove("aktif");
      t.setAttribute("aria-pressed", "false");
    });

    tombol.classList.add("aktif");
    tombol.setAttribute("aria-pressed", "true");
    tampilkan(tombol.dataset.filter);
  });
});

// Menu untuk layar kecil
function aturMenu(buka) {
  menu.classList.toggle("buka", buka);
  menuBtn.setAttribute("aria-expanded", String(buka));
}

menuBtn.addEventListener("click", function () {
  aturMenu(!menu.classList.contains("buka"));
});

// Menutup menu saat memilih tautan
menu.addEventListener("click", function (e) {
  if (e.target.closest("a")) aturMenu(false);
});

// Menutup menu dengan tombol Escape
document.addEventListener("keydown", function (e) {
  if (e.key === "Escape" && menu.classList.contains("buka")) {
    aturMenu(false);
    menuBtn.focus();
  }
});

// Menutup menu saat mengetuk bagian lain halaman
document.addEventListener("click", function (e) {
  if (
    menu.classList.contains("buka") &&
    !menu.contains(e.target) &&
    !menuBtn.contains(e.target)
  ) {
    aturMenu(false);
  }
});

// Menu tertutup otomatis saat layar menjadi lebar
window.matchMedia("(min-width: 761px)").addEventListener("change", function () {
  aturMenu(false);
});

// Menyalin teks. Cara modern dulu, lalu cara cadangan kalau tidak tersedia
function salinTeks(teks) {
  if (navigator.clipboard && window.isSecureContext) {
    return navigator.clipboard.writeText(teks);
  }

  return new Promise(function (berhasil, gagal) {
    const area = document.createElement("textarea");
    area.value = teks;
    area.setAttribute("readonly", "");
    area.style.position = "fixed";
    area.style.opacity = "0";
    document.body.appendChild(area);
    area.select();
    area.setSelectionRange(0, teks.length);

    const ok = document.execCommand("copy");
    area.remove();

    if (ok) berhasil();
    else gagal(new Error("Penyalinan ditolak browser"));
  });
}

// Memblok teks email supaya mudah disalin manual
function pilihTeks(el) {
  const rentang = document.createRange();
  rentang.selectNodeContents(el);
  const seleksi = window.getSelection();
  seleksi.removeAllRanges();
  seleksi.addRange(rentang);
}

// Tombol salin email
let pengaturSalin = null;

function kembalikanTombolSalin() {
  clearTimeout(pengaturSalin);
  pengaturSalin = setTimeout(function () {
    salinBtn.textContent = "Salin email";
  }, 2200);
}

salinBtn.addEventListener("click", function () {
  const emailEl = document.getElementById("emailTeks");
  // trim() membuang spasi dan baris kosong di sekitar teks email pada HTML
  const email = emailEl.textContent.trim();

  salinTeks(email).then(function () {
    salinBtn.textContent = "Tersalin yaaa ><";

    const kotak = salinBtn.getBoundingClientRect();
    hujanEmoji(kotak.left + kotak.width / 2, kotak.top);
    kembalikanTombolSalin();
  }).catch(function () {
    pilihTeks(emailEl);
    salinBtn.textContent = "Salin manual yaa";
    kembalikanTombolSalin();
  });
});

// Menampilkan semua pengalaman saat halaman dibuka
tampilkan("semua");

// Efek hujan emoji
const emojiHujan = ["💖", "✨", "🎀", "🌸", "💗"];

function hujanEmoji(x, y) {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    return;
  }

  for (let i = 0; i < 12; i++) {
    const el = buatEl(
      "span",
      "emoji-terbang",
      emojiHujan[i % emojiHujan.length]
    );

    el.style.left = x + "px";
    el.style.top = y + "px";

    document.body.appendChild(el);

    const sudut = (Math.PI * 2 * i) / 12 + Math.random() * 0.5;
    const jarak = 60 + Math.random() * 80;
    const geserX = Math.cos(sudut) * jarak;
    const geserY = Math.sin(sudut) * jarak - 40;

    const gerak = el.animate(
      [
        {
          transform: "translate(-50%, -50%) scale(0.4)",
          opacity: 1
        },
        {
          transform:
            "translate(calc(-50% + " +
            geserX +
            "px), calc(-50% + " +
            geserY +
            "px)) scale(1.1)",
          opacity: 0
        }
      ],
      {
        duration: 900 + Math.random() * 400,
        easing: "ease-out"
      }
    );

    gerak.onfinish = function () {
      el.remove();
    };
  }
}

// Efek klik pada foto, tanpa suara dan tanpa goyang
const fotoBtn = document.getElementById("fotoBtn");

fotoBtn.addEventListener("click", function (e) {
  const kotak = fotoBtn.getBoundingClientRect();

  hujanEmoji(
    e.clientX || kotak.left + kotak.width / 2,
    e.clientY || kotak.top + kotak.height / 3
  );

  jepret();
  setTimeout(jepret, 220);
});

// Mengganti tema warna
const titikTema = document.querySelectorAll(".titik");

function pasangTema(nama) {
  document.documentElement.dataset.tema = nama;

  titikTema.forEach(function (t) {
    t.setAttribute(
      "aria-pressed",
      t.dataset.tema === nama
    );
  });
}

let temaAwal = "pink";

try {
  const tersimpan = localStorage.getItem("tema");
  if (["pink", "lilac", "peach"].includes(tersimpan)) temaAwal = tersimpan;
} catch (e) {
  // Abaikan jika penyimpanan ditolak
}

pasangTema(temaAwal);

titikTema.forEach(function (t) {
  t.addEventListener("click", function () {
    pasangTema(t.dataset.tema);

    try {
      localStorage.setItem("tema", t.dataset.tema);
    } catch (e) {
      // Abaikan jika penyimpanan ditolak
    }
  });
});

// Animasi jepret visual
const kurangiGerak = window.matchMedia(
  "(prefers-reduced-motion: reduce)"
).matches;

function jepret() {
  if (kurangiGerak) return;

  fotoBtn.classList.remove("jepret");
  void fotoBtn.offsetWidth;
  fotoBtn.classList.add("jepret");
}

// Satu kilat kamera saat kursor diarahkan ke foto
fotoBtn.addEventListener("pointerenter", function (e) {
  if (e.pointerType !== "mouse") return;
  jepret();
});

// Satu kilat kamera saat foto difokus lewat keyboard
fotoBtn.addEventListener("focus", function () {
  if (fotoBtn.matches(":focus-visible")) jepret();
});

// Menandai menu sesuai bagian yang sedang dibaca
(function () {
  if (!("IntersectionObserver" in window)) return;

  const tautan = Array.from(menu.querySelectorAll('a[href^="#"]'));
  const bagian = document.querySelectorAll("main > section[id]");

  function tandai(id) {
    tautan.forEach(function (a) {
      if (a.hash === "#" + id) a.setAttribute("aria-current", "location");
      else a.removeAttribute("aria-current");
    });
  }

  const pengamat = new IntersectionObserver(function (daftar) {
    daftar.forEach(function (entri) {
      if (entri.isIntersecting) tandai(entri.target.id);
    });
  }, { rootMargin: "-35% 0px -55% 0px" });

  bagian.forEach(function (b) { pengamat.observe(b); });

  // Bagian Kontak pendek, jadi saat halaman mentok di bawah tandai Kontak
  window.addEventListener("scroll", function () {
    const dasar = window.innerHeight + window.scrollY >=
      document.documentElement.scrollHeight - 4;
    if (dasar && bagian.length) tandai(bagian[bagian.length - 1].id);
  }, { passive: true });
})();
