// ================= 1. TRANSISI LOADING SCREEN SAAT SELESAI LOAD HALAMAN =================
window.addEventListener('DOMContentLoaded', () => {
    const loader = document.querySelector('.page-loader');
    if (loader) {
        // Beri jeda 300ms agar mata pengguna sempat melihat transisi yang halus
        setTimeout(() => {
            loader.classList.add('fade-out');
        }, 300);
    }
});

// ================= 2. TRANSISI LOADING SCREEN SAAT TOMBOL PINDAH DIKLIK =================
document.addEventListener('DOMContentLoaded', () => {
    // Menangkap tombol "Pelajari Filosofi Lengkap" dan link navigasi "Kembali ke Beranda"
    const tombolPindahHalaman = document.querySelectorAll('.btn-teaser-filosofi, nav a[href="index.html"]');
    const loader = document.querySelector('.page-loader');

    tombolPindahHalaman.forEach(tombol => {
        tombol.addEventListener('click', function(e) {
            const linkTujuan = this.getAttribute('href');

            // Cek untuk memastikan link mengarah ke file HTML internal proyek
            if (linkTujuan && linkTujuan.includes('.html')) {
                e.preventDefault(); // Tahan dulu perpindahan instan bawaan browser
                
                loader.classList.remove('fade-out'); // Munculkan layar loading kembali

                // Setelah animasi fade-in selesai (500ms), barulah browser berpindah halaman asli
                setTimeout(() => {
                    window.location.href = linkTujuan;
                }, 500);
            }
        });
    });
});

// ================= 3. LOGIKA INTERAKTIF LEMARI TROFI =================
function tampilDetailTrofi(nama, jumlah, deskripsi) {
    const targetNama = document.getElementById('trofi-nama');
    const targetJumlah = document.getElementById('trofi-jumlah');
    const targetDeskripsi = document.getElementById('trofi-deskripsi');
    const targetDetailBox = document.getElementById('trofi-detail');

    // Suntikkan data trofi baru
    targetNama.innerText = nama;
    targetJumlah.innerText = "Jumlah Gelar Juara: " + jumlah + " Trofi";
    targetDeskripsi.innerText = deskripsi;

    // Trigger ulang efek animasi pudar (fade-in) kotak detail trofi
    targetDetailBox.style.animation = 'none';
    targetDetailBox.offsetHeight; /* Trik memicu ulang layout render engine */
    targetDetailBox.style.animation = 'fadeInEffect 0.5s ease-out';
}

// Menyuntikkan style keyframes animasi box trofi otomatis ke dokumen HTML
const styleSheet = document.createElement("style");
styleSheet.innerText = `
@keyframes fadeInEffect {
    from { opacity: 0; transform: translateY(10px); }
    to { opacity: 1; transform: translateY(0); }
}`;
document.head.appendChild(styleSheet);