const formlogin = document.getElementById("form-login");
const halamanlogin = document.getElementById("halaman-login");
const halamanutama = document.getElementById("halaman-utama");
const halamankeseruan = document.getElementById("halaman-keseruan");
const pesanError = document.getElementById("pesan-error");

formlogin.addEventListener("submit", function(event){
event.preventDefault();

const username = document.getElementById("username").value;
const password = document.getElementById("password").value;

if (username === "Galuh" && password === "Guytama") {
halamanlogin.style.display="none";
halamanutama.style.display="block";
pesanError.textContent="";
}

else {
pesanError.textContent="Username atau Password Salah!"
}
});
function logout() {
    tutupMenu();
    halamanutama.style.display="none";
    halamankeseruan.style.display="none";
    halamanlogin.style.display="flex";
    formlogin.reset();
}

// ===== Halaman Keseruan (Nongkrong, Kuliah, Kerja, Hobi) =====
function bukaKeseruan() {
    tutupMenu();
    halamanutama.style.display = "none";
    halamankeseruan.style.display = "block";
    window.scrollTo(0, 0);
}

function kembaliKeUtama() {
    halamankeseruan.style.display = "none";
    halamanutama.style.display = "block";
    window.scrollTo(0, 0);
}

function filterKeseruan(kategori, tombolAktif) {
    const semuaTab = document.querySelectorAll(".tab-filter");
    semuaTab.forEach(function(tab) {
        tab.classList.remove("aktif");
    });
    tombolAktif.classList.add("aktif");

    const semuaKartu = document.querySelectorAll(".kartu-keseruan");
    semuaKartu.forEach(function(kartu) {
        if (kategori === "semua" || kartu.dataset.kategori === kategori) {
            kartu.style.display = "flex";
        } else {
            kartu.style.display = "none";
        }
    });
}
const tombolTema = document.getElementById("toggle-tema");

// Untuk cek tema yang terakhir disimpan saat halaman dibuka
if (localStorage.getItem("tema") === "dark") {
    document.body.classList.add("dark-mode");
    tombolTema.textContent = "☼";
}
function gantiTema() {
    document.body.classList.toggle("dark-mode");

    if (document.body.classList.contains("dark-mode")) {
        tombolTema.textContent ="☼";
        localStorage.setItem("tema","dark");
    }
    else {
        tombolTema.textContent = "⏾";
        localStorage.setItem("tema", "light");
    }
}

// ===== Menu Garis Tiga (Hamburger) =====
const tombolMenu = document.getElementById("tombol-menu");
const menuDropdown = document.getElementById("menu-dropdown");
const menuWrapper = document.getElementById("menu-wrapper");
const daftarSosmed = document.getElementById("daftar-sosmed");
const tombolSosmed = document.getElementById("tombol-sosmed");

function toggleMenu() {
    tombolMenu.classList.toggle("aktif");
    menuDropdown.classList.toggle("terbuka");
}

function tutupMenu() {
    tombolMenu.classList.remove("aktif");
    menuDropdown.classList.remove("terbuka");
    daftarSosmed.classList.remove("terbuka");
    tombolSosmed.textContent = "🌐︎ Social Media ▾";
}

function toggleSosmed() {
    daftarSosmed.classList.toggle("terbuka");
    if (daftarSosmed.classList.contains("terbuka")) {
        tombolSosmed.textContent = "🌐︎ Social Media ▴";
    } else {
        tombolSosmed.textContent = "🌐︎ Social Media ▾";
    }
}

// Tutup menu otomatis saat klik di luar area menu
document.addEventListener("click", function(event) {
    if (menuWrapper && !menuWrapper.contains(event.target)) {
        tutupMenu();
    }
});

// ===== Slider Foto Profil & Keterangan About Me =====
// Tinggal ganti "foto", "posisi", "judul", dan "paragraf" sesuai foto lu nanti
const dataProfil = [
    {
        foto: "Profil_Galuh_Guytama.jpeg",
        posisi: "center 35%",
        alt: "Galuh Guytama",
        judul: "About Me",
        paragraf: [
            "Halo! Nama gue Galuh Guytama, lahir di Jakarta Selatan pada 10 Maret 2006 (sekarang berusia 20 tahun) dan berdomisili di area Gandaria Utara, Kebayoran Baru, Jakarta Selatan. Saat ini gue sedang menempuh pendidikan S1 Teknik Informatika di Fakultas Ilmu Komputer, Universitas Pamulang (Kampus Viktor 2).",
            "Selain kuliah, gue juga punya pengalaman kerja sebagai pramubakti di Bank Mandiri selama sekitar 1 tahun 1 bulan. Pengalaman itu ngajarin gue banyak hal soal ketelitian, komunikasi, dan tanggung jawab—bekal yang terus gue bawa sambil mendalami dunia teknologi dan informatika."
        ]
    },
    {
        foto: "Galuh_Work.jpeg",
        posisi: "center 55%",
        alt: "Pengalaman Kerja Galuh Guytama",
        judul: "Pengalaman Kerja",
        paragraf: [
            "Gue pernah bekerja sebagai pramubakti di Bank Mandiri selama sekitar 1 tahun 1 bulan. Di sana gue terbiasa bekerja dengan teliti, rapi, dan penuh tanggung jawab.",
            "Lingkungan kerja dan kebersamaan bareng rekan-rekan tim juga banyak ngajarin gue soal komunikasi dan kerja sama yang baik."
        ]
    },
    {
        foto: "Galuh_University.jpeg",
        posisi: "center 48%",
        alt: "Kuliah Galuh Guytama",
        judul: "Perjalanan Kuliah",
        paragraf: [
            "Saat ini gue sedang menempuh pendidikan S1 Teknik Informatika di Fakultas Ilmu Komputer, Universitas Pamulang (Kampus Viktor 2).",
            "Lewat perkuliahan ini gue terus belajar dan ngembangin skill di bidang teknologi, pemrograman, dan pembuatan website."
        ]
    }
];

let indexProfil = 0;
const fotoProfil = document.getElementById("foto-profil");
const judulAbout = document.getElementById("judul-about");
const isiAbout = document.getElementById("isi-about");
const indikatorFoto = document.getElementById("indikator-foto");
const sectionAbout = document.getElementById("about-me");

function tampilkanProfil(index) {
    const data = dataProfil[index];
    fotoProfil.classList.add("transisi-foto");
    sectionAbout.classList.add("transisi-foto");

    setTimeout(function() {
        fotoProfil.src = data.foto;
        fotoProfil.alt = data.alt;
        fotoProfil.style.objectPosition = data.posisi || "center";
        judulAbout.textContent = data.judul;

        isiAbout.textContent = "";
        data.paragraf.forEach(function(teks) {
            const p = document.createElement("p");
            p.textContent = teks;
            isiAbout.appendChild(p);
        });

        indikatorFoto.textContent = (index + 1) + " / " + dataProfil.length;

        fotoProfil.classList.remove("transisi-foto");
        sectionAbout.classList.remove("transisi-foto");
    }, 180);
}

function gantiFoto(arah) {
    indexProfil = (indexProfil + arah + dataProfil.length) % dataProfil.length;
    tampilkanProfil(indexProfil);
}

// Set indikator awal sesuai jumlah dataProfil
indikatorFoto.textContent = "1 / " + dataProfil.length;
// ===== Marquee Berganti Kata =====
const daftarKata = [
    "Support Terus Gue ya Guys",
    "Terimakasih telah mengunjungi website gue!"
];

let indexKata = 0;
const marqueeTeks = document.getElementById("marquee-teks");

// Ganti teks otomatis setiap 1 putaran selesai
marqueeTeks.addEventListener("animationiteration", function() {
    indexKata = (indexKata + 1) % daftarKata.length;
    marqueeTeks.textContent = daftarKata[indexKata];
});