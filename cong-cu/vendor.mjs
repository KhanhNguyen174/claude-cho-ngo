// Chép phông chữ tự lưu trữ từ node_modules vào fonts/. Chạy sau npm install.
import { cpSync, mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
const goc = fileURLToPath(new URL('..', import.meta.url)), ra = join(goc, 'fonts');
const BO = ['latin', 'latin-ext', 'vietnamese'];
const phong = [['@fontsource-variable/phudu', ['index.css']], ['@fontsource/be-vietnam-pro', ['400.css', '400-italic.css', '600.css', '700.css']]];
rmSync(ra, { recursive: true, force: true }); mkdirSync(ra, { recursive: true });
let css = '/* Tạo bởi cong-cu/vendor.mjs từ các gói @fontsource (giấy phép SIL OFL 1.1). */\n';
for (const [goi, ds] of phong) {
  const tu = join(goc, 'node_modules', goi);
  for (const f of ds) for (const khoi of readFileSync(join(tu, f), 'utf8').split(/(?=\/\* )/)) {
    const ten = khoi.match(/\/\* (\S+) \*\//)?.[1];
    if (!ten || !BO.some((b) => ten.includes(`-${b}-`))) continue;
    const file = khoi.match(/files\/([^)'"]+\.woff2)/)[1];
    cpSync(join(tu, 'files', file), join(ra, file));
    css += khoi.replace(/url\(\.\/files\//g, 'url(./').replace(/,\s*url\([^)]+\.woff\)\s*format\(['"]woff['"]\)/g, '').trimEnd() + '\n';
  }
  cpSync(join(tu, 'LICENSE'), join(ra, `LICENSE-${goi.split('/')[1]}.txt`));
}
writeFileSync(join(ra, 'fonts.css'), css);
