#!/usr/bin/env python3
"""Hook PreToolUse: chặn lệnh có thể ghi, xoá hoặc di chuyển file trong 01-ban-goc.
Mã thoát 2 nghĩa là chặn. Đây là lưới an toàn, không phải ổ khoá: hook chỉ đọc được chữ trong lệnh,
nên lệnh đi vòng vẫn có thể lọt. Luôn giữ bản sao ở nơi khác."""
import json, re, sys
from pathlib import Path

if hasattr(sys.stderr, "reconfigure"): sys.stderr.reconfigure(encoding="utf-8")
DU_AN = Path(__file__).resolve().parents[2]
GOC = DU_AN / "01-ban-goc"
WORD = DU_AN / ".claude/skills/sua-word/scripts/word.py"
v = json.loads(sys.stdin.buffer.read().decode("utf-8")); t = v.get("tool_input", {}); ten = v.get("tool_name")
cwd = Path(v.get("cwd") or DU_AN)

def that(p):
    """Đường dẫn thật, sau khi bỏ dấu nháy và đi theo liên kết tượng trưng."""
    return (cwd / Path(p.strip("\"'")).expanduser()).resolve()

def trong_goc(p):
    p = that(p)
    return p == GOC.resolve() or GOC.resolve() in p.parents

# Các lệnh được phép dù có nhắc tới 01-ban-goc. Mọi lệnh khác nhắc tới thư mục này đều bị chặn.
q = r"""(?:"[^"\n$`\\]*"|'[^'\n]*'|[^\s"';&|<>`$(){}\\*?\[\]]+)"""
CHO_PHEP = [
    rf"(?:python3?|py)\s+(?P<ct>{q})\s+xem\s+{q}",
    rf"(?:python3?|py)\s+(?P<ct>{q})\s+sua\s+{q}\s+{q}\s+(?P<ra>{q})(?:\s+--tac-gia\s+{q})?",
    rf"cp\s+(?:-n\s+)?(?P<vao>{q})\s+(?P<ra>{q})",
    rf"(?:ls|cat|head|tail|wc|file|stat)(?:\s+{q})+",
    rf"markitdown\s+{q}",
    rf"unzip\s+-p\s+{q}(?:\s+{q})?",
    rf"pdftotext\s+-layout\s+{q}\s+-",
]

def duoc_phep(lenh):
    if "\n" in lenh: return False
    for mau in CHO_PHEP:
        m = re.fullmatch(mau, lenh)
        if not m: continue
        g = m.groupdict()
        if g.get("ct") and that(g["ct"]) != WORD.resolve(): return False
        if g.get("ra"):
            dich = that(g["ra"])
            if g.get("vao") and dich.is_dir(): dich = (dich / that(g["vao"]).name).resolve()
            if trong_goc(str(dich)): return False
        return True
    return False

lenh = (t.get("command") or "").strip()
nhac_toi_goc = "01-ban" in re.sub(r"""[\\"'`^]""", "", lenh)
sua_file = ten in ("Edit", "Write", "NotebookEdit") and trong_goc(str(t.get("file_path") or t.get("notebook_path") or "."))

if sua_file or (ten in ("Bash", "PowerShell") and nhac_toi_goc and not duoc_phep(lenh)):
    print("Đã chặn: 01-ban-goc chỉ để đọc. Hãy chép file sang 02-dang-lam bằng lệnh cp rồi làm trên bản đó.", file=sys.stderr)
    sys.exit(2)
