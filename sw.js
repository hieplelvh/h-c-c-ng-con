/* Học cùng Con – phần chạy nền của app: giữ bài học trên máy để mở được khi mất mạng.
 * - Trang và mã (html, js, json): luôn lấy bản mới trên mạng trước, mạng chậm quá 4 giây hoặc mất mạng thì dùng bản trên máy.
 * - Hình, nhạc, phông chữ: dùng ngay bản trên máy, đồng thời tải bản mới cho lần sau.
 * - Khi mở dạng app đã cài, common/app.js gửi 'tai-het' để tải sẵn mọi tệp trong tep.json.
 * Đăng nhập, lưu kết quả và video YouTube không đi qua đây, vẫn cần mạng.
 */
const KHO = 'hcc-v1'; // tên miền github.io dùng chung với trang khác: chỉ đụng vào kho có tiền tố hcc-
const GOC = new URL('./', self.location).href;
const PHONG = [
  'https://fonts.googleapis.com/css2?family=Baloo+2:wght@500;600;700;800&display=swap',
  'https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@700&family=Inter:wght@400;600&display=swap'
];
const laPhong = u => u.hostname === 'fonts.googleapis.com' || u.hostname === 'fonts.gstatic.com';
const khoa = url => { const u = new URL(url); u.hash = ''; if (!laPhong(u)) u.search = ''; if (u.href.startsWith(GOC)) u.pathname = u.pathname.replace(/index\.html$/, ''); return u.href; };
const tim = async url => (await caches.open(KHO)).match(khoa(url), { ignoreVary: true });
const cat = async (url, res) => { if (res.status === 200) await (await caches.open(KHO)).put(khoa(url), res); };

self.addEventListener('install', e => {
  self.skipWaiting();
  e.waitUntil((async () => {
    await Promise.all(['', 'common/config.js', 'common/hcc.js', 'common/app.js'].map(async p => {
      try { await cat(GOC + p, await fetch(GOC + p, { cache: 'no-cache' })); } catch (err) {}
    }));
  })());
});
self.addEventListener('activate', e => e.waitUntil((async () => {
  for (const k of await caches.keys()) if (k.startsWith('hcc-') && k !== KHO) await caches.delete(k);
  await self.clients.claim();
})()));

self.addEventListener('fetch', e => {
  const r = e.request, u = new URL(r.url);
  if (r.method !== 'GET' || !(u.href.startsWith(GOC) || laPhong(u))) return;
  const trang = r.mode === 'navigate' || /(\/|\.html|\.js|\.json|\.webmanifest)$/.test(u.pathname);
  e.respondWith(!laPhong(u) && trang ? mangTruoc(e) : mayTruoc(e));
});

async function mangTruoc(e) {
  const mang = fetch(e.request).then(res => { const ban = res.clone(); e.waitUntil(cat(e.request.url, ban)); return res; });
  mang.catch(() => {});
  const cho = new Promise(ok => setTimeout(ok, 4000));
  try {
    const res = await Promise.race([mang, cho]);
    if (res) return res;
  } catch (err) {}
  const cu = await tim(e.request.url);
  if (cu) return cu;
  try { return await mang; } catch (err) {
    if (e.request.mode !== 'navigate') return Response.error();
    return new Response('<!doctype html><html lang="vi"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Chưa có mạng</title><body style="font:20px/1.5 system-ui;padding:32px;max-width:520px;margin:auto"><h1>Chưa có mạng</h1><p>Trang này chưa được tải về máy. Bật mạng rồi mở lại nhé.</p><p><a href="' + GOC + '">Về trang chủ</a></p>', { status: 503, headers: { 'Content-Type': 'text/html;charset=utf-8' } });
  }
}

async function mayTruoc(e) {
  const r = e.request, cu = await tim(r.url);
  const range = r.headers.get('range');
  if (cu) {
    e.waitUntil(tai(r.url).catch(() => {}));
    return range ? catDoan(cu, range) : cu;
  }
  if (range) { e.waitUntil(tai(r.url).catch(() => {})); return fetch(r); }
  const res = await fetch(r);
  e.waitUntil(cat(r.url, res.clone()));
  return res;
}
const tai = async url => cat(url, await fetch(url, { mode: 'cors', credentials: 'omit' }));

/* Safari chỉ phát nhạc khi được trả đúng từng đoạn (206). */
async function catDoan(res, range) {
  const b = await res.arrayBuffer(), m = /bytes=(\d*)-(\d*)/.exec(range), n = b.byteLength;
  if (!m || (!m[1] && !m[2])) return new Response(b, { headers: res.headers });
  const dau = m[1] ? +m[1] : Math.max(0, n - +m[2]), cuoi = m[1] && m[2] ? Math.min(+m[2], n - 1) : n - 1;
  if (dau > cuoi) return new Response(null, { status: 416, headers: { 'Content-Range': 'bytes */' + n } });
  return new Response(b.slice(dau, cuoi + 1), { status: 206, headers: {
    'Content-Type': res.headers.get('Content-Type') || 'audio/mpeg', 'Accept-Ranges': 'bytes',
    'Content-Range': `bytes ${dau}-${cuoi}/${n}`, 'Content-Length': String(cuoi - dau + 1) } });
}

/* Tải sẵn mọi bài: chỉ tải tệp mới hoặc đã đổi so với lần trước. */
let dangTai = null;
self.addEventListener('message', e => {
  if (e.data !== 'tai-het') return;
  dangTai = dangTai || taiHet().finally(() => { dangTai = null; });
  e.waitUntil(dangTai.then(kq => e.source && e.source.postMessage({ hcc: 'tai-xong', ...kq }), () => {}));
});
async function taiHet() {
  const res = await fetch(GOC + 'tep.json', { cache: 'no-cache' });
  if (!res.ok) throw new Error('tep.json');
  const moi = await res.json(), kho = await caches.open(KHO), so = GOC + '__da-tai';
  const cu = await kho.match(so).then(r => r ? r.json() : {});
  const viec = [];
  for (const p in moi) if (cu[p] !== moi[p] || !(await tim(GOC + p))) viec.push(p);
  let loi = 0;
  const lam = async () => { for (let p; (p = viec.shift()) !== undefined;) {
    try { const r = await fetch(GOC + p, { cache: 'no-cache' }); if (!r.ok) throw 0; await cat(GOC + p, r); cu[p] = moi[p]; } catch (err) { loi++; }
  } };
  await Promise.all([lam(), lam(), lam(), lam()]);
  await kho.put(so, new Response(JSON.stringify(cu)));
  for (const css of PHONG) try {
    if (await tim(css)) continue;
    const r = await fetch(css), t = await r.clone().text();
    const can = t.split('@font-face').filter(x => /U\+0000-00FF|U\+1EA0/i.test(x)).map(x => (/url\(([^)]+)\)/.exec(x) || [])[1]).filter(Boolean);
    await Promise.all([...new Set(can)].map(tai));
    await cat(css, r);
  } catch (err) {}
  return { loi };
}
