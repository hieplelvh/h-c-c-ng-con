// Tạo phat-am/dung-thu/index.html (bản dùng thử cho người lớn) từ phat-am/index.html.
// Chạy lại mỗi khi trang phát âm thay đổi: node cong-cu/tao-ban-dung-thu.mjs
// Phần riêng của bản dùng thử (đồng ý, kết quả, góp ý) nằm ở phat-am/dung-thu/thu.js.
import {readFileSync, writeFileSync} from 'node:fs';

const goc = new URL('../phat-am/index.html', import.meta.url);
const dich = new URL('../phat-am/dung-thu/index.html', import.meta.url);
let t = readFileSync(goc, 'utf8');

// Thay một đoạn bắt buộc phải có; trang gốc đổi khác thì báo lỗi thay vì tạo ra bản sai.
const thay = (mau, moi) => {
  const sau = t.replace(mau, moi);
  if (sau === t) throw new Error('Không tìm thấy đoạn cần thay: ' + mau);
  t = sau;
};

// Tách khỏi phần học của con và giao diện lễ hội
thay(/<a href="moi-ngay\/">[^<]*<\/a>/, '');
thay(/<a href="scots\/">[^<]*<\/a>/, '<a href="#ket-qua">Kết quả và góp ý</a>');
thay(/<a class="scots"[^>]*href="moi-ngay\/">.*?<\/a>\n?/s, '');
thay(/<a class="scots" href="scots\/">.*?<\/a>\n?/s, '');
thay(/^\.scots\{.*\n/m, '');
thay('<script src="../common/tet.js"></script>', '<link rel="stylesheet" href="thu.css">');
thay(/<meta name="claude:search"[^>]*>/, '<meta name="robots" content="noindex">');

// Tên, đường dẫn, nơi lưu tiến độ riêng
thay('<title>Teacher phát âm</title>', '<title>Luyện phát âm, bản dùng thử</title>');
thay('<h1>Teacher phát âm</h1>', '<h1>Luyện phát âm <small class="thu">bản dùng thử</small></h1>');
thay('do Teacher tự soạn', 'do nhóm làm trang tự soạn');
thay(/src="img\//g, 'src="../img/');
thay('src="tu-vung.js"', 'src="../tu-vung.js"');
thay("LS='phatam-state'", "LS='dungthu-state'");
thay(/'phatam-(voice|rate)'/g, "'dungthu-$1'");

// Xưng hô với người học: "anh" thành "bạn" (giữ "tiếng Anh", "Anh-Mỹ", "Anh-Anh", "Tiếng Anh")
const chu = '(?<![\\p{L}-])';
thay(new RegExp(chu + 'anh(?![\\p{L}-])', 'gu'), 'bạn');
thay(new RegExp('(?<!iếng )' + chu + 'Anh(?![\\p{L}-])', 'gu'), 'Bạn');

// Gọi là bài tập
thay(/Trò chơi/g, 'Bài tập');
thay(/Mỗi trò /g, 'Mỗi bài ');
thay(/(?<!\p{L})trò(?!\p{L})/gu, 'bài');
thay(/Nếu đang mở trong Claude thì micro bị chặn, bạn dùng bản trên GitHub để ghi âm\./, '');
thay('Bạn mở bản trên GitHub bằng', 'Bạn mở trang bằng');
thay(' Trong ứng dụng Claude trên máy tính, phần này không chạy được; bạn mở trang trong trình duyệt.', '');
thay(' và trong ứng dụng Claude trên máy tính', '');

thay('</main>', '<section id="ket-qua"></section>\n</main>');
thay('</body></html>', '<script src="thu.js"></script></body></html>');
writeFileSync(dich, t.replace('<!DOCTYPE html>', '<!DOCTYPE html>\n<!-- Tệp tạo tự động bằng cong-cu/tao-ban-dung-thu.mjs, đừng sửa tay. -->'));
console.log('Đã tạo phat-am/dung-thu/index.html');
