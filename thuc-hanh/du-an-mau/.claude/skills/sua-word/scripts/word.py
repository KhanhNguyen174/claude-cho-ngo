#!/usr/bin/env python3
"""Xem và sửa file Word bằng Track Changes thật. Chỉ dùng thư viện có sẵn của Python.

  python3 word.py xem  bai.docx
  python3 word.py sua  bai.docx sua.json bai-moi.docx [--tac-gia "Claude"]

sua.json: [{"doan": 5, "cu": "chữ cũ", "moi": "chữ mới"}, ...]
"doan" là số thứ tự do lệnh xem in ra. Lệnh sửa không bao giờ ghi đè file có sẵn.
Khi có một chỗ sửa không khớp, lệnh báo lỗi và không tạo file."""
import json, sys, zipfile
from datetime import datetime, timezone
from pathlib import Path
from xml.dom import minidom

XML = "word/document.xml"

def con(n, ten):
    return [c for c in n.childNodes if c.nodeName == ten]

def mo(duong):
    with zipfile.ZipFile(duong) as z:
        return minidom.parseString(z.read(XML))

def chu(run):
    return "".join(t.firstChild.data if t.firstChild else "" for t in con(run, "w:t"))

def cum_run(p):
    """Các cụm run chữ thường nằm liền nhau. Gặp liên kết, ảnh, ngắt dòng, chỗ sửa cũ thì sang cụm mới."""
    cum = [[]]
    for n in p.childNodes:
        if n.nodeType != 1 or n.nodeName in ("w:pPr", "w:proofErr", "w:bookmarkStart", "w:bookmarkEnd"): continue
        if n.nodeName == "w:r" and con(n, "w:t") and all(c.nodeName in ("w:rPr", "w:t") for c in n.childNodes if c.nodeType == 1):
            cum[-1].append(n)
        else: cum.append([])
    return [c for c in cum if c]

def doan_van(doc):
    return doc.getElementsByTagName("w:p")

def tao_run(doc, mau, noi_dung, the="w:t"):
    r = doc.createElement("w:r")
    for pr in con(mau, "w:rPr"): r.appendChild(pr.cloneNode(True))
    t = doc.createElement(the); t.setAttribute("xml:space", "preserve")
    t.appendChild(doc.createTextNode(noi_dung)); r.appendChild(t)
    return r

def sua_doan(doc, p, cu, moi, thuoc_tinh):
    if not cu or cu == moi: raise ValueError("cần có chữ cũ, và chữ mới phải khác chữ cũ")
    cum = cum_run(p); lan = sum("".join(map(chu, c)).count(cu) for c in cum)
    if lan != 1: raise ValueError(f"tìm thấy {lan} lần (cần đúng 1 lần)")
    ds = next(c for c in cum if cu in "".join(map(chu, c))); day_du = "".join(map(chu, ds))
    dau = day_du.index(cu); cuoi = dau + len(cu); vi_tri = 0; chen = False
    for r in ds:
        s = chu(r); a, b = vi_tri, vi_tri + len(s); vi_tri = b
        if b <= dau or a >= cuoi: continue
        i, j = max(dau - a, 0), min(cuoi - a, len(s)); moi_nodes = []
        if s[:i]: moi_nodes.append(tao_run(doc, r, s[:i]))
        xoa = doc.createElement("w:del"); thuoc_tinh(xoa)
        xoa.appendChild(tao_run(doc, r, s[i:j], "w:delText")); moi_nodes.append(xoa)
        if not chen and moi:
            them = doc.createElement("w:ins"); thuoc_tinh(them)
            them.appendChild(tao_run(doc, r, moi)); moi_nodes.append(them)
        chen = True
        if s[j:]: moi_nodes.append(tao_run(doc, r, s[j:]))
        for n in moi_nodes: p.insertBefore(n, r)
        p.removeChild(r)

def xem(duong):
    for i, p in enumerate(doan_van(mo(duong)), 1):
        s = "".join(t.firstChild.data for t in p.getElementsByTagName("w:t") if t.firstChild)
        if s.strip(): print(f"[{i}] {s}")

def sua(vao, danh_sach, ra, tac_gia):
    if Path(ra).exists(): sys.exit(f"DỪNG: {ra} đã có. Hãy chọn tên file mới.")
    doc = mo(vao); ps = doan_van(doc); loi = []
    cu_id = [n.getAttribute("w:id") for n in doc.getElementsByTagName("*") if n.hasAttribute("w:id")]
    so = [max([int(x) for x in cu_id if x.isdigit()] + [900000])]; ngay = datetime.now(timezone.utc).strftime("%Y-%m-%dT%H:%M:%SZ")
    def thuoc_tinh(n):
        so[0] += 1
        for k, v in (("w:id", str(so[0])), ("w:author", tac_gia), ("w:date", ngay)): n.setAttribute(k, v)
    ds = json.loads(Path(danh_sach).read_text(encoding="utf-8"))
    for x in ds:
        try:
            if not 1 <= x["doan"] <= len(ps): raise ValueError("không có đoạn này")
            sua_doan(doc, ps[x["doan"] - 1], x["cu"], x["moi"], thuoc_tinh)
        except ValueError as e:
            loi.append(f"- đoạn {x['doan']}, \"{x['cu'][:50]}\": {e}")
    if loi: sys.exit("CHƯA TẠO FILE. Các chỗ không khớp:\n" + "\n".join(loi))
    with zipfile.ZipFile(vao) as z, zipfile.ZipFile(ra, "w", zipfile.ZIP_DEFLATED) as m:
        for i in z.infolist():
            m.writestr(i, doc.toxml(encoding="UTF-8") if i.filename == XML else z.read(i.filename))
    print(f"Đã tạo {ra} với {len(ds)} chỗ sửa. Mở bằng Word, vào Review để Accept hoặc Reject.")

if __name__ == "__main__":
    if hasattr(sys.stdout, "reconfigure"):
        sys.stdout.reconfigure(encoding="utf-8"); sys.stderr.reconfigure(encoding="utf-8")
    a = sys.argv[1:]; tg = "Claude"
    if "--tac-gia" in a: i = a.index("--tac-gia"); tg = a[i + 1]; del a[i:i + 2]
    if len(a) == 2 and a[0] == "xem": xem(a[1])
    elif len(a) == 4 and a[0] == "sua": sua(a[1], a[2], a[3], tg)
    else: sys.exit(__doc__)
