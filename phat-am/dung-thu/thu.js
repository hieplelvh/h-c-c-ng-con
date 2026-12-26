// Phần riêng của bản dùng thử: hỏi đồng ý, tóm tắt kết quả và góp ý.
// Không gửi dữ liệu đi đâu: người thử tự sao chép kết quả rồi gửi cho người mời.
{
const KHOA = 'dungthu-dong-y', TIEN_DO = 'dungthu-state', BAN = 1;
const doc = k => { try { return JSON.parse(localStorage.getItem(k) || 'null'); } catch { return null; } };
const ghi = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch {} };
const ngay = d => d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');

// Đồng ý
let dongY = doc(KHOA);
if (dongY?.ban !== BAN) {
  const h = document.createElement('dialog');
  h.className = 'dy';
  h.innerHTML = `<h2>Trước khi bắt đầu</h2>
<p>Đây là bản dùng thử miễn phí trong 4 tuần, dành cho người từ 18 tuổi. Mỗi ngày khoảng 15 phút là đủ.</p>
<ul>
<li>Tiến độ và điểm chỉ lưu trên trình duyệt của máy này. Trang không thu tên, email hay số điện thoại.</li>
<li>Khi bạn bấm "Đọc và chấm", giọng nói được gửi tới hãng làm trình duyệt (Google trên Chrome, Apple trên Safari) để nhận dạng. Trang không lưu bản ghi.</li>
<li>Bản ghi ở mục "Ghi âm và so sánh" chỉ nằm trong máy và mất khi đóng trang.</li>
<li>Điểm là do máy đoán từ chữ nghe được, chưa đo từng âm.</li>
</ul>
<label><input type="checkbox" id="dy18"><span>Tôi từ 18 tuổi trở lên.</span></label>
<label><input type="checkbox" id="dymic"><span>Tôi đồng ý để trình duyệt xử lý giọng nói khi tôi bấm chấm điểm.</span></label>
<button class="btn" type="button" id="dyok" disabled>Bắt đầu</button>`;
  document.body.append(h);
  const o18 = h.querySelector('#dy18'), mic = h.querySelector('#dymic'), ok = h.querySelector('#dyok');
  h.addEventListener('cancel', e => e.preventDefault());
  h.addEventListener('keydown', e => { if (e.key === 'Escape') e.preventDefault(); });
  h.addEventListener('change', () => { ok.disabled = !(o18.checked && mic.checked); });
  ok.addEventListener('click', () => { dongY = {ban: BAN, ngay: ngay(new Date())}; ghi(KHOA, dongY); h.close(); h.remove(); ve(); });
  h.showModal();
}

// Kết quả theo tuần, tính từ ngày bắt đầu
const tuan = () => {
  const s = doc(TIEN_DO) || {}, days = s.days || {}, diem = s.score || [];
  const [y, m, d] = (dongY?.ngay || ngay(new Date())).split('-').map(Number), nay = ngay(new Date()), ra = [];
  for (let t = 0; t < 4; t++) {
    const ks = Array.from({length: 7}, (_, i) => ngay(new Date(y, m - 1, d + t * 7 + i)));
    if (ks[0] > nay) break;
    const sc = diem.filter(x => ks.includes(x.d));
    ra.push({hoc: ks.filter(k => days[k]).length, cau: sc.length, tb: sc.length ? Math.round(sc.reduce((a, x) => a + x.s, 0) / sc.length) : null});
  }
  return ra;
};
const chuTuan = () => tuan().map((t, i) => `Tuần ${i + 1}: học ${t.hoc}/7 ngày, chấm ${t.cau} câu${t.tb === null ? '' : `, điểm trung bình ${t.tb}`}`);

const HOI = [
  ['gia', 'Nếu trang chấm được từng âm, bạn thấy mức giá nào hợp lý cho một năm?', ['Chỉ dùng nếu miễn phí', 'Dưới 200.000 đ', '200.000–300.000 đ', '300.000–500.000 đ', 'Trên 500.000 đ']],
  ['khac', 'Bạn đang dùng hoặc từng trả tiền cho app nào?', ['Chưa dùng app nào', 'ELSA', 'Duolingo', 'App khác']],
];
const goc = document.getElementById('ket-qua');
goc.innerHTML = `<h2>Kết quả và góp ý</h2><div class="box gy"><p>Cuối mỗi tuần, bạn trả lời vài câu dưới đây rồi bấm sao chép và gửi cho người đã mời bạn. Trang không tự gửi gì đi.</p>
<div id="kqtuan"></div>
${HOI.map(([k, q, a]) => `<fieldset><legend>${q}</legend>${a.map(x => `<label><input type="radio" name="${k}" value="${x}"><span>${x}</span></label>`).join('')}</fieldset>`).join('')}
<label for="gychu"><b>Điều gì làm bạn thích nhất hoặc khó chịu nhất?</b></label><textarea id="gychu" maxlength="1000"></textarea>
<p><button class="btn" type="button" id="gychep">Sao chép kết quả</button></p><p role="status" id="gybao"></p><pre id="gyxem" hidden></pre></div>`;
const ve = () => { document.getElementById('kqtuan').innerHTML = `<ul>${chuTuan().map(x => `<li>${x}</li>`).join('')}</ul>`; };
ve();
document.addEventListener('visibilitychange', ve);
goc.addEventListener('pointerenter', ve);
document.getElementById('gychep').addEventListener('click', async () => {
  ve();
  const chon = k => goc.querySelector(`input[name=${k}]:checked`)?.value || 'chưa trả lời';
  const van = ['Kết quả dùng thử luyện phát âm', `Bắt đầu: ${dongY?.ngay || ''}`, ...chuTuan(), `Giá hợp lý một năm: ${chon('gia')}`, `App đang dùng: ${chon('khac')}`, `Góp ý: ${document.getElementById('gychu').value.trim() || 'không có'}`].join('\n');
  const xem = document.getElementById('gyxem'), bao = document.getElementById('gybao');
  xem.textContent = van; xem.hidden = false;
  try { await navigator.clipboard.writeText(van); bao.textContent = 'Đã sao chép. Bạn dán vào tin nhắn gửi cho người mời nhé.'; }
  catch { bao.textContent = 'Máy không cho sao chép tự động. Bạn chọn đoạn dưới đây rồi sao chép nhé.'; }
});
}
