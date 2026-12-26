/* Học cùng Con – phần dùng chung: đăng nhập phụ huynh, hồ sơ từng con, đồng bộ tiến độ, ghi kết quả.
 * Trang môn học dùng:
 *   const KEY = HCC.key('toan2-hk1');            // khoá localStorage riêng cho con đang chọn
 *   HCC.saved('toan', KEY, S);                     // gọi mỗi khi lưu tiến độ (tự đẩy lên máy chủ)
 *   HCC.sync('toan', KEY, s => {...});             // tải tiến độ mới hơn từ máy khác
 *   HCC.log({subject, mode, label, right, total, score, secs, topics});
 */
(function () {
  const API = (window.HCC_API || '').trim();
  const LS = {
    get(k, d) { try { const v = localStorage.getItem(k); return v == null ? d : JSON.parse(v); } catch (e) { return d; } },
    set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} },
    del(k) { try { localStorage.removeItem(k); } catch (e) {} }
  };
  const SUBJECT_KEYS = { toan: 'toan2-hk1', tv: 'tv2-hk1', an: 'an2-hk1', ta: 'ta2' };

  async function api(a, data, opt) {
    if (!API) throw new Error('Chưa cài máy chủ');
    const ses = LS.get('hcc-session', null);
    const body = JSON.stringify(Object.assign({ a, token: ses && ses.token }, data || {}));
    const r = await fetch(API, { method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body, redirect: 'follow', keepalive: !!(opt && opt.keepalive) && body.length < 60000 });
    const j = await r.json();
    if (!j.ok) {
      if (j.err === 'auth') { LS.del('hcc-session'); const e = new Error(j.msg); e.auth = true; throw e; }
      throw new Error(j.err || 'Có lỗi, vui lòng thử lại');
    }
    return j;
  }

  const session = () => LS.get('hcc-session', null);
  const child = () => {
    const s = session();
    if (!s || !s.children) return null;
    const id = LS.get('hcc-child', null);
    return s.children.find(c => c.id === id) || null;
  };
  const key = base => { const c = child(); return c ? base + ':' + c.id : base; };

  /* ---- đồng bộ tiến độ ---- */
  const timers = {};
  function saved(subject, k, state) {
    const c = child();
    LS.set('hcc-upd:' + k, Date.now());
    if (!c || !API) return;
    clearTimeout(timers[k]);
    const send = keepalive => api('saveState', { childId: c.id, subject, json: JSON.stringify(state) }, { keepalive })
      .then(r => LS.set('hcc-upd:' + k, r.updated)).catch(() => LS.set('hcc-dirty:' + k, { subject, childId: c.id }));
    timers[k] = setTimeout(() => { delete timers[k]; send(false); }, 2500);
    pending[k] = () => { clearTimeout(timers[k]); delete timers[k]; send(true); };
  }
  const pending = {};
  addEventListener('pagehide', () => { Object.keys(timers).forEach(k => pending[k] && pending[k]()); });

  /** Tải tiến độ của con đang chọn; nếu máy chủ có bản mới hơn bản trên máy thì ghi đè và gọi onNewer(state). */
  async function sync(subject, k, onNewer) {
    const c = child();
    if (!c || !API) return;
    // đẩy bản chưa gửi được lần trước
    const dirty = LS.get('hcc-dirty:' + k, null);
    if (dirty && dirty.childId === c.id) {
      try { const r = await api('saveState', { childId: c.id, subject, json: localStorage.getItem(k) || '{}' }); LS.del('hcc-dirty:' + k); LS.set('hcc-upd:' + k, r.updated); } catch (e) {}
      return;
    }
    try {
      const r = await api('getStates', { childId: c.id });
      const s = r.states[subject];
      if (s && +s.updated > (LS.get('hcc-upd:' + k, 0) || 0)) {
        localStorage.setItem(k, s.json);
        LS.set('hcc-upd:' + k, +s.updated);
        onNewer && onNewer(JSON.parse(s.json));
      }
    } catch (e) {}
    flushLogs();
  }

  /** Tải tiến độ mọi môn của một con về máy (dùng ở trang chủ khi chọn con). */
  async function pullAll(childId) {
    const r = await api('getStates', { childId });
    Object.keys(r.states).forEach(sub => {
      const base = SUBJECT_KEYS[sub] || sub;
      const k = base + ':' + childId;
      if (LS.get('hcc-dirty:' + k, null)) return;
      if (+r.states[sub].updated > (LS.get('hcc-upd:' + k, 0) || 0)) {
        try { localStorage.setItem(k, r.states[sub].json); } catch (e) {}
        LS.set('hcc-upd:' + k, +r.states[sub].updated);
      }
    });
  }

  /* ---- ghi kết quả từng lượt luyện (để báo cáo cho phụ huynh) ---- */
  function log(entry) {
    const c = child();
    if (!c || !API) return;
    const q = LS.get('hcc-logq', []);
    q.push(Object.assign({ childId: c.id }, entry));
    LS.set('hcc-logq', q.slice(-50));
    flushLogs();
  }
  let flushing = false;
  async function flushLogs() {
    if (flushing || !API || !session()) return;
    flushing = true;
    try {
      let q = LS.get('hcc-logq', []);
      while (q.length) {
        await api('log', q[0]);
        q = LS.get('hcc-logq', []); q.shift(); LS.set('hcc-logq', q);
      }
    } catch (e) {} finally { flushing = false; }
  }

  /** Xoá dữ liệu trên máy này: của một con (có childId), hoặc của cả tài khoản (không truyền gì). */
  function wipe(childId) {
    const ids = childId ? [childId] : ((session() || {}).children || []).map(c => c.id);
    Object.keys(localStorage).filter(k => ids.some(id => k.endsWith(':' + id))).forEach(LS.del);
    LS.set('hcc-logq', LS.get('hcc-logq', []).filter(l => !ids.includes(l.childId)));
    if (!childId) ['hcc-session', 'hcc-child', 'hcc-logq'].forEach(LS.del);
  }

  /* ---- thanh nhỏ ở đầu trang môn học: đang học là ai ---- */
  function badge() {
    const c = child();
    if (!c) return '';
    return '<span class="chip hcc-who">' + esc(c.name) + '</span>';
  }
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

  window.HCC = { API, api, LS, session, child, key, saved, sync, pullAll, log, flushLogs, wipe, badge, esc, SUBJECT_KEYS };
  if (API && session()) setTimeout(flushLogs, 1500);
})();
