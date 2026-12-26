/* Học cùng Con – biến trang học thành app cài được trên điện thoại, máy tính bảng.
 * Nạp trong <head> của mọi trang. Đăng ký sw.js, báo khi mất mạng, và hiện cách cài ở nơi có <div id="caiapp">.
 */
(function () {
  const GOC = new URL('../', document.currentScript.src).href;
  const laApp = matchMedia('(display-mode: standalone)').matches || navigator.standalone === true;
  const ua = navigator.userAgent;
  const ios = /iPhone|iPad|iPod/.test(ua) || (/Macintosh/.test(ua) && navigator.maxTouchPoints > 1);
  const android = /Android/.test(ua);
  const trongUngDungKhac = /Zalo|FBAN|FBAV|Instagram/i.test(ua);

  if ('serviceWorker' in navigator && /^https?:/.test(location.protocol)) addEventListener('load', async () => {
    try {
      await navigator.serviceWorker.register(GOC + 'sw.js');
      if (!laApp) return; // chỉ tải sẵn mọi bài (khoảng 6 MB) khi đã cài app
      if (navigator.storage && navigator.storage.persist) navigator.storage.persist().catch(() => {});
      const r = await navigator.serviceWorker.ready;
      if (navigator.onLine) r.active.postMessage('tai-het');
    } catch (e) {}
  });

  /* ---- báo mất mạng ---- */
  let thanh;
  function mang() {
    if (navigator.onLine) { if (thanh) thanh.remove(); thanh = null; return; }
    if (thanh) return;
    thanh = document.createElement('div');
    thanh.setAttribute('role', 'status');
    thanh.style.cssText = 'background:#1b2250;color:#fff;font:600 15px/1.4 system-ui,sans-serif;padding:8px 16px;text-align:center';
    thanh.textContent = 'Đang không có mạng. Con vẫn học được các bài đã tải về máy.' + (window.HCC && HCC.session() ? ' Kết quả sẽ được gửi khi có mạng lại.' : '');
    document.body.prepend(thanh);
  }
  addEventListener('online', () => { mang(); if (window.HCC && HCC.session()) HCC.flushLogs(); });
  addEventListener('offline', mang);

  /* ---- mời cài app (chỉ trên trang có ô #caiapp) ---- */
  let moi = null;
  const CSS = '<style>#caiapp ol{margin:8px 0;padding-left:24px}#caiapp .nut{display:flex;gap:10px;flex-wrap:wrap;margin-top:10px}#caiapp button{font:inherit;font-weight:700;min-height:48px;padding:0 18px;border-radius:14px;border:2px solid currentColor;background:transparent;color:inherit;cursor:pointer}#caiapp button[data-cai]{background:#2350d8;border-color:#2350d8;color:#fff}</style>';
  addEventListener('beforeinstallprompt', e => { e.preventDefault(); moi = e; ve(); });
  addEventListener('appinstalled', () => { moi = null; const o = document.getElementById('caiapp'); if (o) o.hidden = true; });
  function ve() {
    const o = document.getElementById('caiapp');
    if (!o || laApp) return;
    let an = false; try { an = !!localStorage.getItem('hcc-an-cai'); } catch (e) {}
    if (an || !(moi || ios || android)) return;
    const ten = o.dataset.ten || 'Học cùng Con';
    const buoc = trongUngDungKhac ? ['Bấm nút ••• hoặc ⋮ ở góc màn hình.', `Chọn <b>Mở bằng trình duyệt</b> (${ios ? 'Safari' : 'Chrome'}), rồi làm theo hướng dẫn ở đó.`]
      : ios ? ['Mở trang này bằng <b>Safari</b>.', 'Bấm nút <b>Chia sẻ</b> (ô vuông có mũi tên lên). Nếu chưa thấy, bấm nút ••• trước.', 'Kéo xuống, chọn <b>Thêm vào MH chính</b>, rồi bấm <b>Thêm</b>.']
      : ['Mở trang này bằng <b>Chrome</b>.', 'Bấm nút <b>⋮</b> ở góc trên bên phải.', 'Chọn <b>Thêm vào màn hình chính</b> hoặc <b>Cài đặt ứng dụng</b>.'];
    const dn = window.HCC && HCC.API && o.dataset.dangnhap != null ? '<p class="note">Cài xong, phụ huynh đăng nhập một lần trong app để kết quả của con đi theo.</p>' : '';
    o.innerHTML = CSS + `<h2>Cài app ${ten} lên máy</h2><p>Có biểu tượng riêng trên màn hình và học được cả khi mất mạng. Miễn phí.</p>` +
      (moi ? '<div class="nut"><button data-cai>Cài app</button><button data-an>Để sau</button></div>'
        : `<ol>${buoc.map(b => `<li>${b}</li>`).join('')}</ol><div class="nut"><button data-an>Đã hiểu, ẩn đi</button></div>`) + dn;
    o.hidden = false;
  }
  document.addEventListener('click', async e => {
    if (e.target.closest('[data-an]')) { try { localStorage.setItem('hcc-an-cai', '1'); } catch (x) {} document.getElementById('caiapp').hidden = true; }
    if (e.target.closest('[data-cai]') && moi) { const m = moi; moi = null; m.prompt(); await m.userChoice; document.getElementById('caiapp').hidden = true; }
  });
  addEventListener('DOMContentLoaded', () => { mang(); ve(); });
})();
