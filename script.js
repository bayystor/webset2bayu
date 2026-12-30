// === GANTI DI SINI ===
const NOMOR_WA = "628000000000"; // nomor WhatsApp Anda, awali 62
const PRODUK = [
  { kode: "TMP", nama: "Template Portfolio", harga: 75000, gaya: "" },
  { kode: "UI",  nama: "Paket UI Kit",       harga: 40000, gaya: "gray" },
  { kode: "BOT", nama: "Jasa Setup Bot",     harga: 100000, gaya: "dark" },
  { kode: "WEB", nama: "Landing Page",       harga: 150000, gaya: "" },
];

// Layar loading
addEventListener("load", () => document.getElementById("loader").classList.add("hide"));
setTimeout(() => document.getElementById("loader").classList.add("hide"), 2000);

// Daftar produk di halaman toko
const wadah = document.getElementById("products");
if (wadah) {
  wadah.innerHTML = PRODUK.map(p => {
    const pesan = encodeURIComponent(`Halo, saya mau order ${p.nama}`);
    return `<article class="card ${p.gaya} reveal">
      <div class="top"><span class="icon">${p.kode}</span><small>PRODUK DIGITAL</small></div>
      <h3>${p.nama}</h3>
      <div class="price"><span>Rp ${p.harga.toLocaleString("id-ID")}</span>
      <a class="btn small" target="_blank" rel="noopener" href="https://wa.me/${NOMOR_WA}?text=${pesan}">Order ↗</a></div>
    </article>`;
  }).join("");
  document.getElementById("count").textContent = `${PRODUK.length} PRODUK AKTIF`;
}

// Teks berjalan (digandakan agar tidak putus)
const track = document.getElementById("track");
if (track) track.innerHTML = `<span>${track.textContent}</span>`.repeat(2);

// Animasi muncul saat di-scroll + isi bar keahlian
const pengamat = new IntersectionObserver(list => list.forEach(e => {
  if (!e.isIntersecting) return;
  e.target.classList.add("show");
  e.target.querySelectorAll(".bar i").forEach(b => b.style.width = b.dataset.value + "%");
  pengamat.unobserve(e.target);
}), { threshold: 0.15 });
document.querySelectorAll(".reveal").forEach(el => pengamat.observe(el));

// Menu aktif mengikuti posisi scroll
const bagian = ["home", "about", "skills", "projects"].map(id => document.getElementById(id)).filter(Boolean);
function tandaiMenu() {
  if (!bagian.length) return;
  let aktif = bagian[0].id;
  bagian.forEach(s => { if (s.getBoundingClientRect().top < innerHeight / 3) aktif = s.id; });
  document.querySelectorAll(".menu a").forEach(a =>
    a.classList.toggle("active", a.hash === "#" + aktif));
}
addEventListener("scroll", tandaiMenu);
tandaiMenu();
