// NetLab TJKT di Cloudflare Workers.
// Berkas aplikasi disimpan di KV (binding: BERKAS) dan disamakan otomatis dengan
// cabang main repo GitHub, lewat jadwal (cron) dan saat aplikasi dibuka.
const REPO = 'tjktskamuda/netlab-tjkt';
const PERIKSA = 5 * 60 * 1000;
const TIPE = {
  html: 'text/html; charset=utf-8', js: 'text/javascript; charset=utf-8', png: 'image/png',
  webmanifest: 'application/manifest+json; charset=utf-8', jpg: 'image/jpeg',
};
let terakhir = 0;

async function shaTerbaru() {
  const r = await fetch(`https://github.com/${REPO}.git/info/refs?service=git-upload-pack`, { headers: { 'User-Agent': 'git/2.45' } });
  if (!r.ok) throw new Error('refs ' + r.status);
  const m = (await r.text()).match(/([0-9a-f]{40}) refs\/heads\/main\n/);
  if (!m) throw new Error('cabang main tidak ditemukan');
  return m[1];
}

async function ambil(sha, nama) {
  const r = await fetch(`https://raw.githubusercontent.com/${REPO}/${sha}/${nama}`);
  if (!r.ok) throw new Error(nama + ' ' + r.status);
  return r.arrayBuffer();
}

async function sinkron(env, paksa) {
  const kini = await env.BERKAS.get('kini', 'json');
  const sha = await shaTerbaru();
  if (kini && kini.sha === sha && !paksa) return kini;

  const isi = {}, teks = b => new TextDecoder().decode(b);
  for (const f of ['index.html', 'sw.js', 'manifest.webmanifest']) isi[f] = await ambil(sha, f);
  const m = JSON.parse(teks(isi['manifest.webmanifest']));
  const lain = new Set([...(m.icons || []), ...(m.screenshots || [])].map(x => x.src.replace(/^\.\//, '')));
  for (const x of teks(isi['sw.js']).matchAll(/'\.\/([\w./-]+\.\w+)'/g)) lain.add(x[1]);
  for (const f of lain) if (!isi[f]) isi[f] = await ambil(sha, f);

  // Simpan semua berkas dulu; penunjuk "kini" diganti paling akhir supaya versinya tidak tercampur.
  await Promise.all(Object.entries(isi).map(([f, b]) => env.BERKAS.put(`${sha}/${f}`, b)));
  const baru = { sha, lama: !kini ? null : kini.sha === sha ? kini.lama : kini.sha, berkas: Object.keys(isi), waktu: new Date().toISOString() };
  await env.BERKAS.put('kini', JSON.stringify(baru));

  // Sisakan versi sekarang dan satu versi sebelumnya.
  const { keys } = await env.BERKAS.list();
  await Promise.all(keys.map(k => k.name)
    .filter(n => n !== 'kini' && !n.startsWith(sha + '/') && !(baru.lama && n.startsWith(baru.lama + '/')))
    .map(n => env.BERKAS.delete(n)));
  return baru;
}

export default {
  async fetch(req, env, ctx) {
    if (req.method !== 'GET' && req.method !== 'HEAD') return new Response('Metode tidak didukung', { status: 405, headers: { Allow: 'GET, HEAD' } });
    // Selalu lewat https: tanpa itu mode offline mati dan proyek tersimpan di tempat terpisah.
    const url = new URL(req.url);
    if (url.protocol === 'http:' && url.hostname.endsWith('.workers.dev')) { url.protocol = 'https:'; return new Response(null, { status: 301, headers: { Location: url.href } }); }
    let kini = await env.BERKAS.get('kini', 'json');
    if (!kini) {
      try { kini = await sinkron(env); terakhir = Date.now(); }
      catch (e) { console.error(e); return new Response('NetLab sedang disiapkan. Muat ulang sebentar lagi.', { status: 503, headers: { 'Content-Type': 'text/plain; charset=utf-8', 'Retry-After': '30' } }); }
    } else if (Date.now() - terakhir > PERIKSA) {
      terakhir = Date.now();
      ctx.waitUntil(sinkron(env).catch(e => console.error(e)));
    }

    const nama = url.pathname.slice(1) || 'index.html';
    if (!kini.berkas.includes(nama)) return new Response('Tidak ditemukan', { status: 404, headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
    // ETag lemah + Last-Modified: berkas yang belum berubah cukup dijawab 304, tidak diunduh ulang.
    const etag = `W/"${kini.sha}"`, ubah = new Date(kini.waktu).toUTCString();
    const h = { 'Content-Type': TIPE[nama.split('.').pop()] || 'application/octet-stream', 'Cache-Control': 'public, max-age=0, must-revalidate', ETag: etag, 'Last-Modified': ubah, 'X-Content-Type-Options': 'nosniff', 'Referrer-Policy': 'no-referrer', 'Strict-Transport-Security': 'max-age=31536000' };
    const inm = req.headers.get('If-None-Match'), ims = req.headers.get('If-Modified-Since');
    const sama = inm ? inm.split(/,\s*/).some(x => x.replace(/^W\//, '') === `"${kini.sha}"`) : ims && Date.parse(ims) >= Date.parse(ubah);
    if (sama) return new Response(null, { status: 304, headers: h });
    if (req.method === 'HEAD') return new Response(null, { headers: h });
    let isi = await env.BERKAS.get(`${kini.sha}/${nama}`, { type: 'stream', cacheTtl: 86400 });
    if (!isi) {
      // Salinan tidak lengkap: ambil ulang dari GitHub, sementara itu pakai versi sebelumnya.
      ctx.waitUntil(sinkron(env, true).catch(e => console.error(e)));
      if (kini.lama) isi = await env.BERKAS.get(`${kini.lama}/${nama}`, { type: 'stream', cacheTtl: 86400 });
      delete h.ETag; delete h['Last-Modified']; h['Cache-Control'] = 'no-store';
    }
    if (!isi) return new Response('Berkas belum siap. Muat ulang sebentar lagi.', { status: 503, headers: { 'Content-Type': 'text/plain; charset=utf-8', 'Retry-After': '10' } });
    return new Response(isi, { headers: h });
  },

  async scheduled(ev, env, ctx) { ctx.waitUntil(sinkron(env)); },
};
