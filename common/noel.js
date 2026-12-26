/* Học cùng Con – giao diện Giáng sinh và lời chúc của ông già Noel.
 * Nạp trong <head> của mọi trang, sau thẻ <style>. Chỉ bật từ 1/12 đến hết 1/1, ngoài thời gian đó trang về giao diện thường.
 * Muốn thêm lời chúc: sửa WISH (đầu trang) và RESULT (sau mỗi lượt làm bài) bên dưới.
 * {ten} được thay bằng tên con đang chọn, chưa đăng nhập thì là "con".
 */
(function () {
  const now = new Date(), M = now.getMonth() + 1, D = now.getDate();
  if (!(M === 12 || (M === 1 && D === 1))) return;
  const root = document.documentElement;
  root.classList.add('noel');

  const PAGE = /\/toan\//.test(location.pathname) ? 'toan' : /\/tieng-viet\//.test(location.pathname) ? 'tv' : /\/am-nhac\//.test(location.pathname) ? 'an' : /\/tieng-anh\//.test(location.pathname) ? 'ta' : 'home';

  /* ---------- lời chúc ---------- */
  const WISH = {
    truoc: [
      'Hô hô hô! Ông chào {ten}! Chúc con một mùa Giáng sinh ấm áp bên cả nhà.',
      'Ông chúc {ten} luôn khỏe mạnh, ăn ngon, ngủ ngoan và cười thật nhiều nhé!',
      'Tuần lộc của ông kể rằng {ten} học bài rất chăm. Ông tự hào về con lắm!',
      'Ông chúc {ten} có thật nhiều bạn tốt để cùng học, cùng chơi và cùng chia sẻ.',
      'Trời lạnh rồi, {ten} nhớ mặc ấm nhé. Ông chúc con một mùa đông thật vui!'
    ],
    dem24: [
      'Hô hô hô! Đêm nay là đêm Giáng sinh. Ông chúc {ten} ngủ ngon và mơ thật đẹp!',
      'Chúc {ten} và cả nhà một đêm Giáng sinh an lành, đầy ắp tiếng cười!',
      'Đêm nay {ten} ôm bố mẹ một cái thật chặt nhé. Đó là món quà ấm áp nhất!'
    ],
    ngay25: [
      'Giáng sinh vui vẻ, {ten} ơi! Ông chúc con một ngày thật nhiều niềm vui!',
      'Hô hô hô! Chúc {ten} và cả nhà Giáng sinh an lành và hạnh phúc!',
      'Ông chúc {ten} luôn tốt bụng, tự tin và yêu thương mọi người.'
    ],
    sau: [
      'Giáng sinh qua rồi, ông vẫn ở đây cổ vũ {ten}. Con cố lên nhé!',
      'Ông chúc {ten} khép lại năm cũ thật vui và đón năm mới thật nhiều điều hay!'
    ],
    namMoi: [
      'Hô hô hô! Chúc mừng năm mới! Ông chúc {ten} thêm một tuổi, thêm cao lớn và học giỏi!',
      'Năm mới, ông chúc {ten} và cả nhà mạnh khỏe, bình an và luôn vui vẻ!'
    ],
    thi: [
      'Sắp thi học kì rồi, ông chúc {ten} bình tĩnh, đọc kĩ đề và làm bài thật tốt!',
      'Mỗi ngày ôn một chút là {ten} sẽ nhớ lâu. Ông tin con làm được!',
      'Trước ngày thi, {ten} nhớ ngủ sớm nhé. Ông chúc con tự tin và đạt kết quả tốt!'
    ],
    toan: [
      'Ông đang đếm quà đây: 8 cộng 7 bằng mấy nhỉ? {ten} giúp ông tính nhé!',
      'Ông chúc {ten} cộng trừ thật nhanh và luôn nhớ kiểm tra lại kết quả!'
    ],
    tv: [
      'Ông rất thích nghe {ten} đọc bài. Chúc con đọc to, rõ ràng và viết chữ thật đẹp!',
      'Ông chúc {ten} đọc thêm nhiều câu chuyện hay và viết được những câu văn thật hay!'
    ],
    an: [
      'Leng keng, leng keng! Ông chúc {ten} hát thật hay và gõ đệm thật đều!',
      'Tuần lộc của ông đang nhún nhảy chờ {ten} hát đấy. Chúc con học nhạc thật vui!'
    ],
    ta: [
      'Hello {ten}! Ông chúc con nói tiếng Anh thật to, thật rõ và thật tự tin!',
      'Ho ho ho! Mỗi ngày {ten} nhớ thêm vài từ mới là ông vui lắm!'
    ]
  };
  const RESULT = {
    gioi: ['Hô hô hô! {ten} làm bài giỏi quá, ông tặng con một tràng pháo tay!', 'Xuất sắc! Ngôi sao trên cây thông hôm nay sáng lên vì {ten} đấy!', 'Tuyệt vời! Tuần lộc của ông đang nhảy múa chúc mừng {ten}!'],
    kha: ['{ten} làm khá lắm! Xem lại mấy câu sai là con sẽ giỏi hơn nữa.', 'Ông thấy {ten} rất cố gắng. Thêm một lượt nữa là tiến bộ ngay!'],
    colen: ['Không sao đâu {ten}! Xe tuyết của ông cũng có lúc đi chậm. Mình luyện lại nhé!', 'Ông luôn cổ vũ {ten}. Con đọc lại phần Ghi nhớ rồi thử lần nữa nhé!'],
    choi: ['Hô hô hô! Ông xem {ten} chơi mà vui quá. Chơi xong mình học tiếp nhé!', '{ten} vừa học vừa chơi thật vui. Ông chúc con luôn tươi cười!']
  };
  if (PAGE === 'an') RESULT.colen[1] = 'Ông luôn cổ vũ {ten}. Con nghe lại bài hát rồi thử lần nữa nhé!';

  function wishes() {
    const w = M === 1 || D === 31 ? WISH.namMoi : D < 24 ? WISH.truoc : D === 24 ? WISH.dem24 : D === 25 ? WISH.ngay25 : WISH.sau;
    const own = WISH[PAGE] || [], thi = M === 12 && D <= 30 && PAGE !== 'an' && PAGE !== 'ta' ? WISH.thi : [];
    // câu đầu luôn là lời chúc theo ngày, các câu sau xen kẽ
    const out = [], n = Math.max(w.length, own.length, thi.length);
    for (let i = 0; i < n; i++) [w, own, thi].forEach(a => a[i] && out.push(a[i]));
    return out;
  }
  function when() {
    if (M === 1 || D === 31) return 'Chúc mừng năm mới';
    if (D < 24) return 'Còn ' + (24 - D) + ' ngày nữa là đến đêm Giáng sinh';
    if (D === 24) return 'Đêm nay là đêm Giáng sinh';
    if (D === 25) return 'Hôm nay là Giáng sinh';
    return 'Mùa Giáng sinh an lành';
  }
  const kid = () => { try { const c = window.HCC && HCC.child(); return c ? c.name : ''; } catch (e) { return ''; } };
  const fill = s => {
    const t = s.replace(/\{ten\}/g, kid() || 'con');
    return t.charAt(0).toUpperCase() + t.slice(1);
  };
  const pick = a => a[Math.floor(Math.random() * a.length)];

  /* ---------- hình vẽ ---------- */
  const HEAD = `
<path d="M52 84C48 40 78 14 112 18c30 4 44 24 50 46 3 10 1 18-3 24l-13-8c-3-14-9-24-19-29 8 12 12 24 13 37Z" fill="#d3202f"/>
<path d="M112 18c30 4 44 24 50 46 3 10 1 18-3 24l-13-8c-3-14-9-24-19-29-6-10-12-20-15-33Z" fill="#a81425"/>
<circle cx="155" cy="92" r="13" fill="#fff"/><path d="M144 98a13 13 0 0 0 23-1 15 15 0 0 1-23 1Z" fill="#d5e2ee"/>
<path d="M56 92h84v24c0 25-18 42-42 42s-42-17-42-42Z" fill="#ffd3b5"/>
<path d="M54 106c-13 14-14 44 2 62 10 12 25 20 42 22 17-2 32-10 42-22 16-18 15-48 2-62-5 12-13 19-22 20-8-7-15-7-22-1-7-6-14-6-22 1-9-1-17-8-22-20Z" fill="#fff"/>
<path d="M142 106c13 14 14 44-2 62-10 12-25 20-42 22 26-14 40-44 44-84Z" fill="#dbe7f1"/>
<path d="M98 126c-9-9-22-7-31 3 11 8 24 8 31 1 7 7 20 7 31-1-9-10-22-12-31-3Z" fill="#fff" stroke="#cbd9e6" stroke-width="2"/>
<path d="M88 138c4 9 16 9 20 0Z" fill="#b3202e"/>
<circle cx="98" cy="118" r="8" fill="#f39a86"/><circle cx="95.500" cy="115" r="2.500" fill="#fff" opacity=".7"/>
<circle cx="70" cy="121" r="7" fill="#f7a692" opacity=".7"/><circle cx="126" cy="121" r="7" fill="#f7a692" opacity=".7"/>
<path d="M75 108c2-6 10-6 12 0M109 108c2-6 10-6 12 0" fill="none" stroke="#3a2430" stroke-width="4" stroke-linecap="round"/>
<rect x="46" y="76" width="104" height="22" rx="11" fill="#fff"/><path d="M50 92c30 6 66 6 96 0-2 4-5 6-9 6H57c-3 0-6-2-7-6Z" fill="#d5e2ee"/>`;
  const SANTA = `<svg class="noel-santa" viewBox="0 0 216 290" aria-hidden="true">
<ellipse cx="100" cy="280" rx="78" ry="9" fill="#9fb9d3"/>
<path d="M62 238h32v34H52c0-14 4-16 10-18ZM106 238h32v16c6 2 10 4 10 18h-42Z" fill="#2a2233"/>
<path d="M42 166c-14 26-19 54-17 82 48 12 102 12 150 0 2-28-3-56-17-82Z" fill="#d3202f"/>
<path d="M138 160h20c14 26 19 54 17 88-13 3-26 5-40 7 12-32 13-64 3-95Z" fill="#a81425"/>
<path d="M25 238c48 12 102 12 150 0v14c-48 12-102 12-150 0Z" fill="#fff"/>
<path d="M29 204c46 10 96 10 142 0l2 16c-46 10-100 10-146 0Z" fill="#2a2233"/><rect x="85" y="205" width="30" height="24" rx="4" fill="#ffcf33"/><rect x="92" y="211" width="16" height="12" rx="2" fill="#2a2233"/>
<path d="M46 166c-18 8-32 26-36 48l24 9c5-16 12-26 22-32Z" fill="#d3202f"/><path d="M8 210l28 11-4 11-28-11Z" fill="#fff"/><circle cx="16" cy="238" r="13" fill="#1f7a4d"/>
<g class="noel-arm"><path d="M150 168c14 0 28-18 32-44l22 6c-4 38-24 66-50 70Z" fill="#c51b2b"/><path d="M178 116l30 8-3 12-30-8Z" fill="#fff"/><path d="M182 114c-5-14 0-28 13-28 12 0 19 16 12 34Z" fill="#1f7a4d"/><path d="M183 106c-8-2-11-10-6-13s11 2 12 9Z" fill="#1f7a4d"/></g>
${HEAD}</svg>`;
  const FACE = `<svg class="noel-face" viewBox="34 8 140 190" aria-hidden="true">${HEAD}</svg>`;
  const pine = (x, y, s, c, d) => `<g transform="translate(${x} ${y}) scale(${s})"><rect x="-6" y="-14" width="12" height="16" fill="#5b3a2a"/><path d="M0-132l30 46H16l28 38H26l32 40H-58l32-40h-18l28-38h-14Z" fill="${c}"/><path d="M0-132l30 46H16l28 38H26l32 40H8Z" fill="${d}"/><path d="M0-132l16 25c-6 5-10-2-16 3-6-5-10 2-16-3ZM-30-60l-14 12c10 6 16-3 24 2 8-5 14 4 21-1 7 5 14-4 21 1 8-5 13 3 22-2l-9-12c-20 9-46 9-65 0Z" fill="#fff"/></g>`;
  const ball = (x, y, c) => `<circle cx="${x}" cy="${y}" r="6" fill="${c}"/><circle cx="${x - 2}" cy="${y - 2}" r="1.800" fill="#fff" opacity=".8"/>`;
  const SCENE = `<svg class="noel-scene" viewBox="0 0 1200 230" preserveAspectRatio="xMaxYMax slice" aria-hidden="true">
<path d="M0 150c140-60 300-60 460-14 190-66 420-62 740 4v90H0Z" fill="#6f9bc4"/>
${pine(1002, 172, .5, '#3f7d86', '#33697a')}${pine(1030, 176, .38, '#3f7d86', '#33697a')}${pine(1174, 180, .55, '#3f7d86', '#33697a')}
<path d="M0 180c220-50 420-34 620-12 220-40 400-30 580-6v68H0Z" fill="#c4dbed"/>
<g transform="translate(850 98)"><path d="M0 40h118v52H0Z" fill="#a8583a"/><path d="M78 40h40v52H78Z" fill="#8a432b"/><path d="M84-8h16v34H84Z" fill="#8a432b"/><rect x="80" y="-14" width="24" height="9" rx="4" fill="#fff"/><path d="M-14 44 26 2h68l38 42Z" fill="#fff"/><path d="M94 2l38 42H98Z" fill="#dbe7f1"/><rect x="14" y="54" width="24" height="20" rx="2" fill="#ffd95a"/><path d="M26 54v20M14 64h24" stroke="#7a3a24" stroke-width="3"/><path d="M50 92V62a10 10 0 0 1 20 0v30Z" fill="#1f5c43"/><rect x="86" y="54" width="22" height="20" rx="2" fill="#ffd95a"/><path d="M97 54v20M86 64h22" stroke="#6d3120" stroke-width="3"/></g>
${pine(1086, 204, 1.18, '#1f7a4d', '#175f3c')}
<path d="m1086 34 5 11 12 1-9 8 3 12-11-6-11 6 3-12-9-8 12-1Z" fill="#ffcf33"/>
${ball(1070, 118, '#ff5a4e')}${ball(1104, 128, '#ffcf33')}${ball(1052, 176, '#ffcf33')}${ball(1088, 168, '#7fb2ff')}${ball(1124, 178, '#ff5a4e')}
${pine(800, 200, .72, '#2a8a5a', '#1f6e47')}
<path d="M0 206c260-26 520-14 700-4 180-16 340-14 500 0v28H0Z" fill="#fff"/>
</svg>`;
  const LIGHTS = `<svg class="noel-lights" height="30" width="100%" aria-hidden="true"><defs><pattern id="noelL" width="160" height="30" patternUnits="userSpaceOnUse"><path d="M0 3Q40 23 80 3T160 3" fill="none"/><path d="M0 3Q40 21 80 3Q120 21 160 3" fill="none" stroke="#0c1d38" stroke-width="2.500"/>${[[20, 10, '#ff5a4e'], [60, 10, '#ffcf33'], [100, 10, '#5fd08e'], [140, 10, '#7fb2ff']].map(([x, y, c]) => `<rect x="${x - 3}" y="${y - 2}" width="6" height="5" fill="#0c1d38"/><ellipse cx="${x}" cy="${y + 9}" rx="5" ry="7" fill="${c}"/>`).join('')}</pattern></defs><rect width="100%" height="30" fill="url(#noelL)"/></svg>`;
  const GIFT = `<svg width="26" height="26" viewBox="0 0 26 26" aria-hidden="true"><rect x="3" y="11" width="20" height="13" rx="2" fill="#fff"/><rect x="1" y="7" width="24" height="6" rx="2" fill="#fff"/><path d="M11 7h4v17h-4Z" fill="#ffcf33"/><path d="M13 7C8 7 6 2 9 2s4 3 4 5c0-2 1-5 4-5s1 5-4 5Z" fill="none" stroke="#ffcf33" stroke-width="2"/></svg>`;
  const cap = "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='150' height='24'%3E%3Cpath d='M0 0h150v8c-7 0-8 7-16 7s-8-5-15-5-9 13-19 13-10-12-18-12-8 6-16 6-9-7-16-7-8 11-17 11S25 9 17 9 7 8 0 8Z' fill='%23fff'/%3E%3C/svg%3E\")";

  const CSS = `
.noel{--bg:light-dark(#e4f2ec,#0d1b30);--card:light-dark(#fff,#182c48);--line:light-dark(#c3ddd2,#33507a);--soft:light-dark(#ffe9c9,#24406a);--mut:light-dark(#4a6259,#b4c6dc);--ink:light-dark(#15283f,#f2f6fa)}
.noel body>header{position:relative;overflow:hidden;color:#fff;background:linear-gradient(#142f5c,#356aa0);padding-top:40px}
.noel body>header>*{position:relative}
.noel body>header .chip,.noel body>header .back{color:var(--ink)!important}
.noel body>header .noel-scene{position:absolute;left:0;right:0;bottom:-1px;width:100%;height:190px;display:block}
.noel .noel-lights{position:absolute!important;left:0;top:0;display:block}
.noel .noel-moon{position:absolute!important;right:7%;top:44px;width:64px;height:64px;border-radius:50%;background:#fff3c4;box-shadow:0 0 0 14px #fff3c41f}
.noel .noel-snow{position:absolute!important;inset:0;pointer-events:none;overflow:hidden}
.noel-snow i{position:absolute;top:-12px;border-radius:50%;background:#fff;animation:noelf linear infinite}
@keyframes noelf{to{transform:translate(var(--x),620px)}}
.noel-say{max-width:1100px;margin:14px auto 0;display:grid;grid-template-columns:170px minmax(0,560px);gap:20px;align-items:end}
.noel-santa{width:100%;display:block;margin-bottom:-6px}
.noel-arm{transform-origin:158px 180px;animation:noelw 1.6s ease-in-out infinite alternate}
@keyframes noelw{from{transform:rotate(-5deg)}to{transform:rotate(9deg)}}
.noel-b{position:relative;background:#fff;color:#15283f;border-radius:24px;padding:14px 20px 16px;margin-bottom:52px}
.noel-b::before{content:"";position:absolute;left:-15px;bottom:34px;border:9px solid transparent;border-right:16px solid #fff;border-left:0}
.noel-b b{display:block;color:#b3202e;font-size:16px;line-height:1.3}
.noel-b p{margin:4px 0 12px;font-size:21px;line-height:1.35;font-weight:600;min-height:2.7em}
.noel-b div{display:flex;flex-wrap:wrap;gap:8px}
.noel-b button{font:inherit;font-weight:700;font-size:17px;min-height:44px;border:0;border-radius:14px;padding:0 16px;display:inline-flex;align-items:center;gap:8px;cursor:pointer;background:#c51b2b;color:#fff}
.noel-b button+button{background:#e4f2ec;color:#15283f}
.noel-b button:focus-visible{outline:3px solid #2350d8;outline-offset:2px}
.noel-b [hidden]{display:none}
.noel-pop{animation:noelp .35s ease-out}
@keyframes noelp{from{transform:scale(.94);opacity:.3}}
.noel .sub,.noel .hero .big,.noel .big[data-go]{position:relative;overflow:hidden;padding-top:28px}
.noel .sub::before,.noel .hero .big::before,.noel .big[data-go]::before{content:"";position:absolute;left:0;right:0;top:0;height:24px;background:${cap} repeat-x}
.noel-play .noel-say,.noel-play .noel-scene,.noel-play .noel-snow,.noel-play .noel-moon{display:none!important}
.noel-r{display:flex;align-items:center;gap:14px;text-align:left;max-width:520px;margin:14px auto;padding:12px 16px;border-radius:20px;background:light-dark(#ffe3e0,#4a2036);color:var(--ink);font-size:18px;line-height:1.35;font-weight:600}
.noel-face{flex:none;width:58px}
.noel-r b{display:block;font-size:15px;color:light-dark(#a81425,#ffb3ab)}
@media(max-width:900px){.noel .noel-moon{display:none}}
@media(max-width:640px){.noel-say{grid-template-columns:104px minmax(0,1fr);gap:14px}.noel-b{padding:12px 14px 14px;margin-bottom:44px;border-radius:20px}.noel-b p{font-size:18px}.noel-b button{font-size:16px;padding:0 12px}.noel body>header .noel-scene{height:150px}}
@media(prefers-reduced-motion:reduce){.noel-snow{display:none}.noel-arm,.noel-pop{animation:none}}
@media print{.noel-r{display:none}}`;
  const st = document.createElement('style');
  st.textContent = CSS;
  document.head.appendChild(st);

  /* ---------- gắn vào trang ---------- */
  function mount() {
    const header = document.querySelector('body>header');
    if (!header) return;
    let flakes = '';
    for (let i = 0; i < 34; i++) {
      const s = 3 + Math.random() * 5, t = 9 + Math.random() * 10;
      flakes += `<i style="left:${(Math.random() * 100).toFixed(1)}%;width:${s.toFixed(1)}px;height:${s.toFixed(1)}px;--x:${Math.round(Math.random() * 80 - 40)}px;opacity:${(.35 + Math.random() * .4).toFixed(2)};animation-duration:${t.toFixed(1)}s;animation-delay:-${(Math.random() * t).toFixed(1)}s"></i>`;
    }
    header.insertAdjacentHTML('afterbegin', `<div class="noel-moon"></div>${SCENE}<div class="noel-snow" aria-hidden="true">${flakes}</div>${LIGHTS}`);
    header.insertAdjacentHTML('beforeend', `<div class="noel-say">${SANTA}<div class="noel-b"><b>Ông già Noel · ${when()}</b><p id="noelText" aria-live="polite"></p><div><button type="button" id="noelNext">${GIFT}Mở lời chúc khác</button><button type="button" id="noelRead" hidden>Nghe ông đọc</button></div></div></div>`);

    const text = document.getElementById('noelText'), list = wishes();
    let i = 0, name = kid();
    const show = () => { text.textContent = fill(list[i]); };
    show();
    const synth = window.speechSynthesis;
    const hush = () => { if (reading) { reading = false; synth.cancel(); } };
    let reading = false;
    document.getElementById('noelNext').addEventListener('click', () => {
      hush();
      i = (i + 1) % list.length;
      show();
      text.classList.remove('noel-pop'); void text.offsetWidth; text.classList.add('noel-pop');
    });

    // chỉ hiện nút đọc khi máy có giọng tiếng Việt
    if (synth) {
      const btn = document.getElementById('noelRead');
      const voice = () => synth.getVoices().find(v => /^vi/i.test(v.lang));
      const check = () => { btn.hidden = !voice(); };
      check();
      synth.addEventListener && synth.addEventListener('voiceschanged', check);
      btn.addEventListener('click', () => {
        synth.cancel();
        const u = new SpeechSynthesisUtterance(text.textContent);
        u.voice = voice(); u.lang = 'vi-VN'; u.pitch = .6; u.rate = .9;
        u.onend = () => { reading = false; };
        reading = true;
        synth.speak(u);
      });
    }

    // trang chủ: đổi con thì đổi tên trong lời chúc
    const acc = document.getElementById('acc');
    if (acc) new MutationObserver(() => { if (kid() !== name) { name = kid(); show(); } }).observe(acc, { childList: true });

    // trang môn học: đang làm bài thì cất cảnh Giáng sinh cho con tập trung, xong lượt thì ông già Noel nhắn một câu
    const home = document.getElementById('home'), play = document.getElementById('play') || document.getElementById('view');
    if (!home || !play) return;
    const mode = () => { root.classList.toggle('noel-play', home.hidden); if (home.hidden) hush(); };
    new MutationObserver(mode).observe(home, { attributes: true, attributeFilter: ['hidden'] });
    mode();
    new MutationObserver(() => {
      const res = play.querySelector('.res'), sc = res && res.querySelector('.sc');
      if (!sc || res.querySelector('.noel-r')) return;
      const s = sc.textContent.trim();
      const a = s.match(/^(\d+)\s*\/\s*(\d+)$/), b = s.match(/^(\d+(?:,\d+)?)\s*điểm$/);
      const p = a ? a[1] / a[2] : b ? parseFloat(b[1].replace(',', '.')) / 10 : null;
      const msg = document.createElement('div');
      msg.className = 'noel-r';
      msg.innerHTML = FACE + '<div><b>Ông già Noel nhắn</b><span></span></div>';
      msg.querySelector('span').textContent = fill(pick(p === null || isNaN(p) ? RESULT.choi : p >= .9 ? RESULT.gioi : p >= .5 ? RESULT.kha : RESULT.colen));
      const ps = res.querySelectorAll(':scope>p');
      (ps.length ? ps[ps.length - 1] : sc).after(msg);
    }).observe(play, { childList: true, subtree: true });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', mount); else mount();
})();
