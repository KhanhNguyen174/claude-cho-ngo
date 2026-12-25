---
name: an-danh
description: Thay thông tin nhận dạng người trả lời trong biên bản phỏng vấn, ghi chép thực địa bằng mã. Chỉ chạy khi người dùng gọi.
argument-hint: "[file biên bản]"
disable-model-invocation: true
---

# Ẩn danh biên bản

File: $ARGUMENTS

1. Nhắc người dùng một lần: khi Claude đọc file, nội dung đã được gửi tới dịch vụ AI. Nếu quy định của dự án không cho phép, hãy dừng và che thông tin bằng Word trước.
2. Liệt kê thông tin **trực tiếp** (tên, điện thoại, địa chỉ) và **gián tiếp** (chức vụ, thôn, tuổi, tình trạng sức khỏe, quan hệ gia đình) có thể giúp nhận ra người đó.
3. Đề xuất cách thay: tên thành mã `HGD-07`, tuổi thành nhóm tuổi, thôn bỏ hẳn. Chờ người dùng duyệt.
4. Tạo bản mới trong `02-dang-lam/`. Không ghi bảng nối mã với tên thật vào thư mục dự án.
5. Đọc lại bản mới và nêu những chi tiết vẫn có thể giúp đoán ra người trả lời.
