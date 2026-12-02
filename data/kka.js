window.MAPEL = {
  id: "kka", nama: "Koding & Kecerdasan Artifisial", ikon: "🤖", warna: "#0F766E",
  info: "PG, Isian, Uraian",
  topik: [
    {
      judul: "Berpikir Komputasional",
      pahami: "<b>Berpikir komputasional</b> = cara memecahkan masalah secara runtut dan teratur, seperti cara kerja komputer. Manfaatnya: masalah sulit jadi lebih mudah, cepat, dan teratur.",
      tabel: [
        ["Konsep", "Artinya", "Contoh"],
        ["Dekomposisi", "Memecah masalah besar menjadi bagian kecil", "Mengemas nasi kotak: siapkan nasi, lauk, sayur, kotak"],
        ["Pengenalan pola", "Mencari kesamaan/keteraturan", "Bus berangkat tiap 30 menit: 07.00, 07.30, 08.00 → berikutnya <b>08.30</b>"],
        ["Abstraksi", "Memilih informasi <b>penting</b>, membuang yang tidak penting", "Menghitung harga: yang penting jumlah barang dan harganya, bukan warna bajunya"],
        ["Algoritma", "Langkah-langkah <b>berurutan</b> untuk menyelesaikan masalah", "Langkah menanam: siapkan pot → isi tanah → tanam biji → siram"]
      ],
      contoh: "Pola angka 3, 6, 9, 12, ... → berikutnya <b>15</b> (bertambah 3).",
      awas: "Abstraksi = <b>memilih yang penting</b>. Dekomposisi = <b>memecah</b> masalah."
    },
    {
      judul: "Flowchart & Logika",
      pahami: "<b>Flowchart (diagram alir)</b> = gambar langkah-langkah algoritma memakai simbol.",
      tabel: [
        ["Simbol", "Bentuk", "Fungsi"],
        ["⬭", "Oval (terminal)", "<b>Mulai</b> dan <b>selesai</b>"],
        ["▭", "Persegi panjang", "<b>Proses</b> (kegiatan/menghitung)"],
        ["▱", "Jajar genjang", "<b>Input/output</b> (masukan/keluaran)"],
        ["◇", "Belah ketupat", "<b>Keputusan</b> (ya/tidak)"],
        ["→", "Panah", "Arah alur"]
      ],
      ingat: [
        "<b>Kondisi bersyarat</b>: JIKA ... MAKA ... (jika hujan, maka bawa payung)",
        "<b>Pengulangan</b>: langkah yang dilakukan berkali-kali (menyiram tanaman setiap pagi, melompat 10 kali)"
      ],
      contoh: "JIKA nilai ≥ 75 MAKA \"Tuntas\", JIKA TIDAK maka \"Remedial\". Nilai 80 → <b>Tuntas</b>.",
      awas: "Belah ketupat = <b>keputusan</b>. Jajar genjang = <b>input/output</b>."
    },
    {
      judul: "Teknologi Digital",
      pahami: "<b>Teknologi digital</b> = alat elektronik yang bekerja dengan data angka (digital), misalnya komputer, HP, tablet, internet.",
      ingat: [
        "Di sekolah: belajar online, proyektor, absensi digital, mencari informasi",
        "Internet untuk budaya lokal: mengenalkan dan melestarikan tari, batik, lagu daerah lewat video/medsos",
        "Dampak negatif: kecanduan game, mata lelah, berita bohong (hoaks), perundungan siber",
        "Solusi: batasi waktu layar, cek kebenaran berita, didampingi orang tua"
      ],
      contoh: "Siswa membuat video tari daerah lalu mengunggahnya agar dikenal banyak orang → manfaat internet untuk <b>budaya lokal</b>.",
      awas: "Teknologi digital punya dampak <b>positif dan negatif</b>, tergantung cara memakainya."
    },
    {
      judul: "Perangkat Keras & Perangkat Lunak",
      pahami: "<b>Perangkat keras (hardware)</b> = bagian komputer yang bisa disentuh. <b>Perangkat lunak (software)</b> = program/aplikasi di dalam komputer.",
      tabel: [
        ["Jenis", "Contoh", "Fungsi"],
        ["Input (masukan)", "Keyboard, mouse, mikrofon, scanner, webcam", "Memasukkan data"],
        ["Proses", "CPU (prosesor)", "Mengolah data (otak komputer)"],
        ["Output (keluaran)", "Monitor, printer, speaker", "Menampilkan hasil"],
        ["Penyimpanan", "Hard disk, flashdisk", "Menyimpan data"]
      ],
      ingat: [
        "Cara kerja komputer: <b>input → proses → output</b> (→ disimpan)",
        "Software pengolah kata: <b>Microsoft Word</b>, Google Docs",
        "Software gambar/desain: <b>Paint</b>, <b>Canva</b>",
        "Membuat poster → paling tepat pakai <b>Canva</b> (aplikasi desain)"
      ],
      contoh: "Mengetik dengan keyboard (input) → diolah CPU (proses) → tampil di monitor (output).",
      awas: "Monitor = <b>output</b>, bukan input. Microsoft Word = <b>software</b>, bukan hardware."
    },
    {
      judul: "Keamanan Data Pribadi",
      pahami: "<b>Data pribadi</b> harus dijaga agar tidak disalahgunakan orang jahat.",
      ingat: [
        "Data pribadi yang <b>tidak boleh dibagikan</b>: kata sandi (password), alamat rumah, nomor HP, PIN, kode OTP, foto KK",
        "Ancaman: <b>penipuan (phishing)</b>, peretasan (hacker), tautan undian palsu",
        "Dapat pesan \"Selamat, Anda menang undian! Klik link ini\" → <b>jangan diklik</b>, hapus, beri tahu orang tua",
        "Kata sandi kuat: minimal <b>8 karakter</b>, campuran <b>huruf besar, huruf kecil, angka, dan simbol</b>, bukan tanggal lahir/nama",
        "Jangan memberi tahu kata sandi kepada siapa pun, kecuali orang tua"
      ],
      contoh: "Kata sandi kuat: <b>Bel@jar2026!</b> · Kata sandi lemah: <b>12345678</b>",
      awas: "Hadiah undian dari orang tak dikenal yang meminta data atau klik link = <b>penipuan</b>!"
    }
  ],
  latihan: [
    { q: "Memecah masalah besar menjadi bagian-bagian kecil disebut ....", o: ["abstraksi", "dekomposisi", "algoritma", "pengenalan pola"], a: 1, x: "Dekomposisi = memecah masalah." },
    { q: "Pola: 5, 10, 15, 20, ... Bilangan berikutnya adalah ....", o: ["21", "25", "30", "22"], a: 1, x: "Bertambah 5 setiap langkah → 25." },
    { q: "Memilih informasi yang penting saja disebut ....", o: ["abstraksi", "dekomposisi", "debugging", "algoritma"], a: 0, x: "Abstraksi = fokus pada yang penting." },
    { q: "Simbol flowchart berbentuk belah ketupat digunakan untuk ....", o: ["mulai/selesai", "proses", "keputusan", "input/output"], a: 2, x: "Belah ketupat = keputusan (ya/tidak)." },
    { q: "JIKA hari hujan MAKA membawa payung. Hari ini hujan, maka ....", o: ["tidak membawa apa-apa", "membawa payung", "membawa topi", "tidak berangkat"], a: 1, x: "Syarat terpenuhi → lakukan aksinya: bawa payung." },
    { q: "Perangkat berikut yang termasuk output adalah ....", o: ["keyboard", "mouse", "printer", "mikrofon"], a: 2, x: "Printer mengeluarkan hasil cetak → output." },
    { q: "Urutan cara kerja komputer yang benar adalah ....", o: ["output → proses → input", "input → proses → output", "proses → input → output", "input → output → proses"], a: 1, x: "Data masuk, diolah, lalu ditampilkan." },
    { q: "Aplikasi yang paling tepat untuk membuat poster adalah ....", o: ["Canva", "Kalkulator", "WhatsApp", "Pemutar musik"], a: 0, x: "Canva adalah aplikasi desain grafis." },
    { q: "Kata sandi yang paling kuat adalah ....", o: ["123456", "budi2015", "Sur4Baya#9", "password"], a: 2, x: "Campuran huruf besar, kecil, angka, dan simbol." },
    { q: "Kamu menerima pesan \"Selamat menang undian, klik link ini!\" dari nomor tidak dikenal. Sikap yang tepat adalah ....", o: ["langsung klik", "kirim data diri", "tidak mengklik dan memberi tahu orang tua", "sebarkan ke teman"], a: 2, x: "Itu kemungkinan penipuan (phishing)." }
  ]
};
