window.MAPEL = {
  id: "matematika", nama: "Matematika", ikon: "🔢", warna: "#2563EB",
  info: "PG, Isian, Uraian",
  topik: [
    {
      judul: "Bilangan Cacah sampai 100.000",
      pahami: "Setiap angka punya <b>nilai tempat</b>. Bacalah dari kiri ke kanan, kelompokkan tiga angka dari belakang dengan titik.",
      tabel: [
        ["Puluh ribuan", "Ribuan", "Ratusan", "Puluhan", "Satuan"],
        ["4", "5", "6", "7", "8"],
        ["40.000", "5.000", "600", "70", "8"]
      ],
      contoh: "45.678 dibaca <b>empat puluh lima ribu enam ratus tujuh puluh delapan</b>. Angka 5 bernilai <b>5.000</b> (ribuan).",
      awas: "<b>Nilai tempat</b> = posisinya (ribuan). <b>Nilai angka</b> = besarnya (5.000). Untuk mengurutkan, bandingkan angka dari yang paling kiri."
    },
    {
      judul: "Kelipatan, Faktor, KPK & FPB",
      pahami: "<b>Kelipatan</b> = hasil perkalian bilangan (4 → 4, 8, 12, 16 …). <b>Faktor</b> = bilangan yang membagi habis (12 → 1, 2, 3, 4, 6, 12).",
      tabel: [
        ["", "KPK", "FPB"],
        ["Artinya", "Kelipatan <b>Persekutuan Terkecil</b>", "Faktor <b>Persekutuan Terbesar</b>"],
        ["Contoh 12 & 18", "<b>36</b>", "<b>6</b>"],
        ["Kata kunci soal cerita", "\"bersamaan lagi\", \"bertemu lagi\", \"serentak\"", "\"dibagi sama banyak\", \"sebanyak-banyaknya\""]
      ],
      contoh: "Lampu A berkedip tiap 4 detik, lampu B tiap 6 detik. Berkedip bersamaan lagi setelah KPK(4, 6) = <b>12 detik</b>.<br>24 apel dan 36 jeruk dibagi ke kantong sama banyak. Jumlah kantong terbanyak = FPB(24, 36) = <b>12 kantong</b>.",
      awas: "KPK selalu ≥ bilangan terbesarnya. FPB selalu ≤ bilangan terkecilnya."
    },
    {
      judul: "Pecahan",
      pahami: "Pecahan biasa yang pembilangnya lebih besar dari penyebut bisa diubah menjadi <b>pecahan campuran</b>: bagi pembilang dengan penyebut.",
      ingat: [
        "7/4 = 7 : 4 = 1 sisa 3 → <b>1 3/4</b>",
        "Membandingkan: samakan penyebut dulu. 2/3 = 8/12 dan 3/4 = 9/12, jadi 2/3 <b>&lt;</b> 3/4",
        "Menjumlah/mengurangi: samakan penyebut, hitung bilangan bulat dan pecahannya",
        "Jika pecahan yang dikurangi lebih kecil, pinjam 1 dari bilangan bulat"
      ],
      contoh: "1 1/2 + 2 1/4 = 1 2/4 + 2 1/4 = <b>3 3/4</b><br>3 1/2 − 1 3/4 = 3 2/4 − 1 3/4 = 2 6/4 − 1 3/4 = <b>1 3/4</b>",
      awas: "Yang dijumlahkan hanya <b>pembilang</b>. Penyebut tetap (setelah disamakan)."
    },
    {
      judul: "Keliling Bangun Datar",
      pahami: "<b>Keliling</b> = jumlah panjang semua sisi terluar bangun.",
      tabel: [
        ["Bangun", "Rumus keliling"],
        ["Persegi", "4 × s"],
        ["Persegi panjang", "2 × (p + l)"],
        ["Segitiga", "a + b + c"],
        ["Jajargenjang", "2 × (alas + sisi miring)"],
        ["Segienam beraturan", "6 × s"]
      ],
      contoh: "Persegi panjang p = 12 cm, l = 8 cm → K = 2 × (12 + 8) = <b>40 cm</b>.",
      awas: "Segienam beraturan: <b>6 sisi sama panjang</b>, 6 sudut sama besar. Pada bangun gabungan, sisi yang menempel di dalam <b>tidak dihitung</b>."
    },
    {
      judul: "Luas Bangun Datar",
      pahami: "<b>Luas</b> = besar daerah di dalam bangun. Satuannya persegi (cm², m²).",
      tabel: [
        ["Bangun", "Rumus luas"],
        ["Persegi", "s × s"],
        ["Persegi panjang", "p × l"],
        ["Segitiga", "½ × alas × tinggi"],
        ["Jajargenjang", "alas × tinggi"],
        ["Layang-layang", "½ × d₁ × d₂"],
        ["Trapesium", "½ × (a + b) × t"]
      ],
      contoh: "Mencari yang belum diketahui: <b>lebar</b> = Luas : panjang. Luas 60 cm², p = 12 cm → l = <b>5 cm</b>.<br>Tinggi jajargenjang = Luas : alas.",
      awas: "Luas gabungan = jumlahkan luas tiap bagian. Selisih luas dua persegi: hitung masing-masing dulu, lalu kurangkan."
    }
  ],
  latihan: [
    { q: "Bilangan 63.208 dibaca ....", o: ["enam puluh tiga ribu dua puluh delapan", "enam puluh tiga ribu dua ratus delapan", "enam ribu tiga ratus dua puluh delapan", "enam puluh tiga ribu dua ratus delapan puluh"], a: 1, x: "63.208 = 63 ribu + 208 → enam puluh tiga ribu dua ratus delapan." },
    { q: "Nilai angka 7 pada bilangan 27.415 adalah ....", o: ["7", "70", "700", "7.000"], a: 3, x: "Angka 7 berada di tempat ribuan, jadi nilainya 7.000." },
    { q: "KPK dari 6 dan 8 adalah ....", o: ["2", "14", "24", "48"], a: 2, x: "Kelipatan 6: 6, 12, 18, 24. Kelipatan 8: 8, 16, 24. Terkecil yang sama = 24." },
    { q: "FPB dari 18 dan 24 adalah ....", o: ["3", "6", "9", "72"], a: 1, x: "Faktor 18: 1,2,3,6,9,18. Faktor 24: 1,2,3,4,6,8,12,24. Terbesar yang sama = 6." },
    { q: "Pecahan 11/4 jika diubah menjadi pecahan campuran adalah ....", o: ["2 1/4", "2 3/4", "3 1/4", "1 3/4"], a: 1, x: "11 : 4 = 2 sisa 3 → 2 3/4." },
    { q: "2 1/3 + 1 1/2 = ....", o: ["3 2/5", "3 5/6", "4 1/6", "3 1/6"], a: 1, x: "2 2/6 + 1 3/6 = 3 5/6." },
    { q: "Keliling persegi panjang dengan panjang 15 cm dan lebar 9 cm adalah ....", o: ["24 cm", "48 cm", "135 cm", "54 cm"], a: 1, x: "K = 2 × (15 + 9) = 2 × 24 = 48 cm." },
    { q: "Segienam beraturan memiliki sisi 7 cm. Kelilingnya ....", o: ["42 cm", "35 cm", "49 cm", "28 cm"], a: 0, x: "K = 6 × 7 = 42 cm." },
    { q: "Luas segitiga dengan alas 10 cm dan tinggi 8 cm adalah ....", o: ["80 cm²", "18 cm²", "40 cm²", "36 cm²"], a: 2, x: "L = ½ × 10 × 8 = 40 cm²." },
    { q: "Layang-layang dengan diagonal 12 cm dan 9 cm memiliki luas ....", o: ["108 cm²", "54 cm²", "42 cm²", "21 cm²"], a: 1, x: "L = ½ × 12 × 9 = 54 cm²." }
  ]
};
