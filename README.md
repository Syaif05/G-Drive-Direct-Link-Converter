# 🚀 G-Drive Direct Link Converter

Selamat datang di G-Drive Direct Link Converter! Ini adalah *tool* front-end sederhana namun kuat yang dibuat untuk mengubah link Google Drive (termasuk yang dibagikan) menjadi link *direct download* (unduhan langsung) yang bisa di-klik.

Dirancang untuk kecepatan dan kemudahan penggunaan, *tool* ini memiliki fitur cerdas untuk mengenali nama file secara otomatis dari teks yang Anda salin, menjadikannya sempurna untuk memproses *batch* link dalam jumlah besar.



## ✨ Fitur Utama

* **Konversi Instan:** Ubah link G-Drive standar menjadi link `uc?export=download` secara otomatis.
* **Parser Nama File Cerdas:** Secara otomatis mendeteksi nama file jika Anda menempelkan teks dalam format `NAMA_FILEhttps://link...`.
* **Proses Batch:** Masukkan link sebanyak yang Anda mau (dipisahkan oleh baris baru) dan konversi semuanya sekaligus.
* **Salin Sekaligus:** Tombol **"Salin Semua Hasil"** akan menyalin daftar lengkap dalam format `NAMA_FILE: LINK` (jika nama terdeteksi).
* **Salin Satu per Satu:** Salin link individual dengan cepat.
* **Desain Modern:** Tampilan *Glassmorphism* yang cantik dengan latar belakang gradien animasi.
* **Sepenuhnya Responsif:** Bekerja dengan baik di desktop maupun perangkat seluler.

## 🛠️ Teknologi yang Digunakan

* **HTML5:** Untuk struktur dasar website.
* **Tailwind CSS (via CDN):** Untuk styling utilitas yang cepat dan responsif.
* **CSS3 Kustom:** Untuk efek *Glassmorphism* dan animasi gradien latar belakang.
* **JavaScript (Vanilla):** Untuk semua logika DOM, ekstraksi Regex, dan fungsionalitas penyalinan.

## 💡 Cara Kerja (Fitur Cerdas!)

*Tool* ini menggunakan Regular Expression (Regex) untuk mengekstrak ID unik file Google Drive dari URL yang Anda masukkan.

Fitur utamanya adalah *parser* nama file. Jika Anda menempelkan baris seperti:

`Ben 10 - Protector of Earth.7zhttps://drive.google.com/file/d/1TX4...`

Script akan secara otomatis mengidentifikasi:
* **Nama File:** `Ben 10 - Protector of Earth.7z`
* **URL:** `https://drive.google.com/file/d/1TX4...`

Ini akan menampilkannya dengan rapi di kartu hasil dan menggunakannya untuk format "Salin Semua". Jika tidak ada nama file yang terdeteksi, ia hanya akan memproses link-nya saja.

## 🚀 Cara Menggunakan

Tidak perlu instalasi!

1.  Unduh atau *clone* repositori ini.
2.  Pastikan file `index.html`, `style.css`, dan `script.js` berada di folder yang sama.
3.  Buka `index.html` di browser favorit Anda.
4.  Tempelkan (paste) link Google Drive Anda ke dalam kotak teks.
5.  Klik tombol "Ubah Menjadi Direct Link".
6.  Salin hasil Anda!