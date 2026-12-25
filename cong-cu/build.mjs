// noi-dung/*.md -> trang HTML tĩnh, tai-ve/ và bo-thuc-hanh.zip. Chạy: npm run build
import { cpSync, existsSync, mkdirSync, mkdtempSync, readFileSync, readdirSync, rmSync, writeFileSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import MarkdownIt from 'markdown-it';

const goc = fileURLToPath(new URL('..', import.meta.url));
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
const bo_dau = (s) => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/g, 'd').replace(/Đ/g, 'D').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

const KHOA = {
  'co-ban': { ten: 'Khoá Cơ bản', cho: 'Cho người không biết code',
    gay: ['Làm quen', 'Thư mục', 'Giao việc', 'Sửa Word', 'Đọc bài', 'Chấm bài', 'Viết báo cáo', 'An toàn'],
    phu: { 'tra-nhanh': 'Tra nhanh' },
    mo: 'Tám bài ngắn, mỗi bài làm xong một việc. Chỉ cần ứng dụng Claude và Word. Không có dòng code nào.' },
  'day-du': { ten: 'Khoá Đầy đủ', cho: 'Cho người biết code hoặc sẵn sàng học',
    gay: ['Cách làm việc', 'Thư mục dự án', 'CLAUDE.md', 'Word, Excel, PDF', 'Quay lại', 'Skill', 'Tổng quan', 'Chấm bài', 'Viết', 'Tác nhân con', 'Kết nối', 'Quyền và hook', 'Hàng loạt', 'Chia sẻ', 'Tốt nghiệp'],
    phu: { 'doi-chieu': 'Đối chiếu khoá gốc' },
    mo: 'Mười lăm bài, từ mở thư mục đầu tiên đến đóng gói cách làm cho cả nhóm. Không cần biết lập trình trước, nhưng sẽ gõ lệnh.' },
};

function doc(file) {
  const t = readFileSync(file, 'utf8'), m = t.match(/^---\n([\s\S]*?)\n---\n([\s\S]*)$/);
  if (!m) throw new Error(`Thiếu phần đầu: ${file}`);
  return { ...Object.fromEntries(m[1].split('\n').map((l) => [l.slice(0, l.indexOf(':')).trim(), l.slice(l.indexOf(':') + 1).trim()])), than: m[2] };
}

const nut_chep = (nhan) => `<button class="chep" type="button">${nhan}</button>`;
function hoi(t) {
  const d = t.trim().split('\n'), lay = (k) => d.filter((l) => l.startsWith(k)).map((l) => md.renderInline(l.slice(2)));
  const chon = d.filter((l) => /^[-+] /.test(l));
  if (chon.filter((l) => l[0] === '+').length !== 1) throw new Error(`Câu hỏi cần đúng một đáp án: ${d[0]}`);
  return `<section class="hoi" aria-label="Câu hỏi tự kiểm tra"><h2>Tự kiểm tra</h2><p class="cau">${lay('? ')[0]}</p><div class="chon">${chon.map((l) => `<button type="button" data-d="${l[0] === '+' ? 1 : 0}">${md.renderInline(l.slice(2))}</button>`).join('')}</div><p class="giai" role="status" hidden><b></b> ${lay('> ')[0]}</p></section>`;
}
const md = new MarkdownIt({ html: true, linkify: false });
md.renderer.rules.fence = (tk, i) => {
  const { info, content } = tk[i], c = esc(content.trimEnd());
  if (info === 'hoi') return hoi(content);
  if (info === 'cau') return `<div class="giay"><p class="noi">${c}</p>${nut_chep('Chép câu này')}</div>`;
  if (info === 'cay') return `<pre class="cay" tabindex="0">${c}</pre>`;
  return `<div class="ma"><pre tabindex="0"><code>${c}</code></pre>${nut_chep('Chép')}</div>`;
};
md.renderer.rules.heading_open = (tk, i) => `<${tk[i].tag} id="${bo_dau(tk[i + 1].content)}">`;
md.renderer.rules.table_open = () => '<table class="xep">';
// Nhãn cột cho từng ô, để bảng xếp dọc được trên điện thoại.
md.core.ruler.push('nhan_cot', (s) => {
  let cot = [], n = 0, dau = false;
  s.tokens.forEach((t, i) => {
    if (t.type === 'thead_open') { cot = []; dau = true; } else if (t.type === 'thead_close') dau = false;
    else if (t.type === 'tr_open') n = 0;
    else if (t.type === 'th_open') cot.push(s.tokens[i + 1].content.replace(/[*`]/g, ''));
    else if (t.type === 'td_open') t.attrSet('data-l', cot[n++] || '');
  });
});
function ve(than, khoa, slug) {
  let h = md.render(than), k = 0;
  h = h.replace(/<blockquote>\s*<p><strong>Cẩn thận:<\/strong>/g, '<blockquote class="can-than"><p><strong>Cẩn thận:</strong>');
  h = h.replace(/<li>\[ \] ([\s\S]*?)<\/li>/g, (_, x) => `<li class="viec"><label><input type="checkbox" id="v-${khoa}-${slug}-${++k}"> <span>${x}</span></label></li>`);
  return h.replace(/<a href="(https:[^"]+)"/g, '<a href="$1" rel="noopener"');
}

const ICON = { trang: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M19.5 14.5A7.5 7.5 0 0 1 9.5 4.5a7.5 7.5 0 1 0 10 10z"/></svg>' };
function khung({ tieu, mota, goc: g, khoa, than, lop = '' }) {
  const K = khoa && KHOA[khoa];
  return `<!DOCTYPE html>
<html lang="vi">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(tieu)}</title>
<meta name="description" content="${esc(mota)}">
<meta name="robots" content="noindex, nofollow">
<meta name="color-scheme" content="light dark">
<script>(function(d){try{var t=localStorage.getItem('ngo.nen'),c=localStorage.getItem('ngo.co')}catch(e){}if(t)d.dataset.theme=t;if(c)d.dataset.co=c})(document.documentElement)</script>
<link rel="stylesheet" href="${g}fonts/fonts.css">
<link rel="stylesheet" href="${g}css/trang.css">
<link rel="icon" href="${g}css/bia.svg" type="image/svg+xml">
<script defer src="${g}js/trang.js"></script>
</head>
<body class="${khoa || 'chu'} ${lop}">
<a class="nhay" href="#chinh">Bỏ qua tới nội dung</a>
<header class="dau"><a class="hieu" href="${g}index.html">Claude cho người làm NGO</a>${K ? `<a class="ve-khoa" href="index.html">${K.ten}</a>` : ''}<span class="day"></span>
<button type="button" id="co" aria-label="Đổi cỡ chữ">A+</button><button type="button" id="nen" aria-label="Đổi nền sáng hoặc tối">${ICON.trang}</button></header>
<main id="chinh">${than}</main>
<footer><p>Phỏng theo <a href="https://github.com/luongnv89/claude-howto" rel="noopener">claude-howto</a> của luongnv89, giấy phép MIT. Tổ chức, nhân vật và số liệu trong bài thực hành đều hư cấu.</p><p>Trang này không phải sản phẩm của Anthropic.</p></footer>
</body>
</html>
`;
}

const bai = {};
for (const k of Object.keys(KHOA)) {
  bai[k] = readdirSync(join(goc, 'noi-dung', k)).filter((f) => /^\d\d-.*\.md$/.test(f)).sort()
    .map((f, i) => ({ ...doc(join(goc, 'noi-dung', k, f)), slug: f.slice(0, -3), so: i + 1, gay: KHOA[k].gay[i] }));
  if (bai[k].length !== KHOA[k].gay.length) throw new Error(`Số gáy không khớp số bài ở ${k}`);
}
const gay = (b, the, i) => `<${the[0]} class="gay" style="--i:${i}"><span class="so">${b.so}</span><span class="nhan">${esc(b.gay)}</span><i></i></${the[1]}>`;
const ke = (k, lk) => `<div class="ke"${lk ? '' : ' aria-hidden="true"'}>${bai[k].map((b, i) => gay(b, lk ? [`a href="${b.slug}.html" data-bai="${k}/${b.slug}" aria-label="Bài ${b.so}: ${esc(b.ten)}"`, 'a'] : ['span', 'span'], i)).join('')}</div>`;
const gio = (k) => { const p = bai[k].reduce((s, b) => s + +b.phut, 0); return p < 240 ? `khoảng ${Math.round(p / 60)} giờ` : `khoảng ${Math.round(p / 60)} giờ`; };

// Trang chủ
const VIEC = [['Sắp xếp thư mục', 2, 2], ['Sửa file Word', 4, 4], ['Đọc bài nghiên cứu', 5, 7], ['Chấm đề cương, chấm bài', 6, 8], ['Viết văn nghiên cứu', 7, 9], ['Viết báo cáo', 7, 9], ['Bảo mật thông tin', 8, 12]];
const o = (k, n) => `<a href="${k}/${bai[k][n - 1].slug}.html">Bài ${n}<span>: ${esc(bai[k][n - 1].gay)}</span></a>`;
writeFileSync(join(goc, 'index.html'), khung({ tieu: 'Claude cho người làm NGO', mota: 'Giáo trình tiếng Việt: dùng Claude để sửa Word, đọc và chấm bài nghiên cứu, viết báo cáo. Hai khoá, có và không có code.', goc: '', than: `
<section class="cua"><div class="hoi-dau"><h1>Bạn có biết code không?</h1><p>Chọn một kệ để vào học cách dùng Claude cho việc sửa Word, đọc và chấm bài nghiên cứu, viết báo cáo.</p></div>
<a class="kho vang" href="co-ban/index.html" data-khoa="co-ban">${ke('co-ban')}<span class="chu-kho"><strong class="nut">Không, tôi chỉ dùng Word</strong><span>${bai['co-ban'].length} bài, ${gio('co-ban')}. Cần gì học nấy, không có dòng code nào.</span><em class="tiep" hidden></em></span></a>
<a class="kho xanh" href="day-du/index.html" data-khoa="day-du">${ke('day-du')}<span class="chu-kho"><strong class="nut">Có, hoặc tôi muốn học hết</strong><span>${bai['day-du'].length} bài, ${gio('day-du')}. Đủ cả skill, tác nhân con, hook và chạy hàng loạt.</span><em class="tiep" hidden></em></span></a></section>
<section class="tim"><h2>Đang cần làm việc gì?</h2><p>Vào thẳng bài đó, không cần học lần lượt.</p>
<table class="viec-bang"><thead><tr><th>Việc</th><th>Không code</th><th>Học đầy đủ</th></tr></thead><tbody>${VIEC.map(([v, a, b]) => `<tr><th scope="row">${v}</th><td>${o('co-ban', a)}</td><td>${o('day-du', b)}</td></tr>`).join('')}</tbody></table></section>
<section class="kit"><div><h2>Học trên file thật, có lỗi cài sẵn</h2><p>Bộ thực hành gồm báo cáo Word, bảng Excel, đề cương, bài nghiên cứu, thang chấm và biên bản phỏng vấn của một dự án hư cấu. Trong đó có số cộng sai, kết luận nói quá và một câu gài bẫy công cụ AI. Bạn xem Claude tìm được bao nhiêu, rồi so với đáp án.</p></div><a class="nut" href="tai-ve/bo-thuc-hanh.zip" download>Tải bộ thực hành</a></section>` }));

// Trang khoá và trang bài
for (const [k, K] of Object.entries(KHOA)) {
  const ds = bai[k], thu_muc = join(goc, k);
  rmSync(thu_muc, { recursive: true, force: true }); mkdirSync(thu_muc, { recursive: true });
  const kia = k === 'co-ban' ? 'day-du' : 'co-ban';
  const nhom = [...new Set(ds.map((b) => b.phan || ''))];
  writeFileSync(join(thu_muc, 'index.html'), khung({ tieu: K.ten, mota: K.mo, goc: '../', khoa: k, lop: 'muc-luc', than: `
<section class="bang"><div><h1>${K.ten}</h1><p>${K.mo}</p></div>${ke(k, true)}</section>
<div class="danh-sach">${nhom.map((n) => `${n ? `<h2>${n}</h2>` : ''}<ol>${ds.filter((b) => (b.phan || '') === n).map((b) => `<li value="${b.so}"><a href="${b.slug}.html" data-bai="${k}/${b.slug}"><b class="so">${b.so}</b><span><strong>${esc(b.ten)}</strong><span>${esc(b.xong)}</span></span><small>${b.phut} phút</small></a></li>`).join('')}</ol>`).join('')}
<p class="them">${Object.entries(K.phu).map(([s, t]) => `<a class="nut" href="${s}.html">${t}</a>`).join('')}<a href="../${kia}/index.html">Chuyển sang ${KHOA[kia].ten}</a></p></div>` }));

  ds.forEach((b, i) => {
    const h2 = [...b.than.matchAll(/^## (.+)$/gm)].map((m) => m[1]);
    const tep = (b.tep || '').split(',').map((s) => s.trim()).filter(Boolean);
    const truoc = ds[i - 1], sau = ds[i + 1];
    writeFileSync(join(thu_muc, `${b.slug}.html`), khung({ tieu: `${b.so}. ${b.ten}`, mota: b.xong, goc: '../', khoa: k, lop: 'bai', than: `
<div class="bang"><div><p class="vi-tri">Bài ${b.so} trên ${ds.length}, ${b.phut} phút</p><h1>${esc(b.ten)}</h1><p><b>Học xong:</b> ${esc(b.xong)}.</p></div></div>
<div class="hai-cot"><nav class="muc" aria-label="Trong bài này"><h2>Trong bài này</h2><ul>${h2.map((t) => `<li><a href="#${bo_dau(t)}">${md.renderInline(t)}</a></li>`).join('')}</ul></nav>
<article data-trang="${k}/${b.slug}">${tep.length ? `<div class="tep"><h2>File thực hành</h2><ul>${tep.map((t) => `<li><a href="../tai-ve/${t}" download>${t}</a></li>`).join('')}</ul></div>` : ''}
${ve(b.than, k, b.slug)}
<div class="xong"><button type="button" class="nut" id="da-xong" aria-pressed="false">Đánh dấu đã học xong</button></div>
<nav class="lien" aria-label="Bài trước và bài sau">${truoc ? `<a href="${truoc.slug}.html"><small>Bài trước</small>${esc(truoc.ten)}</a>` : '<span></span>'}${sau ? `<a href="${sau.slug}.html"><small>Bài tiếp theo</small>${esc(sau.ten)}</a>` : `<a href="index.html"><small>Hết khoá</small>Về ${K.ten}</a>`}</nav></article></div>` }));
  });
  for (const s of Object.keys(K.phu)) {
    const b = doc(join(goc, 'noi-dung', k, `${s}.md`));
    writeFileSync(join(thu_muc, `${s}.html`), khung({ tieu: b.ten, mota: b.xong, goc: '../', khoa: k, lop: 'bai', than: `<div class="bang"><div><h1>${esc(b.ten)}</h1><p>${esc(b.xong)}.</p></div></div><div class="hai-cot"><nav class="muc" aria-label="Trong trang này"><h2>Trong trang này</h2><ul>${[...b.than.matchAll(/^## (.+)$/gm)].map((m) => `<li><a href="#${bo_dau(m[1])}">${m[1]}</a></li>`).join('')}</ul></nav><article>${ve(b.than, k, s)}</article></div>` }));
  }
}
// GitHub Pages phục vụ 404 ở mọi độ sâu, nên trang này dùng đường dẫn tuyệt đối của repo.
const REPO = '/claude-cho-ngo/';
writeFileSync(join(goc, '404.html'), khung({ tieu: 'Không tìm thấy trang', mota: 'Trang không tồn tại', goc: REPO, lop: 'bai', than: `<div class="bang"><div><h1>Không tìm thấy trang này</h1><p>Đường dẫn có thể đã đổi. <a href="${REPO}index.html">Về trang chọn khoá</a></p></div></div>` }));

// File tải về
const mau = join(goc, 'thuc-hanh/du-an-mau/01-ban-goc'), tai = join(goc, 'tai-ve');
mkdirSync(tai, { recursive: true });
for (const f of readdirSync(mau).filter((f) => !f.startsWith('.'))) cpSync(join(mau, f), join(tai, f));
if (!existsSync(join(tai, 'phong-van-ho-07_da-an-danh.docx'))) throw new Error('Thiếu bản ẩn danh: chạy cong-cu/an_danh_mau.py');
const tam = mkdtempSync(join(tmpdir(), 'bo-')), bo = join(tam, 'bo-thuc-hanh');
const loc = (s) => !/\.DS_Store|__pycache__/.test(s);
cpSync(join(goc, 'thuc-hanh'), bo, { recursive: true, filter: loc });
for (const k of Object.keys(KHOA)) cpSync(join(goc, 'noi-dung', k), join(bo, 'du-an-mau/bai-hoc', k), { recursive: true, filter: loc });
cpSync(join(goc, 'LICENSE'), join(bo, 'LICENSE'));
const zip = join(tai, 'bo-thuc-hanh.zip'); rmSync(zip, { force: true });
execFileSync('zip', ['-qrX', zip, 'bo-thuc-hanh'], { cwd: tam }); rmSync(tam, { recursive: true });
console.log(`build: ${bai['co-ban'].length} + ${bai['day-du'].length} bài`);
