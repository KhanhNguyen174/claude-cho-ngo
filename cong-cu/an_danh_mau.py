"""Tạo bản đã ẩn danh của biên bản phỏng vấn mẫu. Chạy: uv run --with python-docx cong-cu/an_danh_mau.py"""
from docx import Document
from pathlib import Path
g = Path(__file__).resolve().parent.parent
d = Document()
for i, x in enumerate(["Tài liệu hư cấu dùng để thực hành. Bản đã ẩn danh.", "Biên bản phỏng vấn, mã HGD-07",
  "Thời gian: quý III năm 2026. Địa điểm: một xã trong vùng dự án.",
  "Người trả lời: phụ nữ, 40 đến 49 tuổi, đã tham gia tập huấn.",
  "Hỏi: Sau buổi tập huấn, gia đình mình xử lý nước uống thế nào?",
  "Trả lời: Trước đây nhà tôi lấy nước khe về là dùng luôn. Giờ thì đun sôi, nhưng hôm nào đi nương về muộn thì vẫn quên.",
  "Hỏi: Điều gì làm gia đình khó duy trì việc này?",
  "Trả lời: Tốn củi, tốn công. [Lược một câu về sức khỏe của người thân.] Người lớn thì có lúc bỏ qua.",
  "Hỏi: Người trả lời có góp ý gì cho buổi tập huấn?",
  "Trả lời: Nên làm vào buổi tối. Nhiều nhà bận mùa nên không đi được."]):
    d.add_heading(x, 1) if i == 1 else d.add_paragraph(x)
d.save(g / "tai-ve/phong-van-ho-07_da-an-danh.docx")
