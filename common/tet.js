/* Học cùng Con – giao diện Tết Nguyên đán Đinh Mùi 2027 và lời chúc của bạn Dê Vàng.
 * Nạp trong <head> của mọi trang, sau thẻ <style>. Tự tắt sau Rằm tháng Giêng (20/2/2027), khi đó trang về giao diện thường.
 * Muốn thêm lời chúc: sửa WISH (đầu trang) và RESULT (sau mỗi lượt làm bài) bên dưới.
 * {ten} được thay bằng tên con đang chọn, chưa đăng nhập thì là "bạn".
 * Năm sau dùng lại: đổi các mốc ngày ngay dưới đây và con giáp. Giao diện Giáng sinh cũ: common/noel.js ở commit e9df93a.
 */
(function () {
  const now = new Date(), day = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  const TET = new Date(2027, 1, 6); // mùng 1 tháng Giêng năm Đinh Mùi
  const left = Math.round((TET - day) / 864e5); // số ngày còn lại; 0 = mùng 1, 1 = giao thừa, 7 = 23 tháng Chạp
  if (left < -14) return;
  const root = document.documentElement;
  root.classList.add('tet');

  const PAGE = [['toan', 'toan'], ['tieng-viet', 'tv'], ['am-nhac', 'an'], ['scots', 'ta'], ['phat-am', 'pa']].reduce((r, [dir, id]) => r || (location.pathname.includes('/' + dir + '/') ? id : ''), '') || 'home';
  const M = now.getMonth() + 1, D = now.getDate();
  const DUONG = (M === 12 && D === 31) || (M === 1 && D === 1); // Tết Dương lịch
  const THI = now.getFullYear() === 2026 && M === 12 && D <= 30; // trước và trong ngày thi học kì

  /* ---------- lời chúc ---------- */
  const WISH = {
    truoc: [
      'Be be! Mình là Dê Vàng, linh vật Tết Đinh Mùi. Chúc {ten} đón Tết thật vui bên cả nhà!',
      'Dê Vàng chúc {ten} luôn khỏe mạnh, ăn ngon, ngủ ngoan và cười thật nhiều!',
      'Hoa đào, hoa mai sắp nở rồi. Chúc {ten} mỗi ngày học thêm một điều hay!',
      'Dê Vàng chúc {ten} có thật nhiều bạn tốt để cùng học, cùng chơi và cùng đón Tết!',
      'Tết sắp đến rồi, {ten} nhớ giúp bố mẹ dọn góc học tập thật gọn gàng nhé!'
    ],
    duong: [
      'Chúc mừng năm mới 2027! Dê Vàng chúc {ten} mạnh khỏe, vui vẻ và học thật giỏi!',
      'Năm 2027, Dê Vàng chúc {ten} và cả nhà bình an, luôn tràn ngập tiếng cười!'
    ],
    tao: [
      'Hôm nay 23 tháng Chạp, ông Công ông Táo cưỡi cá chép về trời đấy {ten} ơi!',
      'Dê Vàng nhờ ông Táo kể với Ngọc Hoàng rằng {ten} rất chăm học và ngoan ngoãn!'
    ],
    canTet: [
      'Tết đến thật gần rồi! Chúc {ten} gói bánh chưng, bày mâm quả cùng cả nhà thật vui!',
      'Dê Vàng chúc {ten} đi chợ hoa thật vui và chọn được cành hoa đẹp nhất!'
    ],
    giaoThua: [
      'Đêm nay là giao thừa! Dê Vàng chúc {ten} và cả nhà đón năm mới bình an, đầm ấm!',
      'Chúc {ten} một đêm giao thừa thật vui. Nhớ chúc ông bà, bố mẹ thật to nhé!'
    ],
    mung: [
      'Chúc mừng năm mới Đinh Mùi! Chúc {ten} thêm tuổi mới, chăm ngoan và học giỏi!',
      'Dê Vàng chúc {ten} và cả nhà năm mới an khang thịnh vượng, vạn sự như ý!',
      'Năm mới, chúc {ten} hay ăn chóng lớn, luôn vui vẻ và được nhiều điểm tốt!'
    ],
    dauNam: [
      'Đầu xuân năm mới, chúc {ten} học hành tấn tới, ngày nào cũng vui!',
      'Dê Vàng chúc {ten} khai bút đầu xuân thật đẹp và học kì 2 thật giỏi!'
    ],
    thi: [
      'Sắp thi học kì rồi! Chúc {ten} bình tĩnh, đọc kĩ đề và làm bài thật tốt!',
      'Mỗi ngày ôn một chút là {ten} sẽ nhớ lâu. Dê Vàng tin {ten} làm được!',
      'Trước ngày thi, {ten} nhớ ngủ sớm nhé. Chúc {ten} tự tin và đạt kết quả tốt!'
    ],
    toan: [
      'Mâm ngũ quả có 5 loại quả, mỗi loại 2 quả. {ten} tính xem có tất cả mấy quả nhé!',
      'Chúc {ten} cộng trừ thật nhanh và luôn nhớ kiểm tra lại kết quả!'
    ],
    tv: [
      'Dê Vàng rất thích nghe {ten} đọc bài. Chúc {ten} đọc to, rõ ràng và viết chữ thật đẹp!',
      'Chúc {ten} đọc thêm nhiều câu chuyện hay và viết được câu văn thật hay về ngày Tết!'
    ],
    an: [
      'Tùng tùng, cắc cắc! Dê Vàng chúc {ten} hát thật hay và gõ đệm thật đều!',
      'Dê Vàng đang nhún nhảy chờ {ten} hát đấy. Chúc {ten} học nhạc thật vui!'
    ],
    ta: [
      'Hello {ten}! Chúc {ten} nói tiếng Anh thật to, thật rõ và thật tự tin!',
      'Tết trong tiếng Anh là Lunar New Year. {ten} đọc to cùng Dê Vàng nhé!'
    ],
    // trang phát âm dành cho người lớn nên không xưng hô như với bé
    pa: [
      'Dê Vàng chúc cả nhà mạnh khỏe, bình an và nói tiếng Anh ngày càng tự tin!',
      'Tết trong tiếng Anh là Lunar New Year. Mời cả nhà đọc to cùng Dê Vàng!',
      'Mỗi ngày luyện vài từ là phát âm tiến bộ rõ. Chúc cả nhà học thật đều!'
    ],
    paMung: ['Happy Lunar New Year! Chúc cả nhà năm mới an khang thịnh vượng, vạn sự như ý!']
  };
  const RESULT = {
    gioi: ['Be be! {ten} làm bài giỏi quá, Dê Vàng tặng một tràng pháo tay!', 'Xuất sắc! Cành đào hôm nay nở thêm một bông hoa vì {ten} đấy!', 'Tuyệt vời! Dê Vàng múa lân chúc mừng {ten} đây!'],
    kha: ['{ten} làm khá lắm! Xem lại mấy câu sai là sẽ giỏi hơn nữa.', 'Dê Vàng thấy {ten} rất cố gắng. Thêm một lượt nữa là tiến bộ ngay!'],
    colen: ['Không sao đâu {ten}! Dê Vàng leo núi cũng phải đi từng bước. Mình luyện lại nhé!', PAGE === 'an' ? 'Dê Vàng luôn cổ vũ {ten}. Nghe lại bài hát rồi thử lần nữa nhé!' : PAGE === 'ta' ? 'Dê Vàng luôn cổ vũ {ten}. Nghe lại các từ rồi thử lần nữa nhé!' : 'Dê Vàng luôn cổ vũ {ten}. Đọc lại phần Ghi nhớ rồi thử lần nữa nhé!'],
    choi: ['Dê Vàng xem {ten} chơi mà vui quá. Chơi xong mình học tiếp nhé!', '{ten} vừa học vừa chơi thật vui. Chúc {ten} luôn tươi cười!']
  };

  function wishes() {
    const mung = left <= 0 && left > -3;
    if (PAGE === 'pa') return left <= 1 ? WISH.paMung.concat(WISH.pa) : WISH.pa;
    const w = DUONG ? WISH.duong : left > 7 ? WISH.truoc : left === 7 ? WISH.tao : left > 1 ? WISH.canTet : left === 1 ? WISH.giaoThua : mung ? WISH.mung : WISH.dauNam;
    const own = WISH[PAGE] || [], thi = THI && PAGE !== 'an' && PAGE !== 'ta' ? WISH.thi : [];
    // câu đầu luôn là lời chúc theo ngày, các câu sau xen kẽ
    const out = [], n = Math.max(w.length, own.length, thi.length);
    for (let i = 0; i < n; i++) [w, own, thi].forEach(a => a[i] && out.push(a[i]));
    return out;
  }
  function when() {
    if (DUONG) return 'Chúc mừng năm mới 2027';
    if (left > 1) return 'Còn ' + left + ' ngày nữa là đến Tết';
    if (left === 1) return 'Đêm nay là giao thừa';
    if (left > -3) return 'Mùng ' + (1 - left) + ' Tết Đinh Mùi';
    return 'Xuân Đinh Mùi 2027';
  }
  const kid = () => { try { const c = window.HCC && HCC.child(); return c ? c.name : ''; } catch (e) { return ''; } };
  const fill = s => {
    const t = s.replace(/\{ten\}/g, () => kid() || 'bạn');
    // viết hoa khi tên hoặc "bạn" đứng đầu câu
    return t.replace(/(^|[.!?] )bạn/g, '$1Bạn');
  };
  const pick = a => a[Math.floor(Math.random() * a.length)];

  /* ---------- hình vẽ ---------- */
  const flower = (x, y, s, c, d) => `<g transform="translate(${x} ${y}) scale(${s})">${[0, 72, 144, 216, 288].map(a => `<ellipse cy="-7" rx="5.500" ry="7" fill="${c}" transform="rotate(${a})"/>`).join('')}<circle r="4" fill="${d}"/></g>`;
  const dao = (x, y, s) => flower(x, y, s, '#ff9db5', '#d6265a'), mai = (x, y, s) => flower(x, y, s, '#ffd23f', '#d9660b');
  const HEAD = `
<path d="M74 60C70 30 50 12 26 16c14 8 18 26 26 50Z" fill="#a8703a"/><path d="M26 16c14 8 18 26 26 50l8-3C54 38 46 20 26 16Z" fill="#7d4f25"/>
<path d="M122 60c4-30 24-48 48-44-14 8-18 26-26 50Z" fill="#a8703a"/><path d="M170 16c-14 8-18 26-26 50l-8-3c6-25 14-43 34-47Z" fill="#7d4f25"/>
<path d="M54 88C34 78 16 86 10 104c16 8 36 6 48-4Z" fill="#fff3dc"/><path d="M48 92c-12-4-22 0-28 9 10 3 22 1 30-3Z" fill="#ffb3a0"/>
<path d="M142 88c20-10 38-2 44 16-16 8-36 6-48-4Z" fill="#ecd9b8"/><path d="M148 92c12-4 22 0 28 9-10 3-22 1-30-3Z" fill="#f09c88"/>
<path d="M84 158c2 20 8 30 14 36 6-6 12-16 14-36Z" fill="#fff"/><path d="M98 194c6-6 12-16 14-36H98Z" fill="#ecd9b8"/>
<path d="M52 84c0-30 92-30 92 0 0 22-6 40-14 56-6 14-18 24-32 24s-26-10-32-24c-8-16-14-34-14-56Z" fill="#fff3dc"/>
<path d="M144 84c0 22-6 40-14 56-6 14-18 24-32 24 18-12 30-42 32-86Z" fill="#ecd9b8"/>
<ellipse cx="98" cy="138" rx="25" ry="19" fill="#ffd9c4"/><path d="M89 131q4-5 7 0M100 131q4-5 7 0" fill="none" stroke="#9c4a3c" stroke-width="3.500" stroke-linecap="round"/>
<path d="M88 143c4 9 16 9 20 0Z" fill="#c22333"/>
<path d="M68 108c3-8 13-8 16 0M112 108c3-8 13-8 16 0" fill="none" stroke="#3a1a1c" stroke-width="5" stroke-linecap="round"/>
<circle cx="66" cy="122" r="8" fill="#ffa892" opacity=".75"/><circle cx="130" cy="122" r="8" fill="#ffa892" opacity=".75"/>
<path d="M50 82c-3-34 99-34 96 0-26-12-70-12-96 0Z" fill="#127a74"/><path d="M50 82c26-12 70-12 96 0l1-8c-28-14-70-14-98 0Z" fill="#0d5f5b"/><path d="M54 68c26-13 62-13 88 0M62 59c22-9 50-9 72 0" fill="none" stroke="#2fa39b" stroke-width="3"/>
<circle cx="98" cy="68" r="8" fill="#ffc83d"/><circle cx="98" cy="68" r="3.500" fill="#c22333"/>`;
  const lixi = `<rect x="-17" y="-24" width="34" height="48" rx="4" fill="#ffe08a"/><rect x="-14" y="-21" width="28" height="42" rx="3" fill="#d3202f"/><path d="M-14-21h28v6Q0 0-14-15Z" fill="#a81425"/><circle cy="3" r="8" fill="#ffc83d"/><path d="M-3 0h6v6h-6Z" fill="#d3202f"/>`;
  const GOAT = `<svg class="tet-goat" viewBox="0 0 216 290" aria-hidden="true">
<ellipse cx="98" cy="280" rx="76" ry="9" fill="#d98a12"/>
<path d="M66 244h28v28H66ZM102 244h28v28h-28Z" fill="#fff"/><path d="M62 266h32v10H56c0-6 2-9 6-10ZM102 266h32c4 1 6 4 6 10h-38Z" fill="#3a1a1c"/>
<path d="M52 170c-12 26-18 54-20 84 42 10 90 10 132 0-2-30-8-58-20-84Z" fill="#ffc83d"/><path d="M144 170c12 26 18 54 20 84-12 3-24 5-36 6 8-32 8-62 0-92Z" fill="#e8a417"/>
<path d="M32 254c42 10 90 10 132 0l-1-10c-42 10-88 10-130 0Z" fill="#d3202f"/>
<path d="M76 160c10 14 34 14 44 0l6 6c-14 18-42 18-56 0Z" fill="#d3202f"/>
${[[66, 208], [98, 226], [130, 206]].map(([x, y]) => `<g transform="translate(${x} ${y})"><circle r="11" fill="#d3202f"/><circle r="7" fill="none" stroke="#ffc83d" stroke-width="2"/><circle r="2.500" fill="#ffc83d"/></g>`).join('')}
<path d="M56 170c-18 8-32 26-36 46l22 9c5-14 12-24 22-30Z" fill="#ffc83d"/><path d="M20 210l26 11-4 10-26-11Z" fill="#d3202f"/><circle cx="26" cy="234" r="11" fill="#fff3dc"/>
<g class="tet-arm"><path d="M142 172c14-2 28-20 32-44l22 6c-4 36-24 62-48 66Z" fill="#e8a417"/><path d="M170 122l30 8-3 11-30-8Z" fill="#d3202f"/><g transform="translate(192 82) rotate(12)">${lixi}</g><circle cx="186" cy="113" r="12" fill="#fff3dc"/></g>
${HEAD}</svg>`;
  const FACE = `<svg class="tet-face" viewBox="6 10 184 188" aria-hidden="true">${HEAD}</svg>`;
  const chung = (x, y) => `<g transform="translate(${x} ${y})"><path d="M0 0h52v34H0Z" fill="#2f7d3b"/><path d="M52 0l12-9v34l-12 9Z" fill="#1f5c2a"/><path d="M0 0l12-9h52L52 0Z" fill="#4a9d50"/><path d="M17 0v34M35 0v34M0 17h52" stroke="#ffe9b0" stroke-width="3"/><path d="M17 0l12-9M35 0l12-9M52 17l12-9" stroke="#ffe9b0" stroke-width="3"/></g>`;
  const SCENE = `<svg class="tet-scene" viewBox="0 0 1200 230" preserveAspectRatio="xMaxYMax slice" aria-hidden="true">
<path d="M0 150c140-60 300-60 460-14 190-66 420-62 740 4v90H0Z" fill="#a50f22"/>
<path d="M0 180c220-50 420-34 620-12 220-40 400-30 580-6v68H0Z" fill="#85091b"/>
<path d="M1006 204c2-60 2-120-2-186" stroke="#7fae4a" stroke-width="5" fill="none"/><path d="M1004 18c-2-10 6-16 14-10M1004 30l-16-8M1004 40l16-8M1004 50l-15-7" stroke="#7fae4a" stroke-width="4" fill="none" stroke-linecap="round"/><path d="M1006 60h26v44l-13-9-13 9Z" fill="#ffc83d"/><circle cx="1019" cy="77" r="6" fill="#d3202f"/>
<g transform="translate(850 98)"><path d="M0 40h122v62H0Z" fill="#ffe6bf"/><path d="M84 40h38v62H84Z" fill="#efcb97"/><path d="M-18 44C-6 36 2 22 10 4h102c8 18 16 32 28 40Z" fill="#e2572b"/><path d="M112 4c8 18 16 32 28 40H96L90 4Z" fill="#b93e1a"/><path d="M8 4h106M0 20h122M-8 33h138" stroke="#8f2d12" stroke-width="2.500"/><path d="M42 102V58h36v44Z" fill="#7a3a1c"/><path d="M60 58v44" stroke="#4d2210" stroke-width="3"/><path d="M27 54h11v42H27ZM82 54h11v42H82Z" fill="#d3202f"/><path d="M32 60v30M88 60v30" stroke="#ffc83d" stroke-width="3" stroke-dasharray="5 4"/><path d="M42 46h36v9H42Z" fill="#d3202f"/><path d="M48 50.500h24" stroke="#ffc83d" stroke-width="3" stroke-dasharray="6 3"/></g>
<g><path d="M1100 206c-4-30 2-48-6-70M1096 160c-14-14-28-18-38-36M1098 150c18-14 24-28 44-36M1094 138c2-20-6-34 2-54M1070 140c-14 0-22-6-30-4M1128 126c12 4 24 0 34 6" stroke="#5e3020" stroke-width="7" fill="none" stroke-linecap="round"/>
${[[1058, 124, 1.300], [1040, 134, 1.100], [1074, 104, 1.200], [1096, 82, 1.400], [1084, 128, 1], [1114, 108, 1.200], [1142, 112, 1.400], [1164, 132, 1.200], [1128, 134, 1.100], [1108, 62, 1], [1052, 100, 1], [1150, 92, 1], [1102, 134, 1.100], [1126, 86, 1.100]].map(a => dao(...a)).join('')}<path d="M1074 200h52l-7 24h-38Z" fill="#fff"/><path d="M1078 208h44" stroke="#2f6fb5" stroke-width="4"/></g>
<path d="M0 206c260-26 520-14 700-4 180-16 340-14 500 0v28H0Z" fill="#ffc83d"/>
${chung(738, 178)}${chung(772, 186)}
</svg>`;
  const BRANCH = `<svg class="tet-branch" viewBox="0 0 300 150" aria-hidden="true"><path d="M300 34C240 40 200 62 150 60S70 84 30 78M210 54c-14 24-30 34-34 60M130 62c-10-14-26-16-34-30M250 42c-6 22 4 40-4 58" stroke="#4d1f16" stroke-width="6" fill="none" stroke-linecap="round"/>${[[30, 78, 1.500], [62, 78, 1.200], [96, 32, 1.500], [118, 52, 1.100], [150, 60, 1.700], [176, 114, 1.500], [190, 84, 1.200], [214, 54, 1.500], [246, 100, 1.600], [250, 68, 1.100], [272, 38, 1.700]].map(a => dao(...a)).join('')}${[[82, 60], [160, 92], [232, 80], [110, 76]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="5" fill="#ff7d9c"/>`).join('')}</svg>`;
  const LIGHTS = `<svg class="tet-lights" height="40" width="100%" aria-hidden="true"><defs><pattern id="tetL" width="180" height="40" patternUnits="userSpaceOnUse"><path d="M0 3Q45 19 90 3Q135 19 180 3" fill="none" stroke="#7a0a18" stroke-width="2.500"/>${[45, 135].map(x => `<path d="M${x} 10v6M${x} 30v8" stroke="#ffc83d" stroke-width="2.500"/><ellipse cx="${x}" cy="22" rx="12" ry="8.500" fill="${x < 90 ? '#ffc83d' : '#ff7a45'}"/><path d="M${x} 14v16M${x - 6} 15q-3 7 0 14M${x + 6} 15q3 7 0 14" stroke="#b3141f" stroke-width="1.500" fill="none" opacity=".6"/><path d="M${x - 5} 13h10M${x - 5} 31h10" stroke="#7a0a18" stroke-width="3"/>`).join('')}${dao(90, 9, .6)}${mai(0, 9, .6)}${mai(180, 9, .6)}</pattern></defs><rect width="100%" height="40" fill="url(#tetL)"/></svg>`;
  const GIFT = `<svg width="22" height="30" viewBox="-18 -25 36 50" aria-hidden="true">${lixi}</svg>`;
  const cap = `url("data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="96" height="24"><path d="M0 0h96v6a16 11 0 0 1-32 0 16 11 0 0 1-32 0 16 11 0 0 1-32 0Z" fill="#ffc83d"/><g fill="#d3202f"><circle cx="16" cy="8" r="3"/><circle cx="48" cy="8" r="3"/><circle cx="80" cy="8" r="3"/></g></svg>`)}")`;

  const CSS = `
.tet{--bg:light-dark(#fff3df,#260b10);--card:light-dark(#fff,#3b151b);--line:light-dark(#f0cfa6,#74323a);--soft:light-dark(#ffe3b5,#57212a);--mut:light-dark(#7a4c40,#e6bfae);--mute:light-dark(#7a4c40,#e6bfae);--ink:light-dark(#3a1216,#fff1e0);--mint:light-dark(#ffd796,#74323a)}
.tet body>header{position:relative;overflow:hidden;color:#fff;background:linear-gradient(#c0142a,#dc3a2c);padding-top:50px;padding-bottom:18px}
.tet body>header>*{position:relative}
.tet body>header .chip,.tet body>header .back,.tet body>header .stat{color:var(--ink)!important}
.tet body>header .tet-scene{position:absolute;left:0;right:0;bottom:-1px;width:100%;height:190px;display:block}
.tet .tet-lights{position:absolute!important;left:0;top:0;display:block}
.tet .tet-branch{position:absolute!important;right:0;top:34px;width:270px}
.tet .tet-petals{position:absolute!important;inset:0;pointer-events:none;overflow:hidden}
.tet-petals i{position:absolute;top:-14px;border-radius:80% 10% 80% 20%;animation:tetf linear infinite}
@keyframes tetf{to{transform:translate(var(--x),720px) rotate(var(--r))}}
.tet-say{max-width:1100px;margin:14px auto 0;display:grid;grid-template-columns:170px minmax(0,560px);gap:20px;align-items:end}
.tet-goat{width:100%;display:block;margin-bottom:-6px;overflow:visible}
.tet-arm{transform-origin:150px 184px;animation:tetw 1.6s ease-in-out infinite alternate}
@keyframes tetw{from{transform:rotate(-4deg)}to{transform:rotate(7deg)}}
.tet-b{position:relative;background:#fff;color:#3a1216;border-radius:24px;padding:14px 20px 16px;margin-bottom:52px}
.tet-b::before{content:"";position:absolute;left:-15px;bottom:34px;border:9px solid transparent;border-right:16px solid #fff;border-left:0}
.tet-b b{display:block;color:#b3141f;font-size:16px;line-height:1.3}
.tet-b p{margin:4px 0 12px;font-size:21px;line-height:1.35;font-weight:600;min-height:2.7em}
.tet-b div{display:flex;flex-wrap:wrap;gap:8px}
.tet-b button{font:inherit;font-weight:700;font-size:17px;min-height:44px;border:0;border-radius:14px;padding:0 16px;display:inline-flex;align-items:center;gap:8px;cursor:pointer;background:#c0142a;color:#fff}
.tet-b button+button{background:#ffe3b5;color:#3a1216}
.tet-b button:focus-visible{outline:3px solid #2350d8;outline-offset:2px}
.tet-b [hidden]{display:none}
.tet-pop{animation:tetp .35s ease-out}
@keyframes tetp{from{transform:scale(.94);opacity:.3}}
.tet .sub,.tet .hero .big,.tet .big[data-go]{position:relative;overflow:hidden;padding-top:28px}
.tet .sub::before,.tet .hero .big::before,.tet .big[data-go]::before{content:"";position:absolute;left:0;right:0;top:0;height:24px;background:${cap} repeat-x}
.tet-play .tet-say,.tet-play .tet-scene,.tet-play .tet-petals,.tet-play .tet-branch{display:none!important}
.tet-r{display:flex;align-items:center;gap:14px;text-align:left;max-width:520px;margin:14px auto;padding:12px 16px;border-radius:20px;background:light-dark(#ffe3b5,#6a2029);color:var(--ink);font-size:18px;line-height:1.35;font-weight:600}
.tet-face{flex:none;width:66px}
.tet-r b{display:block;font-size:15px;color:light-dark(#a81425,#ffc9a3)}
.tet-pa .tet-say{padding:0 16px}
@media(max-width:900px){.tet .tet-branch{display:none}}
@media(max-width:640px){.tet-say{grid-template-columns:104px minmax(0,1fr);gap:14px}.tet-b{padding:12px 14px 14px;margin-bottom:44px;border-radius:20px}.tet-b p{font-size:18px}.tet-b button{font-size:16px;padding:0 12px}.tet body>header .tet-scene{height:150px}}
@media(prefers-reduced-motion:reduce){.tet-petals{display:none}.tet-arm,.tet-pop{animation:none}}
@media print{.tet-r{display:none}}`;
  root.classList.toggle('tet-pa', PAGE === 'pa');
  const st = document.createElement('style');
  st.textContent = CSS;
  document.head.appendChild(st);

  /* ---------- gắn vào trang ---------- */
  function mount() {
    const header = document.querySelector('body>header');
    if (!header) return;
    let petals = '';
    for (let i = 0; i < 26; i++) {
      const s = 7 + Math.random() * 6, t = 11 + Math.random() * 10;
      petals += `<i style="left:${(Math.random() * 100).toFixed(1)}%;width:${s.toFixed(1)}px;height:${s.toFixed(1)}px;background:${i % 3 ? '#ffa9be' : '#ffd23f'};--x:${Math.round(Math.random() * 120 - 60)}px;--r:${Math.round(Math.random() * 720 - 360)}deg;opacity:${(.45 + Math.random() * .4).toFixed(2)};animation-duration:${t.toFixed(1)}s;animation-delay:-${(Math.random() * t).toFixed(1)}s"></i>`;
    }
    header.insertAdjacentHTML('afterbegin', `${BRANCH}${SCENE}<div class="tet-petals" aria-hidden="true">${petals}</div>${LIGHTS}`);
    header.insertAdjacentHTML('beforeend', `<div class="tet-say">${GOAT}<div class="tet-b"><b>Dê Vàng · ${when()}</b><p id="tetText" aria-live="polite"></p><div><button type="button" id="tetNext">${GIFT}Mở lì xì lời chúc</button><button type="button" id="tetRead" hidden>Nghe Dê Vàng đọc</button></div></div></div>`);

    const text = document.getElementById('tetText'), list = wishes();
    let i = 0, name = kid();
    const show = () => { text.textContent = fill(list[i]); };
    show();
    const synth = window.speechSynthesis;
    const hush = () => { if (reading) { reading = false; synth.cancel(); } };
    let reading = false;
    document.getElementById('tetNext').addEventListener('click', () => {
      hush();
      i = (i + 1) % list.length;
      show();
      text.classList.remove('tet-pop'); void text.offsetWidth; text.classList.add('tet-pop');
    });

    // chỉ hiện nút đọc khi máy có giọng tiếng Việt
    if (synth) {
      const btn = document.getElementById('tetRead');
      const voice = () => synth.getVoices().find(v => /^vi/i.test(v.lang));
      const check = () => { btn.hidden = !voice(); };
      check();
      synth.addEventListener && synth.addEventListener('voiceschanged', check);
      btn.addEventListener('click', () => {
        synth.cancel();
        const u = new SpeechSynthesisUtterance(text.textContent);
        u.voice = voice(); u.lang = 'vi-VN'; u.pitch = 1.3; u.rate = .95;
        u.onend = () => { reading = false; };
        reading = true;
        synth.speak(u);
      });
    }

    // trang chủ: đổi con thì đổi tên trong lời chúc
    const acc = document.getElementById('acc');
    if (acc) new MutationObserver(() => { if (kid() !== name) { name = kid(); show(); } }).observe(acc, { childList: true });

    // trang môn học: đang làm bài thì cất cảnh Tết cho con tập trung, xong lượt thì Dê Vàng nhắn một câu
    const home = document.getElementById('home'), play = document.getElementById('play') || document.getElementById('view');
    if (!home || !play) return;
    const mode = () => { root.classList.toggle('tet-play', home.hidden); if (home.hidden) hush(); };
    new MutationObserver(mode).observe(home, { attributes: true, attributeFilter: ['hidden'] });
    mode();
    new MutationObserver(() => {
      const res = play.querySelector('.res'), sc = res && res.querySelector('.sc');
      if (!sc || res.querySelector('.tet-r')) return;
      const s = sc.textContent.trim();
      const a = s.match(/^(\d+)\s*\/\s*(\d+)$/), b = s.match(/^(\d+(?:,\d+)?)\s*điểm$/);
      const p = a ? a[1] / a[2] : b ? parseFloat(b[1].replace(',', '.')) / 10 : null;
      const msg = document.createElement('div');
      msg.className = 'tet-r';
      msg.innerHTML = FACE + '<div><b>Dê Vàng nhắn</b><span></span></div>';
      msg.querySelector('span').textContent = fill(pick(p === null || isNaN(p) ? RESULT.choi : p >= .9 ? RESULT.gioi : p >= .5 ? RESULT.kha : RESULT.colen));
      const ps = res.querySelectorAll(':scope>p');
      (ps.length ? ps[ps.length - 1] : sc).after(msg);
    }).observe(play, { childList: true, subtree: true });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', mount); else mount();
})();
