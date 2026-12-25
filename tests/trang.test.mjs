import test from 'node:test';
import assert from 'node:assert/strict';
import { execFileSync, spawnSync } from 'node:child_process';
import { cpSync, existsSync, mkdtempSync, readFileSync, readdirSync, symlinkSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const goc = fileURLToPath(new URL('..', import.meta.url)), mau = join(goc, 'thuc-hanh/du-an-mau');
const word = join(mau, '.claude/skills/sua-word/scripts/word.py'), goc_word = join(mau, '01-ban-goc/bao-cao-tien-do-quy3.docx');
const trang = ['index.html', ...['co-ban', 'day-du'].flatMap((k) => readdirSync(join(goc, k)).map((f) => join(k, f)))];

test('mọi liên kết nội bộ và mục neo đều tồn tại', () => {
  for (const t of trang) {
    const h = readFileSync(join(goc, t), 'utf8');
    for (const [, u] of h.matchAll(/(?:href|src)="([^"]+)"/g)) {
      if (/^https:/.test(u)) continue;
      const [f, neo] = u.split('#'), dich = f ? resolve(goc, dirname(t), f) : join(goc, t);
      assert.ok(existsSync(dich), `${t} -> ${u}`);
      if (neo) assert.match(readFileSync(dich, 'utf8'), new RegExp(`id="${neo}"`), `${t} -> #${neo}`);
    }
    const id = [...h.matchAll(/ id="([^"]+)"/g)].map((m) => m[1]);
    assert.equal(new Set(id).size, id.length, `trùng id ở ${t}`);
  }
});
test('trang không tải gì từ máy chủ khác', () => {
  for (const t of trang) assert.doesNotMatch(readFileSync(join(goc, t), 'utf8'), /<(script|link|img)[^>]+(src|href)="https?:/, t);
});
test('trang chủ có hai nút chọn khoá', () => {
  const h = readFileSync(join(goc, 'index.html'), 'utf8');
  assert.match(h, /Bạn có biết code không\?/); assert.match(h, /data-khoa="co-ban"/); assert.match(h, /data-khoa="day-du"/);
});
test('khoá Cơ bản không yêu cầu terminal', () => {
  for (const f of readdirSync(join(goc, 'noi-dung/co-ban'))) assert.doesNotMatch(readFileSync(join(goc, 'noi-dung/co-ban', f), 'utf8'), /```bash|terminal|hook|MCP/i, f);
});
test('đường dẫn dự án mẫu nhắc trong bài đều có thật', () => {
  for (const f of readdirSync(join(goc, 'noi-dung/day-du'))) for (const [, p] of readFileSync(join(goc, 'noi-dung/day-du', f), 'utf8').matchAll(/(01-ban-goc\/[\w-]+\.(?:docx|xlsx|pdf))/g))
    if (!/thu\.txt/.test(p)) assert.ok(existsSync(join(mau, p)), `${f}: ${p}`);
});
test('word.py tạo Track Changes, không ghi đè, báo lỗi khi không khớp', () => {
  const d = mkdtempSync(join(tmpdir(), 'w-')), py = (...a) => spawnSync('python3', [word, ...a], { encoding: 'utf8' });
  const doan = +py('xem', goc_word).stdout.match(/\[(\d+)\] .*chia sẽ/)[1];
  writeFileSync(join(d, 's.json'), JSON.stringify([{ doan, cu: 'chia sẽ', moi: 'chia sẻ' }]));
  assert.equal(py('sua', goc_word, join(d, 's.json'), join(d, 'ra.docx')).status, 0);
  const x = execFileSync('unzip', ['-p', join(d, 'ra.docx'), 'word/document.xml'], { encoding: 'utf8' });
  assert.match(x, /<w:delText[^>]*>chia sẽ</); assert.match(x, /<w:ins [^>]*>.*?chia sẻ/);
  assert.notEqual(py('sua', goc_word, join(d, 's.json'), join(d, 'ra.docx')).status, 0);
  writeFileSync(join(d, 's.json'), JSON.stringify([{ doan, cu: 'không có chữ này', moi: 'x' }]));
  assert.notEqual(py('sua', goc_word, join(d, 's.json'), join(d, 'ra2.docx')).status, 0);
  assert.ok(!existsSync(join(d, 'ra2.docx')));
  writeFileSync(join(d, 's.json'), JSON.stringify([{ doan, cu: '', moi: 'x' }]));
  assert.notEqual(py('sua', goc_word, join(d, 's.json'), join(d, 'ra3.docx')).status, 0);
  // Sửa tiếp trên bản đã có Track Changes: mã chỗ sửa không trùng nhau.
  writeFileSync(join(d, 's.json'), JSON.stringify([{ doan, cu: 'sử lý', moi: 'xử lý' }]));
  assert.equal(py('sua', join(d, 'ra.docx'), join(d, 's.json'), join(d, 'ra4.docx')).status, 0);
  const y = execFileSync('unzip', ['-p', join(d, 'ra4.docx'), 'word/document.xml'], { encoding: 'utf8' });
  const id = [...y.matchAll(/<w:(?:ins|del) w:id="(\d+)"/g)].map((m) => m[1]);
  assert.equal(id.length, 4); assert.equal(new Set(id).size, 4);
  // "chia sẽ rằng" nằm vắt qua chỗ đã sửa nên không được khớp.
  writeFileSync(join(d, 's.json'), JSON.stringify([{ doan, cu: 'tham gia  rằng', moi: 'x' }]));
  assert.notEqual(py('sua', join(d, 'ra.docx'), join(d, 's.json'), join(d, 'ra5.docx')).status, 0);
});
test('hook khoá bản gốc', () => {
  const d = join(mkdtempSync(join(tmpdir(), 'du an-')), 'mau'); cpSync(mau, d, { recursive: true });
  symlinkSync(join(d, '01-ban-goc/thang-cham.docx'), join(d, '02-dang-lam/lk.docx'));
  const W = '.claude/skills/sua-word/scripts/word.py';
  const chay = (tool_name, tool_input) => spawnSync('python3', [join(d, '.claude/hooks/khoa-ban-goc.py')], { input: JSON.stringify({ tool_name, tool_input, cwd: d }) }).status;
  const b = (command) => chay('Bash', { command });
  assert.equal(chay('Edit', { file_path: join(d, '01-ban-goc/a.md') }), 2); assert.equal(chay('Read', { file_path: '/x/01-ban-goc/a.md' }), 0);
  for (const c of ['touch 01-ban-goc/a', 'rm 01-ban-goc/a', 'mv 01-ban-goc/a b', 'cp b 01-ban-goc/a', 'cat b > 01-ban-goc/a', 'ls 01-ban-goc; rm 01-ban-goc/a', 'ls 01-ban-goc\nrm 01-ban-goc/a', `python3 ${W} xem a && rm 01-ban-goc/a`, `python3 ${W} xem "$(rm 01-ban-goc/a)"`, `python3 ${W} xem "01-ban-goc/\${x:=a}"`, `python3 ${W} sua a s 01-ban-goc/b`, 'python3 khac.py xem 01-ban-goc/word.py', 'python3 -c xem 01-ban-goc/word.py', 'rm 01-ban-*/a', 'rm 01-b\\an-goc/a', 'rm 01-b"a"n-goc/a', `python3 02-dang-lam/skills/sua-word/scripts/word.py xem 01-ban-goc/a`, 'cp 01-ban-goc/a.docx 02-dang-lam/lk.docx', 'pdftotext -layout 01-ban-goc/a.pdf 01-ban-goc/b -', 'markitdown 01-ban-goc/a -o 01-ban-goc/b']) assert.equal(b(c), 2, c);
  for (const c of ['ls 01-ban-goc', 'cp 01-ban-goc/a 02-dang-lam/b', `python3 "${W}" xem "01-ban-goc/a.docx"`, `python3 "${d}/${W}" sua "01-ban-goc/a.docx" 02-dang-lam/s.json "02-dang-lam/a_v2.docx"`, 'pdftotext -layout 01-ban-goc/a.pdf -', 'markitdown "01-ban-goc/a b.docx"', 'rm 02-dang-lam/a']) assert.equal(b(c), 0, c);
});
