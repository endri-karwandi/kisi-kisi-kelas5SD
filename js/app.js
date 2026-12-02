(function () {
  var C = window.CONFIG;
  var id = (new URLSearchParams(location.search).get('m') || '').toLowerCase();
  var idx = C.daftar.findIndex(function (m) { return m.id === id; });
  if (idx < 0) { location.replace('index.html'); return; }

  var s = document.createElement('script');
  s.src = 'data/' + id + '.js';
  s.onload = function () { render(window.MAPEL); };
  s.onerror = function () { document.getElementById('judul').textContent = 'Materi belum tersedia'; };
  document.body.appendChild(s);

  function el(tag, cls, html) { var e = document.createElement(tag); if (cls) e.className = cls; if (html != null) e.innerHTML = html; return e; }

  function tabel(rows) {
    var h = '<div class="tbl"><table>';
    if (rows[0]) { h += '<thead><tr>'; rows[0].forEach(function (c) { h += '<th>' + c + '</th>'; }); h += '</tr></thead>'; }
    h += '<tbody>';
    rows.slice(1).forEach(function (r) { h += '<tr>'; r.forEach(function (c) { h += '<td>' + c + '</td>'; }); h += '</tr>'; });
    return h + '</tbody></table></div>';
  }

  function render(M) {
    document.title = M.nama + ' · Bekal Belajar ASAS Kelas 5';
    document.documentElement.style.setProperty('--c', M.warna);
    document.querySelector('meta[name=theme-color]').setAttribute('content', M.warna);
    document.getElementById('judul').textContent = M.ikon + ' ' + M.nama;
    document.getElementById('sub').textContent = C.kelas + ' · ' + M.info;
    if (M.id === 'bjawa') document.body.classList.add('jw');

    // ---------- Ringkasan ----------
    var R = document.getElementById('ringkas');
    R.appendChild(el('p', 'hint', 'Ketuk judul topik untuk membuka/menutup ringkasan.'));
    M.topik.forEach(function (t, i) {
      var d = el('details', 'tp');
      if (i === 0) d.open = true;
      d.appendChild(el('summary', null, '<span class="no">' + (i + 1) + '</span><span>' + t.judul + '</span><span class="ar">▶</span>'));
      var b = el('div', 'tpb');
      if (t.pahami) b.appendChild(el('div', 'box b-pahami', '<h4>📖 Ayo Pahami</h4><p>' + t.pahami + '</p>'));
      if (t.tabel || t.ingat) {
        var h = '<h4>⭐ Ingat Ya!</h4>';
        if (t.tabel) h += tabel(t.tabel);
        if (t.ingat) h += '<ul>' + t.ingat.map(function (x) { return '<li>' + x + '</li>'; }).join('') + '</ul>';
        b.appendChild(el('div', 'box b-ingat', h));
      }
      if (t.contoh) b.appendChild(el('div', 'box b-contoh', '<h4>💡 Contoh</h4><p>' + t.contoh + '</p>'));
      if (t.awas) b.appendChild(el('div', 'box b-awas', '<h4>⚠️ Jangan Tertukar</h4><p>' + t.awas + '</p>'));
      d.appendChild(b);
      R.appendChild(d);
    });
    var go = el('button', 'tab on', '✏️ Lanjut ke Latihan');
    go.style.width = '100%'; go.style.margin = '8px 0 4px';
    go.onclick = function () { pilih('latihan'); };
    R.appendChild(go);

    // ---------- Latihan ----------
    var L = document.getElementById('latihan');
    function buatLatihan() {
      L.innerHTML = '';
      L.appendChild(el('p', 'hint', 'Pilih satu jawaban yang paling tepat. Jawaban langsung diperiksa.'));
      var benar = 0, dijawab = 0, n = M.latihan.length;
      var bar = el('div', 'score', '<span>Nilai</span><b id="nilai">0</b><span id="prog">0/' + n + ' dijawab</span>');
      var ul = el('button', null, '🔄 Ulangi'); ul.onclick = function () { buatLatihan(); window.scrollTo(0, 0); };
      bar.appendChild(ul);
      var hasil = el('div', 'result');
      M.latihan.forEach(function (q, i) {
        var box = el('div', 'q');
        box.appendChild(el('div', 'qn', 'Soal ' + (i + 1)));
        box.appendChild(el('div', 'qt', q.q));
        var urut = q.o.map(function (_, k) { return k; });
        for (var j = urut.length - 1; j > 0; j--) { var r = Math.floor(Math.random() * (j + 1)); var tmp = urut[j]; urut[j] = urut[r]; urut[r] = tmp; }
        var fb = el('div', 'fb');
        var btns = [];
        urut.forEach(function (k, p) {
          var bt = el('button', 'opt', '<span class="L">' + 'ABCDE'[p] + '</span><span>' + q.o[k] + '</span>');
          bt.onclick = function () {
            btns.forEach(function (x) { x.disabled = true; });
            var ok = k === q.a;
            bt.classList.add(ok ? 'ok' : 'no');
            if (!ok) btns[urut.indexOf(q.a)].classList.add('ok');
            fb.className = 'fb show ' + (ok ? 'ok' : 'no');
            fb.innerHTML = (ok ? '✅ <b>Benar!</b> ' : '❌ <b>Belum tepat.</b> Jawabannya: <b>' + q.o[q.a] + '</b>. ') + (q.x || '');
            dijawab++; if (ok) benar++;
            var nilai = Math.round(benar / n * 100);
            document.getElementById('nilai').textContent = nilai;
            document.getElementById('prog').textContent = dijawab + '/' + n + ' dijawab';
            if (dijawab === n) {
              try { var sk = JSON.parse(localStorage.getItem('bekal5_skor') || '{}'); sk[M.id] = Math.max(nilai, sk[M.id] || 0); localStorage.setItem('bekal5_skor', JSON.stringify(sk)); } catch (e) {}
              var pesan = nilai === 100 ? 'Luar biasa! Semua benar! 🏆' : nilai >= 70 ? 'Bagus! Baca lagi topik yang salah, lalu ulangi ya. 👍' : 'Ayo baca ringkasan lagi, lalu coba ulangi. Kamu pasti bisa! 💪';
              hasil.innerHTML = '<div class="big">' + (nilai === 100 ? '🏆' : nilai >= 70 ? '🌟' : '📖') + '</div><h3 style="margin:4px 0">Nilaimu: ' + nilai + '</h3><p style="margin:0">' + benar + ' dari ' + n + ' soal benar. ' + pesan + '</p>';
              hasil.classList.add('show');
            }
          };
          btns.push(bt); box.appendChild(bt);
        });
        box.appendChild(fb);
        L.appendChild(box);
      });
      L.appendChild(hasil);
      L.appendChild(bar);
    }
    buatLatihan();

    // ---------- Navigasi mapel ----------
    var nav = document.getElementById('nav2');
    var prev = C.daftar[idx - 1], next = C.daftar[idx + 1];
    nav.innerHTML = (prev ? '<a href="mapel.html?m=' + prev.id + '">‹ ' + prev.nama + '</a>' : '<a href="index.html">🏠 Beranda</a>') +
      (next ? '<a href="mapel.html?m=' + next.id + '">' + next.nama + ' ›</a>' : '<a href="index.html">🏠 Beranda</a>');
  }

  function pilih(t) {
    document.querySelectorAll('.tab[data-t]').forEach(function (b) { b.classList.toggle('on', b.dataset.t === t); });
    document.getElementById('ringkas').hidden = t !== 'ringkas';
    document.getElementById('latihan').hidden = t !== 'latihan';
    window.scrollTo(0, 0);
  }
  document.querySelectorAll('.tab[data-t]').forEach(function (b) { b.onclick = function () { pilih(b.dataset.t); }; });
})();
