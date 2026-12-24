const PESAN = [
  [
    "Aku ingin abadi dalam dekapanmu,",
    "bukan untuk menghentikan waktu,",
    "melainkan untuk mendengar seluruh riuh hatimu,",
    "tentang segala bahagia yang kau sembunyikan,",
    "juga luka yang tak pernah sempat kau ceritakan.",
  ],
  [
    "Aku ingin mengenalmu lebih dari sekadar senyummu,",
    "menemukan keindahan di balik kekuranganmu,",
    "dan tetap tersenyum bersama",
    "di dalam mimpi-mimpi indahmu.",
  ],
  [
    "Jika suatu hari jalan kita tak lagi searah,",
    "jangan khawatir, aku tak akan menyalahkan waktu.",
    "Sebab aku tahu,",
    "tidak semua yang kita cintai ditakdirkan untuk menetap,",
    "dan tidak semua yang pergi harus kehilangan makna.",
  ],
  [
    "Aku tidak takut kehilangan sosokmu,",
    "sebab mungkin kenangan masih dapat memelukku.",
    "Namun aku takut kehilangan cinta itu sendiri,",
    "sebab tanpanya,",
    "siapakah dirimu dalam ingatanku nanti?",
  ],
  [
    "Barangkali waktu akan mengubah segalanya,",
    "suaramu mungkin perlahan menjadi samar,",
    "wajahmu mungkin memudar dalam ingatan,",
    "dan hal-hal kecil yang dahulu begitu berarti",
    "mungkin tak lagi mampu membuatku tersenyum.",
  ],
  [
    "Namun, jika suatu hari aku tak lagi bisa mencintaimu",
    "seperti dahulu,",
    "izinkan aku tetap mengenangmu",
    "sebagai seseorang yang pernah membuatku",
    "ingin menjadi manusia yang lebih baik.",
  ],
  [
    "Aku tak meminta untuk menjadi duniamu,",
    "tak pula berharap menjadi alasan di balik setiap senyummu.",
    "Aku hanya ingin, selama kita masih memiliki waktu,",
    "kita dapat saling mengenal,",
    "saling memahami,",
    "dan sesekali berbahagia dalam perjalanan yang sama.",
  ],
  [
    "Sebab pada akhirnya,",
    "mencintai mungkin bukan tentang memiliki selamanya,",
    "melainkan tentang pernah menemukan seseorang",
    "yang membuat kita ingin memberikan",
    "bagian terbaik dari diri kita.",
  ],
  [
    "Dan apabila semua itu kelak hanya tersisa sebagai kenangan,",
    "semoga aku tidak mengingatmu dengan penyesalan,",
    "melainkan dengan sebuah senyuman kecil:",
  ],
  ["Terima kasih telah menjadi bagian", "dari kehidupan yang pernah ingin kuabadikan."],
];
const CINTA = Array.from(
  "tiamo·jetaime·tequiero·ichliebedich·ikhouvanjou·euteamo·kochamcię·사랑해·愛してる·我爱你·ятебялюблю·",
);
const TERIMA = Array.from(
  "terimakasih·thankyou·merci·gracias·danke·grazie·obrigado·ありがとう·謝謝·감사합니다·спасибо·",
);
const c = document.getElementById("c"),
  x = c.getContext("2d");
let hal = 0,
  debu = [],
  lepas = 0,
  W,
  H,
  fase = 0,
  mulai = 0,
  bintang = [],
  kunang = [],
  gambarSurat = [],
  lembar = [];
function ukur() {
  const d = window.devicePixelRatio || 1;
  W = c.clientWidth;
  H = c.clientHeight;
  c.width = W * d;
  c.height = H * d;
  x.setTransform(d, 0, 0, d, 0, 0);
  bintang = Array.from({ length: 240 }, () => ({
    x: Math.random() * W,
    y: Math.random() * H,
    s: 0.9 + Math.random() * 1.9,
    v: 14 + Math.random() * 30,
    f: Math.random() * 7,
  }));
  gambarSurat = [susun(false, true), susun(false, false)];
  debu = buatDebu();
  lembar = PESAN.map(buatKertas);
  siapkan();
}
function siapkan() {
  const R = Math.min(W * 0.42, H * 0.28);
  const acak = (n, a) => Math.abs(Math.sin(n * a) * 43758.5453) % 1;
  const puisi = Array.from(
    "sampaijumpa·seeyou·aurevoir·hastaluego·arrivederci·aufwiedersehen·totziens·atélogo·またね·안녕히·再见·доскорого·",
  );
  const lapis = [
    { p: 12, p1: 1, v: 0.22, m: 0.45 },
    { p: 8, p1: 0.68, v: -0.3, m: 0.35 },
    { p: 6, p1: 0.4, v: 0.4, m: 0.2 },
  ];
  kunang = Array.from({ length: 2200 }, (_, n) => {
    const u = acak(n + 1, 12.9898),
      v = acak(n + 1, 78.233),
      phi = u * 2 - 1,
      z = n % 9 < 4 ? 0 : n % 9 < 7 ? 1 : 2,
      l = lapis[z];
    const tepi = R * l.p1 * Math.pow(1 - Math.abs(phi), 0.55),
      dalam = R * l.p1 * l.m;
    const inti = n % 14 === 0,
      pinggir = n % 3 > 0;
    let r = pinggir ? dalam + tepi * (1 - l.m) : dalam + v * tepi * (1 - l.m),
      sudut =
        ((Math.floor(v * 997) % l.p) * 6.28318) / l.p + ((phi * 3.14159) / l.p) * 1.1;
    if (inti) {
      r = Math.sqrt(v) * R * 0.08;
      sudut = u * 6.28318;
    }
    return {
      r,
      sudut,
      inti,
      z,
      v: l.v,
      sx: W / 2 - 150 + v * 300,
      sy: H / 2 - 100 + u * 200,
      f: acak(n + 1, 39.425) * 7,
      h: puisi[n % puisi.length],
    };
  });
  let ke = 0;
  kunang.forEach((k, n) => {
    if (n % 8 === 0) {
      k.cincin = true;
      if (!k.inti) {
        k.lebur = true;
        k.inti = true;
        k.v = 0.22;
        k.r = Math.sqrt(k.f / 7) * R * 0.08;
        k.sudut = ke++ * 2.39996;
      }
    }
  });
  let urut = 0;
  kunang
    .filter((k) => !k.inti)
    .sort(
      (a, b) => (a.cincin ? 1 : 0) - (b.cincin ? 1 : 0) || a.z - b.z || a.sudut - b.sudut,
    )
    .forEach((k) => (k.h = puisi[urut++ % puisi.length]));
}
function langit(t) {
  x.fillStyle = "#0b0f1a";
  x.fillRect(0, 0, W, H);
  x.globalAlpha = fase === 1 ? 0.5 : 1;
  x.fillStyle = "#fff";
  bintang.forEach((b) => {
    x.beginPath();
    x.arc(b.x + Math.sin(t + b.f) * 12, ((b.y + t * b.v) % (H + 20)) - 10, b.s, 0, 7);
    x.fill();
  });
  x.globalAlpha = 1;
}
function susun(buka, hati) {
  const o = document.createElement("canvas");
  o.width = 240;
  o.height = 200;
  const g = o.getContext("2d", { willReadFrequently: true });
  g.translate(120, 110);
  const bentuk = (titik, w) => {
    g.fillStyle = w;
    g.beginPath();
    titik.forEach(([a, b], i) => (i ? g.lineTo(a, b) : g.moveTo(a, b)));
    g.closePath();
    g.fill();
  };
  bentuk(
    [
      [-110, -60],
      [110, -60],
      [110, 80],
      [-110, 80],
    ],
    "#9a9a9a",
  );
  bentuk(
    [
      [-110, 80],
      [0, 0],
      [110, 80],
    ],
    "#cfcfcf",
  );
  bentuk(
    [
      [-110, -60],
      [0, buka ? -105 : 24],
      [110, -60],
    ],
    buka ? "#777777" : "#eeeeee",
  );
  if (hati) {
    g.fillStyle = "#ff1f35";
    g.beginPath();
    g.moveTo(0, 44);
    g.bezierCurveTo(-64, 6, -30, -34, 0, -7);
    g.bezierCurveTo(30, -34, 64, 6, 0, 44);
    g.fill();
  }
  const d = g.getImageData(0, 0, 240, 200).data,
    h = document.createElement("canvas");
  h.width = 480;
  h.height = 400;
  const y = h.getContext("2d");
  y.scale(2, 2);
  y.font = "bold 7px monospace";
  let n = 0;
  for (let j = 3; j < 200; j += 6)
    for (let i = 0; i < 240; i += 4.4) {
      const q = (j * 240 + Math.floor(i)) * 4;
      if (d[q + 3] > 128) {
        y.fillStyle = "rgb(" + d[q] + "," + d[q + 1] + "," + d[q + 2] + ")";
        y.fillText(CINTA[n++ % CINTA.length], i, j + 2);
      }
    }
  return h;
}
function buatDebu() {
  const o = document.createElement("canvas");
  o.width = 160;
  o.height = 120;
  const g = o.getContext("2d", { willReadFrequently: true });
  g.translate(80, 50);
  g.beginPath();
  g.moveTo(0, 44);
  g.bezierCurveTo(-64, 6, -30, -34, 0, -7);
  g.bezierCurveTo(30, -34, 64, 6, 0, 44);
  g.fill();
  const d = g.getImageData(0, 0, 160, 120).data,
    hasil = [];
  let n = 0;
  for (let j = 0; j < 120; j += 2)
    for (let i = 0; i < 160; i += 2)
      if (d[(j * 160 + i) * 4 + 3] > 128) {
        const r = Math.abs(Math.sin(++n * 12.9898) * 43758.5453) % 1;
        hasil.push({ i: i - 80, j: j - 50, r, q: (r * 7919) % 1 });
      }
  return hasil;
}
function botol(t) {
  const y = H / 2 - 120 + Math.sin(t * 1.6) * 7;
  if (!lepas) {
    x.drawImage(gambarSurat[0], W / 2 - 120, y, 240, 200);
    return;
  }
  x.drawImage(gambarSurat[1], W / 2 - 120, y, 240, 200);
  const u = t - lepas;
  debu.forEach((k) => {
    const m = Math.min(1, Math.max(0, (u - k.r * 0.5) / 1.5));
    if (m === 1) return;
    const arah = k.i < 0 ? -1 : 1;
    x.globalAlpha = 1 - m;
    x.fillStyle = k.r < 0.3 ? "#ff7a85" : "#ff1f35";
    x.fillRect(
      W / 2 + k.i + arah * m * m * (W * 0.25 + k.q * W * 0.35),
      y + 110 + k.j + Math.sin(m * 6 + k.q * 9) * 14 * m - m * 25 * k.r,
      2.4 * (1 - m * 0.5),
      2.4 * (1 - m * 0.5),
    );
  });
  x.globalAlpha = 1;
}
function buatKertas(bait) {
  const w = Math.floor(Math.min(W - 28, 360)),
    m = document.createElement("canvas"),
    g = m.getContext("2d", { willReadFrequently: true });
  g.font = "bold 17px Georgia,serif";
  const terpanjang = Math.max(...PESAN.flat().map((n) => g.measureText(n).width));
  const huruf =
    Math.max(14, Math.min(17, (17 * (w - 6)) / terpanjang)) + "px Georgia,serif";
  g.font = "bold " + huruf;
  const baris = [],
    lanjut = [],
    ukur = (a) => g.measureText(a.join(" ")).width;
  bait.forEach((b) => {
    const kata = b.split(" ");
    let hasil = [kata];
    for (
      let bagi = 2;
      bagi <= Math.floor(kata.length / 2) && Math.max(...hasil.map(ukur)) > w - 4;
      bagi++
    ) {
      let terbaik = Infinity;
      const coba = (mulai, sisa, daftar) => {
        if (sisa === 1) {
          const semua = [...daftar, kata.slice(mulai)],
            skor =
              semua.reduce((n, a) => n + ukur(a) ** 2, 0) +
              (Math.max(...semua.map(ukur)) > w - 4 ? 1e9 : 0);
          if (skor < terbaik) {
            terbaik = skor;
            hasil = semua;
          }
          return;
        }
        for (let i = mulai + 2; i <= kata.length - 2 * (sisa - 1); i++)
          coba(i, sisa - 1, [...daftar, kata.slice(mulai, i)]);
      };
      coba(0, bagi, []);
    }
    hasil.forEach((a, i) => {
      baris.push(a.join(" "));
      lanjut.push(i > 0);
    });
  });
  let turun = 17;
  const posisi = baris.map((n, i) => (turun += i ? (lanjut[i] ? 20 : 30) : 0));
  const lebar = Math.ceil(Math.max(...baris.map((n) => g.measureText(n).width))) + 4,
    akhir = bait === PESAN[PESAN.length - 1],
    batas = turun + 17,
    t = batas + (akhir ? 42 : 0);
  m.width = lebar * 3;
  m.height = t * 3;
  g.scale(3, 3);
  g.font = "bold " + huruf;
  g.fillStyle = "#fff";
  g.textAlign = "left";
  g.textBaseline = "middle";
  baris.forEach((n, i) => {
    let depan = "";
    n.split(/(\baku\b|ku\b|\bku(?=abadikan))/i).forEach((bagian, j) => {
      g.fillStyle = j % 2 ? "#ffe7a3" : "#fff";
      g.fillText(bagian, 2 + g.measureText(depan).width, posisi[i]);
      depan += bagian;
    });
  });
  if (akhir) {
    g.fillStyle = "#ffe7a3";
    g.fillText("–Indra M", 2, batas + 22);
  }
  const d = g.getImageData(0, 0, m.width, m.height).data,
    titik = [];
  let n = 0;
  for (let j = 0; j < t; j += 1.6)
    for (let i = 0; i < lebar; i += 1.6) {
      const p = (Math.floor((j + 0.8) * 3) * m.width + Math.floor((i + 0.8) * 3)) * 4;
      if (d[p + 3] > 90) {
        const r = Math.abs(Math.sin(++n * 12.9898) * 43758.5453) % 1;
        titik.push({ i, j, r, q: (r * 7919) % 1, kuning: d[p + 2] < 215 });
      }
    }
  const pola = document.createElement("canvas");
  pola.width = pola.height = 4;
  const q = pola.getContext("2d");
  q.fillStyle = "#000";
  q.beginPath();
  q.arc(2, 2, 1.85, 0, 7);
  q.fill();
  g.setTransform(1, 0, 0, 1, 0, 0);
  g.globalCompositeOperation = "destination-in";
  g.fillStyle = g.createPattern(pola, "repeat");
  g.fillRect(0, 0, m.width, m.height);
  return { w: lebar, t, titik, jadi: m };
}
function kertas(u) {
  const { w, t, titik, jadi } = lembar[hal],
    y = H / 2 - t / 2,
    kiri = (W - w) / 2,
    a = x.globalAlpha;
  const lama = hal ? 1.6 : 2.6,
    muncul = halus((u - lama + 0.5) / 0.5);
  if (!hal && u < 1.2) {
    x.save();
    x.beginPath();
    x.rect(0, H / 2 - 70 + (u / 1.2) * 140, W, H);
    x.clip();
    x.drawImage(gambarSurat[1], W / 2 - 120, H / 2 - 120, 240, 200);
    x.restore();
  }
  if (u < lama) {
    x.fillStyle = "#fff";
    x.globalAlpha = a * (1 - muncul);
    const asal = hal ? lembar[hal - 1] : null;
    titik.forEach((k, n) => {
      let ax, ay, tunda;
      if (asal) {
        const l = asal.titik[Math.floor((n / titik.length) * asal.titik.length)];
        ax = (W - asal.w) / 2 + l.i;
        ay = H / 2 - asal.t / 2 + l.j;
        tunda = k.r * 0.3;
      } else {
        ax = W / 2 - 110 + k.r * 220;
        ay = H / 2 - 70 + k.q * 140;
        tunda = k.q * 1.2 + k.r * 0.2;
        if (u < tunda) return;
      }
      x.fillStyle = k.kuning ? "#ffe7a3" : "#fff";
      const e = halus((u - tunda) / 1.2),
        g = Math.sin(Math.PI * e) * (asal ? 35 : 70);
      x.fillRect(
        ax + (kiri + k.i - ax) * e + Math.sin(k.r * 40 + u * 3) * g,
        ay + (y + k.j - ay) * e + Math.cos(k.q * 40 + u * 3) * g,
        1.5,
        1.5,
      );
    });
  }
  x.globalAlpha = a * muncul;
  x.drawImage(jadi, kiri, y, w, t);
  x.globalAlpha = a;
}
const halus = (v) => {
  const m = Math.min(1, Math.max(0, v));
  return m * m * (3 - 2 * m);
};
function cahaya(t, u) {
  if (u < 0.7) {
    x.globalAlpha = 1 - u / 0.7;
    kertas(99);
    x.globalAlpha = 1;
  }
  const kupu = Array.from({ length: 8 }, (_, n) => {
    const a = n * 2.4 + u * (n % 2 ? 0.9 : -0.8),
      r = W * (0.16 + (n % 4) * 0.08);
    return {
      x: W / 2 + Math.cos(a) * r,
      y: H / 2 + Math.sin(a * 1.3 + n) * H * 0.24,
      m: Math.sin(a) * 0.35,
      k: 0.6 + 0.4 * Math.abs(Math.cos(t * 7 + n)),
    };
  });
  x.fillStyle = "#fff";
  x.font = "bold 5px monospace";
  x.textAlign = "center";
  const L = lembar[lembar.length - 1];
  const R = Math.min(W * 0.42, H * 0.28);
  kunang.forEach((k, n) => {
    const l = L.titik[Math.floor((n / kunang.length) * L.titik.length)],
      sx = (W - L.w) / 2 + l.i,
      sy = H / 2 - L.t / 2 + l.j;
    const c = kupu[n % 8],
      m = Math.floor(n / 8),
      atas = m % 5 < 3,
      sisi = m % 2 ? 1 : -1,
      sudut = k.f * 29,
      rad = m % 3 ? 0.92 + ((k.f * 13.7) % 1) * 0.08 : Math.sqrt((k.f * 13.7) % 1);
    let ox =
        sisi * ((atas ? 15 : 11) + Math.cos(sudut) * rad * (atas ? 14 : 10)) * c.k * 1.8,
      oy = ((atas ? -10 : 11) + Math.sin(sudut) * rad * (atas ? 12 : 9)) * 1.8;
    if (m % 13 === 0) {
      ox = 0;
      oy = ((k.f * 3.1) % 1) * 44 - 22;
    }
    const bx = c.x + ox * Math.cos(c.m) - oy * Math.sin(c.m),
      by = c.y + ox * Math.sin(c.m) + oy * Math.cos(c.m);
    const e = halus((u - k.f * 0.06) / 1.6),
      h = halus((u - 5.5 - k.f * 0.2) / 1.8);
    let px = sx + (bx - sx) * e,
      py = sy + (by - sy) * e;
    const buka = halus((u - 7.2 - (k.inti ? 2.4 : k.z * 0.9)) / 2.6),
      s = k.sudut + t * k.v,
      r = k.r * (0.22 + 0.78 * buka);
    px += (W / 2 + Math.cos(s) * r - px) * h;
    py += (H / 2 + Math.sin(s) * r - py) * h;
    x.fillStyle =
      (k.cincin && u > 0.9) || (l.kuning && u < 0.9)
        ? "#ffe7a3"
        : k.inti && h > 0.5
          ? "#ffe7a3"
          : "#fff";
    x.globalAlpha = 0.8 + 0.2 * Math.sin(t * 3 + k.f * 5);
    if (e > 0.3) x.fillText(h < 0.5 ? TERIMA[n % TERIMA.length] : k.h, px, py + 2);
    if (k.lebur) x.globalAlpha *= 1 - halus((u - 8.5) / 1.5);
    x.fillRect(px - 0.8, py - 0.8, 1.6, 1.6);
  });
  x.globalAlpha = 1;
}
function gambar(ms) {
  const t = ms / 1000,
    u = t - mulai;
  langit(t);
  if (fase === 0) botol(t);
  x.textAlign = "center";
  x.fillStyle = "#dbe8ff";
  x.font = "17px Georgia";
  if (fase === 1) {
    kertas(u);
  }
  if (fase === 2) {
    cahaya(t, t - mulai);
  }
  requestAnimationFrame(gambar);
}
let audio;
function desir(mulai, lama, keras, dari, ke) {
  const n = Math.floor(audio.sampleRate * lama),
    buf = audio.createBuffer(1, n, audio.sampleRate),
    d = buf.getChannelData(0),
    t = audio.currentTime + mulai;
  for (let i = 0; i < n; i++) d[i] = Math.random() * 2 - 1;
  const src = audio.createBufferSource(),
    f = audio.createBiquadFilter(),
    g = audio.createGain();
  src.buffer = buf;
  f.type = "bandpass";
  f.Q.value = 1.2;
  f.frequency.setValueAtTime(dari, t);
  f.frequency.exponentialRampToValueAtTime(ke, t + lama);
  g.gain.setValueAtTime(0, t);
  g.gain.linearRampToValueAtTime(keras, t + lama * 0.3);
  g.gain.linearRampToValueAtTime(0, t + lama);
  src.connect(f).connect(g).connect(audio.destination);
  src.start(t);
}
function suara(jenis) {
  try {
    audio = audio || new (window.AudioContext || window.webkitAudioContext)();
    audio.resume();
    if (jenis === "hati") {
      desir(0, 1.4, 0.09, 5000, 1500);
    }
    if (jenis === "surat") {
      desir(0, 2.4, 0.14, 3000, 400);
    }
    if (jenis === "bait") {
      desir(0, 1.2, 0.07, 900, 3500);
    }
    if (jenis === "bunga") {
      desir(0, 1.8, 0.1, 600, 3000);
      for (let i = 0; i < 34; i++) desir(1.5 + i * 0.12, 0.09, 0.07, 700, 350);
      desir(7.2, 3.6, 0.08, 300, 1800);
    }
  } catch (e) {}
}
function lanjut() {
  const kini = performance.now() / 1000;
  if (fase === 0 && !lepas) {
    lepas = kini;
    suara("hati");
  } else if (fase === 0) {
    fase = 1;
    mulai = kini;
    suara("surat");
  } else if (fase === 1 && kini - mulai > (hal ? 1.6 : 2.6)) {
    if (hal < PESAN.length - 1) {
      hal++;
      suara("bait");
    } else {
      fase = 2;
      suara("bunga");
    }
    mulai = kini;
  }
}
c.addEventListener("click", lanjut);
c.addEventListener("keydown", (e) => {
  if (e.key === "Enter" || e.key === " ") lanjut();
});
window.addEventListener("resize", ukur);
ukur();
requestAnimationFrame(gambar);
