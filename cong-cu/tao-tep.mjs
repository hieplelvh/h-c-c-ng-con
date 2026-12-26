/* Tạo lại tep.json: danh sách tệp app tải sẵn để học khi mất mạng.
 * Chạy ở thư mục gốc mỗi khi thêm hoặc sửa bài, hình, nhạc: node cong-cu/tao-tep.mjs
 */
import { execFileSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { existsSync, readFileSync, writeFileSync } from 'node:fs';

const bo = /^(server|cong-cu)\/|\.md$|^\.|^(sw\.js|tep\.json)$/;
const ds = execFileSync('git', ['ls-files', '-z', '--cached', '--others', '--exclude-standard'], { encoding: 'utf8' })
  .split('\0').filter(p => p && !bo.test(p) && existsSync(p)).sort();
const kq = Object.fromEntries(ds.map(p => [p.replace(/(^|\/)index\.html$/, '$1'), createHash('sha1').update(readFileSync(p)).digest('hex').slice(0, 10)]));
writeFileSync('tep.json', JSON.stringify(kq, null, 1) + '\n');
console.log(`tep.json: ${ds.length} tệp`);
