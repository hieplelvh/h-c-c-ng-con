/**
 * Học cùng Con – máy chủ nhỏ chạy trên Google Apps Script.
 * Lưu tài khoản phụ huynh, hồ sơ từng con, tiến độ và kết quả luyện tập vào một Google Sheet,
 * gửi mã đăng nhập và báo cáo kết quả qua Gmail của người cài đặt.
 *
 * Cài đặt: xem server/HUONG-DAN.md
 */

const APP_URL = 'https://hieplelvh.github.io/hoc-cung-con/'; // link trang game, dùng trong mail
const TZ = 'Asia/Ho_Chi_Minh';
const REPORT_HOUR = 20; // giờ gửi báo cáo hằng ngày (giờ Việt Nam)

const SHEETS = {
  Users: ['email', 'createdAt', 'report', 'lastLogin'],
  Codes: ['email', 'code', 'expires', 'tries'],
  Sessions: ['token', 'email', 'expires'],
  Children: ['id', 'email', 'name', 'cls', 'createdAt'],
  States: ['childId', 'subject', 'json', 'updated'],
  Logs: ['ts', 'email', 'childId', 'subject', 'mode', 'label', 'right', 'total', 'score', 'secs', 'topics'],
  Allow: ['email', 'note']
};

const TOPICS = {
  tv: {
    doc: 'Đọc hiểu', sgk: 'Bài đọc SGK', tu: 'Từ chỉ sự vật, hoạt động, đặc điểm', cau: 'Kiểu câu', von: 'Vốn từ',
    dau: 'Dấu câu', phay: 'Dấu phẩy', ct: 'Chính tả', dien: 'Điền từ vào đoạn văn', nv: 'Nghe – viết', on: 'Ôn câu sai',
    hoa: 'Viết hoa và sửa lỗi sai', mix: 'Thử thách nhiều dạng'
  },
  an: {
    loi1: 'Lời ca: Học sinh lớp Hai chăm ngoan', loi2: 'Lời ca: Chú chim nhỏ dễ thương', hieu: 'Hiểu bài hát',
    tt: 'Tiết tấu bài đọc nhạc số 2', nghe: 'Nghe nhạc đoán bài', cao: 'Cao độ Đô – La', tay: 'Ký hiệu bàn tay',
    thi: 'Kiểm tra thử', xep: 'Xếp câu hát', go: 'Gõ đệm'
  },
  ta: { e_nghe: 'Nghe hiểu', e_tu: 'Từ vựng', e_am: 'Phát âm: phân biệt âm', e_cau: 'Xếp câu', e_doc: 'Đọc truyện' },
  toan: {
    so: 'Số và tia số', bang: 'Bảng cộng, trừ qua 10', tinh: 'Cộng trừ có nhớ trong phạm vi 100',
    tp: 'Tên gọi trong phép tính', lv: 'Toán có lời văn', dl: 'Ki-lô-gam và lít',
    hinh: 'Hình phẳng', gio: 'Đồng hồ và lịch', khac: 'Câu khác trong đề'
  }
};
const TIPS = {
  so: 'Cho con đếm thêm/bớt 1, 10 trên tia số; hỏi số liền trước, liền sau của số bất kỳ.',
  bang: 'Mỗi ngày đọc to bảng cộng, trừ qua 10 khoảng 5 phút; chơi Bắn bóng bay hoặc Đua xe.',
  tinh: 'Nhắc con đặt tính thẳng cột, tính từ hàng đơn vị, nhớ 1 sang hàng chục.',
  tp: 'Ôn lại: số hạng + số hạng = tổng; số bị trừ – số trừ = hiệu.',
  lv: 'Đọc đề cùng con, gạch chân "thêm, bớt, nhiều hơn, ít hơn" để chọn phép tính.',
  dl: 'Cho con cân, đong đồ thật trong nhà; nhớ viết đơn vị kg, l sau kết quả.',
  hinh: 'Vẽ cùng con đường gấp khúc, đếm số đoạn thẳng; tìm ba điểm thẳng hàng.',
  gio: 'Hỏi giờ trên đồng hồ kim trong nhà; nhắc 15 giờ là 3 giờ chiều. Chơi Vặn kim đồng hồ.',
  doc: 'Đọc cùng con một đoạn ngắn mỗi ngày, hỏi lại ai, làm gì, ở đâu, vì sao.',
  tu: 'Chỉ đồ vật trong nhà, cho con nói từ chỉ sự vật, hoạt động, đặc điểm của nó.',
  cau: 'Ôn 3 kiểu câu: Ai là gì? (giới thiệu), Ai làm gì? (hoạt động), Ai thế nào? (đặc điểm).',
  dau: 'Nhắc con: câu kể dùng dấu chấm, câu hỏi dùng dấu chấm hỏi, câu bộc lộ cảm xúc dùng dấu chấm than.',
  phay: 'Dấu phẩy ngăn cách các từ cùng loại đứng liền nhau, ví dụ: bút, thước, vở.',
  hoa: 'Nhắc con viết hoa chữ đầu câu và tên riêng; đọc lại câu để tìm lỗi sai.',
  ct: 'Cho con viết lại những từ hay sai chính tả, mỗi từ 3 lần.',
  nv: 'Đọc chậm cho con nghe – viết khoảng 40 chữ trong 15–20 phút.',
  khac: 'Cho con làm lại các câu sai trong mục "Ôn lại câu sai".'
};
const SUBJECT_NAME = { toan: 'Toán', tv: 'Tiếng Việt', an: 'Âm nhạc', ta: 'Tiếng Anh' };

/* ===================== HTTP ===================== */

function doGet() {
  return out({ ok: true, app: 'hoc-cung-con' });
}

function doPost(e) {
  let req;
  try { req = JSON.parse(e.postData.contents); } catch (err) { return out({ ok: false, err: 'Yêu cầu không hợp lệ' }); }
  const lock = LockService.getScriptLock();
  lock.waitLock(20000);
  try {
    const fn = ACTIONS[req.a];
    if (!fn) return out({ ok: false, err: 'Không rõ thao tác' });
    let user = null;
    if (fn.auth !== false) {
      user = auth(req.token);
      if (!user) return out({ ok: false, err: 'auth', msg: 'Phiên đăng nhập đã hết hạn, mời đăng nhập lại' });
    }
    return out(Object.assign({ ok: true }, fn(req, user) || {}));
  } catch (err) {
    return out({ ok: false, err: String(err.message || err) });
  } finally {
    lock.releaseLock();
  }
}

function out(o) {
  return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON);
}

const ACTIONS = {
  requestCode: Object.assign(function (r) {
    const email = cleanEmail(r.email);
    if (!email) throw new Error('Email chưa đúng');
    if (!allowed(email)) throw new Error('Email này chưa được mời. Phụ huynh nhờ người quản lý thêm email vào danh sách nhé.');
    const t = tab('Codes');
    const row = findRow(t, 0, email);
    const now = Date.now();
    if (row && row.v[2] - 9 * 60e3 > now) throw new Error('Mã vừa được gửi, vui lòng đợi 1 phút rồi thử lại');
    const code = String(Math.floor(100000 + Math.random() * 900000));
    const vals = [email, code, now + 10 * 60e3, 0];
    if (row) t.getRange(row.i, 1, 1, 4).setValues([vals]); else t.appendRow(vals);
    MailApp.sendEmail({
      to: email,
      subject: 'Mã đăng nhập Học cùng Con: ' + code,
      htmlBody: wrap('<p>Mã đăng nhập của phụ huynh là:</p><p style="font-size:34px;font-weight:800;letter-spacing:6px;margin:8px 0">' + code +
        '</p><p>Mã dùng được trong 10 phút. Nếu phụ huynh không yêu cầu mã này, hãy bỏ qua email.</p>'),
      name: 'Học cùng Con'
    });
    return {};
  }, { auth: false }),

  verifyCode: Object.assign(function (r) {
    const email = cleanEmail(r.email);
    const t = tab('Codes');
    const row = findRow(t, 0, email);
    if (!row) throw new Error('Mã không đúng, mời lấy mã mới');
    const [, code, exp, tries] = row.v;
    if (Date.now() > exp || tries >= 5) { t.deleteRow(row.i); throw new Error('Mã đã hết hạn, mời lấy mã mới'); }
    if (String(r.code).trim() !== String(code)) { t.getRange(row.i, 4).setValue(tries + 1); throw new Error('Mã không đúng, phụ huynh kiểm tra lại'); }
    t.deleteRow(row.i);
    const u = tab('Users');
    const ur = findRow(u, 0, email);
    if (ur) u.getRange(ur.i, 4).setValue(new Date()); else u.appendRow([email, new Date(), 'daily', new Date()]);
    const token = Utilities.getUuid() + Utilities.getUuid().slice(0, 8);
    tab('Sessions').appendRow([token, email, Date.now() + 180 * 864e5]);
    return Object.assign({ token: token }, me(email));
  }, { auth: false }),

  me: function (r, email) { return me(email); },

  logout: function (r) {
    const t = tab('Sessions');
    const row = findRow(t, 0, r.token);
    if (row) t.deleteRow(row.i);
    return {};
  },

  saveChild: function (r, email) {
    const name = String(r.name || '').trim().slice(0, 40);
    const cls = String(r.cls || '').trim().slice(0, 12);
    if (!name) throw new Error('Phụ huynh nhập tên của con nhé');
    const t = tab('Children');
    if (r.id) {
      const row = findRow(t, 0, r.id);
      if (!row || row.v[1] !== email) throw new Error('Không tìm thấy hồ sơ');
      t.getRange(row.i, 3, 1, 2).setValues([[name, cls]]);
    } else {
      const mine = rows(t).filter(v => v[1] === email);
      if (mine.length >= 6) throw new Error('Mỗi tài khoản tạo tối đa 6 hồ sơ');
      t.appendRow(['c' + Utilities.getUuid().slice(0, 8), email, name, cls, new Date()]);
    }
    return me(email);
  },

  deleteChild: function (r, email) {
    const t = tab('Children');
    const row = findRow(t, 0, r.id);
    if (!row || row.v[1] !== email) throw new Error('Không tìm thấy hồ sơ');
    t.deleteRow(row.i);
    deleteWhere('States', v => v[0] === r.id);
    deleteWhere('Logs', v => v[2] === r.id);
    return me(email);
  },

  /** Xoá tài khoản và mọi dữ liệu đi kèm. Trang Allow (danh sách được mời) do người quản lý giữ. */
  deleteAccount: function (r, email) {
    const ids = rows(tab('Children')).filter(v => v[1] === email).map(v => v[0]);
    deleteWhere('Logs', v => v[1] === email || ids.indexOf(v[2]) >= 0);
    deleteWhere('States', v => ids.indexOf(v[0]) >= 0);
    deleteWhere('Children', v => v[1] === email);
    deleteWhere('Codes', v => v[0] === email);
    deleteWhere('Users', v => v[0] === email);
    deleteWhere('Sessions', v => v[1] === email);
    return {};
  },

  setReport: function (r, email) {
    const v = ['daily', 'weekly', 'off'].indexOf(r.report) >= 0 ? r.report : 'daily';
    const u = tab('Users');
    const row = findRow(u, 0, email);
    if (row) u.getRange(row.i, 3).setValue(v);
    return me(email);
  },

  getStates: function (r, email) {
    ownChild(email, r.childId);
    const res = {};
    rows(tab('States')).forEach(v => { if (v[0] === r.childId) res[v[1]] = { json: v[2], updated: v[3] }; });
    return { states: res };
  },

  saveState: function (r, email) {
    ownChild(email, r.childId);
    const subject = String(r.subject).slice(0, 20);
    const json = String(r.json || '');
    if (json.length > 45000) throw new Error('Dữ liệu quá lớn');
    const t = tab('States');
    const all = t.getDataRange().getValues();
    const now = Date.now();
    for (let i = 1; i < all.length; i++) {
      if (all[i][0] === r.childId && all[i][1] === subject) { t.getRange(i + 1, 3, 1, 2).setValues([[json, now]]); return { updated: now }; }
    }
    t.appendRow([r.childId, subject, json, now]);
    return { updated: now };
  },

  log: function (r, email) {
    ownChild(email, r.childId);
    const n = x => (isFinite(+x) ? +x : 0);
    tab('Logs').appendRow([new Date(), email, r.childId, String(r.subject).slice(0, 20), String(r.mode).slice(0, 20),
      String(r.label || '').slice(0, 60), n(r.right), n(r.total), r.score == null ? '' : n(r.score), n(r.secs),
      JSON.stringify(r.topics || {}).slice(0, 2000)]);
    return {};
  },

  report: function (r, email) {
    const kids = myChildren(email).filter(c => !r.childId || c.id === r.childId);
    const days = r.days === 7 ? 7 : 1;
    const sent = sendReport(email, kids, days, true);
    return { sent: sent };
  },

  stats: function (r, email) {
    ownChild(email, r.childId);
    const since = Date.now() - (r.days || 7) * 864e5;
    return { stats: summarize(logsFor(r.childId, since)) };
  }
};

/* ===================== dữ liệu ===================== */

function ss() {
  const p = PropertiesService.getScriptProperties();
  let id = p.getProperty('SHEET_ID');
  if (id) return SpreadsheetApp.openById(id);
  const s = SpreadsheetApp.create('Học cùng Con – dữ liệu');
  p.setProperty('SHEET_ID', s.getId());
  return s;
}

function tab(name) {
  const s = ss();
  let t = s.getSheetByName(name);
  if (!t) {
    t = s.insertSheet(name);
    t.appendRow(SHEETS[name]);
    t.setFrozenRows(1);
    const d = s.getSheetByName('Sheet1') || s.getSheetByName('Trang tính1');
    if (d && s.getSheets().length > 1 && d.getLastRow() === 0) s.deleteSheet(d);
  }
  return t;
}

function rows(t) {
  const v = t.getDataRange().getValues();
  v.shift();
  return v;
}

/** Xoá các dòng thoả điều kiện, gộp dòng liền nhau thành một lần xoá cho nhanh. */
function deleteWhere(name, test) {
  const t = tab(name);
  const v = t.getDataRange().getValues();
  for (let i = v.length - 1; i >= 1; i--) {
    if (!test(v[i])) continue;
    const end = i;
    while (i > 1 && test(v[i - 1])) i--;
    t.deleteRows(i + 1, end - i + 1);
  }
}

function findRow(t, col, val) {
  const v = t.getDataRange().getValues();
  for (let i = 1; i < v.length; i++) if (v[i][col] === val) return { i: i + 1, v: v[i] };
  return null;
}

function cleanEmail(e) {
  e = String(e || '').trim().toLowerCase();
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(e) ? e : '';
}

function allowed(email) {
  const list = rows(tab('Allow')).map(v => String(v[0]).trim().toLowerCase()).filter(Boolean);
  return !list.length || list.indexOf(email) >= 0;
}

function auth(token) {
  if (!token) return null;
  const row = findRow(tab('Sessions'), 0, token);
  if (!row || row.v[2] < Date.now()) return null;
  return row.v[1];
}

function myChildren(email) {
  return rows(tab('Children')).filter(v => v[1] === email).map(v => ({ id: v[0], name: v[2], cls: v[3] }));
}

function ownChild(email, id) {
  if (!myChildren(email).some(c => c.id === id)) throw new Error('Không tìm thấy hồ sơ của con');
}

function me(email) {
  const ur = findRow(tab('Users'), 0, email);
  return { email: email, report: ur ? ur.v[2] : 'daily', children: myChildren(email) };
}

function logsFor(childId, since) {
  return rows(tab('Logs')).filter(v => v[2] === childId && new Date(v[0]).getTime() >= since).map(v => ({
    ts: new Date(v[0]), subject: v[3], mode: v[4], label: v[5], right: +v[6], total: +v[7],
    score: v[8] === '' ? null : +v[8], secs: +v[9], topics: safeJson(v[10])
  }));
}

function safeJson(s) { try { return JSON.parse(s) || {}; } catch (e) { return {}; } }

function summarize(L) {
  const s = { sessions: L.length, right: 0, total: 0, secs: 0, topics: {}, exams: [], games: [] };
  L.forEach(l => {
    s.secs += l.secs;
    if (Array.isArray(l.topics)) { const o = {}; l.topics.forEach(k => { o[k] = [l.right, l.total]; }); l.topics = o; }
    if (l.mode === 'game' && !l.total) { s.games.push(l); return; }
    s.right += l.right; s.total += l.total;
    if (l.mode === 'exam') s.exams.push({ label: l.label, score: l.score, ts: l.ts });
    Object.keys(l.topics).forEach(k => {
      const key = l.subject + ':' + k;
      const t = s.topics[key] = s.topics[key] || { c: 0, n: 0 };
      t.c += +l.topics[k][0] || 0; t.n += +l.topics[k][1] || 0;
    });
  });
  return s;
}

/* ===================== báo cáo qua mail ===================== */

function esc(s) {
  return String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
}

function wrap(inner) {
  return '<div style="font-family:Arial,Helvetica,sans-serif;font-size:15px;line-height:1.5;color:#1b2250;max-width:620px">' +
    '<div style="background:#ffcf33;padding:14px 18px;border-radius:14px 14px 0 0;font-size:22px;font-weight:800">Học cùng Con</div>' +
    '<div style="border:1px solid #e6dcc0;border-top:0;padding:16px 18px;border-radius:0 0 14px 14px">' + inner +
    '<p style="color:#5b6283;font-size:13px;margin-top:20px">Vào luyện tiếp: <a href="' + APP_URL + '">' + APP_URL + '</a></p></div></div>';
}

function childBlock(c, days) {
  const s = summarize(logsFor(c.id, Date.now() - days * 864e5));
  const when = days === 1 ? 'hôm nay' : '7 ngày qua';
  let h = '<h2 style="font-size:20px;margin:18px 0 6px">' + esc(c.name) + (c.cls ? ' · lớp ' + esc(c.cls) : '') + '</h2>';
  if (!s.sessions) return { html: h + '<p>Con chưa luyện bài nào ' + when + '.</p>', active: false };
  const pct = s.total ? Math.round(s.right / s.total * 100) : 0;
  h += '<p>' + when.charAt(0).toUpperCase() + when.slice(1) + ' con luyện <b>' + Math.max(1, Math.round(s.secs / 60)) + ' phút</b>, ' +
    s.sessions + ' lượt, làm <b>' + s.total + ' câu</b>, đúng <b>' + s.right + ' câu (' + pct + '%)</b>.</p>';
  const keys = Object.keys(s.topics).filter(k => s.topics[k].n);
  if (keys.length) {
    keys.sort((a, b) => s.topics[a].c / s.topics[a].n - s.topics[b].c / s.topics[b].n);
    h += '<table style="border-collapse:collapse;width:100%;font-size:14px"><tr style="background:#fff8e1"><th style="text-align:left;padding:6px">Phần</th><th style="padding:6px">Đúng</th><th style="padding:6px;width:40%">Tỉ lệ</th></tr>';
    keys.forEach(k => {
      const [sub, tp] = k.split(':');
      const t = s.topics[k], p = Math.round(t.c / t.n * 100);
      const col = p >= 80 ? '#18a058' : p >= 60 ? '#e09a00' : '#e0453a';
      h += '<tr><td style="padding:6px;border-top:1px solid #eee">' + esc((TOPICS[sub] && TOPICS[sub][tp]) || tp) + (SUBJECT_NAME[sub] ? ' (' + SUBJECT_NAME[sub] + ')' : '') +
        '</td><td style="padding:6px;border-top:1px solid #eee;text-align:center">' + t.c + '/' + t.n + '</td><td style="padding:6px;border-top:1px solid #eee"><div style="background:#eee;border-radius:6px;height:12px"><div style="background:' + col + ';width:' + p + '%;height:12px;border-radius:6px"></div></div>' + p + '%</td></tr>';
    });
    h += '</table>';
    const weak = keys.filter(k => s.topics[k].n >= 3 && s.topics[k].c / s.topics[k].n < 0.7).slice(0, 3);
    if (weak.length) {
      h += '<p style="margin-bottom:4px"><b>Con cần luyện thêm:</b></p><ul style="margin-top:0">' + weak.map(k => {
        const tp = k.split(':')[1], sub = k.split(':')[0];
        return '<li><b>' + esc((TOPICS[sub] && TOPICS[sub][tp]) || tp) + '</b>' + (TIPS[tp] ? ': ' + esc(TIPS[tp]) : '') + '</li>';
      }).join('') + '</ul>';
    } else if (pct >= 80) h += '<p>Con làm rất tốt, phụ huynh nhớ khen con nhé!</p>';
  }
  if (s.exams.length) h += '<p><b>Bài thi thử:</b> ' + s.exams.map(e => esc(e.label) + ': ' + String(e.score).replace('.', ',') + ' điểm').join('; ') + '</p>';
  if (s.games.length) h += '<p><b>Trò chơi:</b> ' + s.games.map(g => esc(g.label)).filter((v, i, a) => a.indexOf(v) === i).join(', ') + '</p>';
  return { html: h, active: true };
}

function sendReport(email, kids, days, force) {
  if (!kids.length) return false;
  const blocks = kids.map(c => childBlock(c, days));
  if (!force && !blocks.some(b => b.active)) return false;
  const date = Utilities.formatDate(new Date(), TZ, 'dd/MM/yyyy');
  const title = days === 1 ? 'Kết quả luyện tập ngày ' + date : 'Kết quả luyện tập tuần đến ' + date;
  MailApp.sendEmail({
    to: email,
    subject: title + ' · ' + kids.map(c => c.name).join(', '),
    htmlBody: wrap('<p>Chào phụ huynh, đây là ' + title.charAt(0).toLowerCase() + title.slice(1) + ' của con.</p>' + blocks.map(b => b.html).join('')),
    name: 'Học cùng Con'
  });
  return true;
}

/** Chạy mỗi tối lúc REPORT_HOUR giờ (cài bằng hàm setup). */
function dailyReports() {
  const sunday = Utilities.formatDate(new Date(), TZ, 'u') === '7';
  rows(tab('Users')).forEach(u => {
    const email = u[0], mode = u[2] || 'daily';
    try {
      if (mode === 'daily') sendReport(email, myChildren(email), 1, false);
      else if (mode === 'weekly' && sunday) sendReport(email, myChildren(email), 7, false);
    } catch (e) { console.error(email, e); }
  });
  // dọn mã và phiên hết hạn
  const now = Date.now();
  ['Codes', 'Sessions'].forEach(n => {
    const t = tab(n), v = t.getDataRange().getValues();
    const col = n === 'Codes' ? 2 : 2;
    for (let i = v.length - 1; i >= 1; i--) if (v[i][col] < now) t.deleteRow(i + 1);
  });
}

/** Chạy 1 lần sau khi dán mã: tạo Google Sheet dữ liệu và hẹn giờ gửi báo cáo. */
function setup() {
  Object.keys(SHEETS).forEach(tab);
  ScriptApp.getProjectTriggers().forEach(t => { if (t.getHandlerFunction() === 'dailyReports') ScriptApp.deleteTrigger(t); });
  ScriptApp.newTrigger('dailyReports').timeBased().atHour(REPORT_HOUR).everyDays(1).inTimezone(TZ).create();
  console.log('Đã xong. Google Sheet dữ liệu: ' + ss().getUrl());
}
