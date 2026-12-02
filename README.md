# Bekal Belajar ASAS Kelas 5 SD

Situs ringkasan materi dan latihan ASAS Semester Ganjil 2026/2027 untuk 9 mata pelajaran kelas 5 SD. Dibuat ramah HP dan tidak perlu dicetak.

## Isi folder
- `index.html` – beranda (kartu 9 mapel)
- `mapel.html` – halaman ringkasan + latihan (contoh: `mapel.html?m=ipas`)
- `data/*.js` – isi materi dan soal latihan per mapel (bisa diedit)
- `js/config.js` – nama sekolah, kelas, semester, urutan mapel
- `css/style.css` – tampilan

## Cara unggah (GitHub + Vercel)
1. Buat repository baru di GitHub, misalnya `bekal-asas-kelas5`.
2. Klik **Add file → Upload files**, lalu seret **seluruh isi** folder ini (bukan foldernya). Klik **Commit changes**.
3. Buka vercel.com → **Add New → Project** → pilih repository tadi → **Deploy** (tanpa pengaturan tambahan).
4. Bagikan link Vercel ke siswa/wali murid.

## Mengedit
- Nama sekolah: buka `js/config.js`, isi `sekolah: "Nama SD ..."`.
- Materi/soal: buka `data/namamapel.js`. Pada latihan, `a` = nomor jawaban benar (dimulai dari 0). Urutan pilihan diacak otomatis saat ditampilkan.
- Setelah diedit di GitHub, Vercel otomatis memperbarui situs.
