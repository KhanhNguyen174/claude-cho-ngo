// Chép câu, cỡ chữ, nền, tự kiểm tra và tiến độ. Mọi thứ lưu trong trình duyệt của người học.
{
  const doc = (k) => { try { return localStorage.getItem('ngo.' + k); } catch { return null; } };
  const ghi = (k, v) => { try { v === null ? localStorage.removeItem('ngo.' + k) : localStorage.setItem('ngo.' + k, v); } catch { /* chế độ riêng tư: bỏ qua */ } };
  const R = document.documentElement, $ = (s) => document.querySelector(s), $$ = (s) => document.querySelectorAll(s);

  $('#co').onclick = () => { const l = R.dataset.co !== 'lon'; if (l) R.dataset.co = 'lon'; else delete R.dataset.co; ghi('co', l ? 'lon' : null); };
  $('#nen').onclick = () => { const toi = R.dataset.theme ? R.dataset.theme === 'dark' : matchMedia('(prefers-color-scheme:dark)').matches; ghi('nen', R.dataset.theme = toi ? 'light' : 'dark'); };

  async function chep(chu) {
    try { await navigator.clipboard.writeText(chu); return true; } catch { /* trình duyệt cũ: thử cách dưới */ }
    const t = Object.assign(document.createElement('textarea'), { value: chu }); t.style.cssText = 'position:fixed;opacity:0';
    document.body.append(t); t.select(); let ok = false; try { ok = document.execCommand('copy'); } catch { /* không chép được */ } t.remove(); return ok;
  }
  for (const b of $$('.chep')) {
    const nhan = b.textContent; b.setAttribute('aria-live', 'polite');
    b.onclick = async () => {
      const o = b.previousElementSibling;
      if (await chep(o.textContent)) b.textContent = 'Đã chép';
      else { getSelection().selectAllChildren(o); b.textContent = 'Nhấn Ctrl + C (Mac: ⌘ + C)'; }
      clearTimeout(b.h); b.h = setTimeout(() => { b.textContent = nhan; }, 2500);
    };
  }

  for (const h of $$('.hoi')) {
    const nut = [...h.querySelectorAll('.chon button')], g = h.querySelector('.giai');
    for (const b of nut) b.onclick = () => {
      for (const x of nut) { x.disabled = true; if (x.dataset.d === '1') x.classList.add('dung'); }
      const dung = b.dataset.d === '1'; if (!dung) b.classList.add('sai');
      g.querySelector('b').textContent = dung ? 'Đúng.' : 'Chưa đúng.'; g.hidden = false;
    };
  }
  for (const i of $$('.viec input')) { i.checked = doc(i.id) === '1'; i.onchange = () => ghi(i.id, i.checked ? '1' : null); }

  let xong; try { xong = new Set(JSON.parse(doc('xong')) || []); } catch { xong = new Set(); }
  const bai = $('article[data-trang]')?.dataset.trang, nx = $('#da-xong');
  if (bai) ghi('dang.' + bai.split('/')[0], JSON.stringify({ d: bai, t: $('h1').textContent }));
  if (nx) {
    const ve = () => { const x = xong.has(bai); nx.setAttribute('aria-pressed', x); nx.textContent = x ? 'Đã học xong. Bấm để bỏ đánh dấu' : 'Đánh dấu đã học xong'; };
    nx.onclick = () => { xong.has(bai) ? xong.delete(bai) : xong.add(bai); ghi('xong', JSON.stringify([...xong])); ve(); }; ve();
  }
  for (const a of $$('[data-bai]')) a.classList.toggle('roi', xong.has(a.dataset.bai));
  for (const a of $$('.kho')) {
    let d; try { d = JSON.parse(doc('dang.' + a.dataset.khoa)); } catch { d = null; }
    const n = [...xong].filter((x) => x.startsWith(a.dataset.khoa + '/')).length, t = a.querySelector('.tiep');
    if (d?.t) { t.textContent = `Lần trước: ${d.t}${n ? `. Đã xong ${n} bài.` : ''}`; t.hidden = false; }
  }
}
