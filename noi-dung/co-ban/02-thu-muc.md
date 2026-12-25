---
ten: Sắp xếp thư mục để không lạc file
phut: 20
xong: Có một thư mục công việc gọn, bản gốc được giữ an toàn
---

"Báo cáo cuối.docx", "Báo cáo cuối sửa.docx", "Báo cáo cuối cùng thật.docx". Nếu chính mình còn không biết bản nào mới nhất, Claude cũng không thể biết.

## Bốn ngăn là đủ

Mỗi dự án có một thư mục, bên trong có bốn ngăn:

```cay
Du-an-Nuoc-Lanh
├── 01-ban-goc        file nhận về, không bao giờ sửa
├── 02-dang-lam       bản nháp, bản Claude vừa sửa
├── 03-ban-giao       bản đã duyệt, đã gửi đi
└── 04-tham-khao      mẫu báo cáo, quy định, thang chấm
```

**Quy tắc duy nhất phải nhớ: không ai sửa file trong `01-ban-goc`.** Cần sửa thì chép sang `02-dang-lam`. Khi có trục trặc, bản gốc vẫn còn đó.

## Đặt tên file

Theo thứ tự: nội dung, số phiên bản, ghi chú. Không dấu, dùng gạch ngang.

| Khó tìm | Dễ tìm |
|---|---|
| Báo cáo mới nhất.docx | bao-cao-quy3_v2_chi-Lan-gop-y.docx |
| đề cương sửa(1).docx | de-cuong-nuoc-sach_v3.docx |
| Copy of số liệu.xlsx | so-lieu-tap-huan_2026-09-30.xlsx |

Sửa tiếp thì tăng lên v3, v4. Không dùng chữ "cuối cùng".

## Làm theo

1. Tạo thư mục dự án và bốn ngăn như trên bằng chuột: bấm phải, chọn New rồi Folder.
2. Chọn một dự án **đã kết thúc và không có thông tin nhạy cảm**. Gõ hoặc chép danh sách tên file của nó, rồi dán vào Claude cùng câu dưới đây.

```cau
Đây là danh sách file của một dự án. Hãy xếp chúng vào 4 ngăn: 01-ban-goc, 02-dang-lam, 03-ban-giao, 04-tham-khao. Đề xuất tên mới theo mẫu noi-dung_v1_ghi-chu, không dấu. Trả lời bằng bảng: tên cũ, ngăn, tên mới. File nào không chắc thì hỏi tôi, đừng đoán.

[dán danh sách tên file vào đây]
```

3. Xem bảng, rồi tự chuyển file.

## Cho Claude vào thẳng thư mục

**Phần này không bắt buộc.** Nếu không có người chỉ chỗ bấm, hãy bỏ qua và tiếp tục kéo thả từng file như bài 1.

Trên ứng dụng máy tính, anh chị có thể cho Claude quyền làm việc trong một thư mục, không cần thả từng file. Khi đó Claude có thể đọc, tạo và sửa file trong thư mục ấy. Trước khi dùng, hãy làm đủ ba điều:

1. Chỉ chọn **thư mục của một dự án**. Không chọn cả ổ đĩa, thư mục Documents hay Desktop.
2. Chép sẵn một bản của cả thư mục ra ổ khác.
3. Chọn chế độ **Manual**: Claude sẽ hỏi trước khi làm, anh chị bấm Allow (cho phép) hoặc Deny (từ chối).

```cau
Xem thư mục này và đề xuất cách sắp xếp. Chưa chuyển, chưa đổi tên, chưa xoá file nào. Đưa bảng cho tôi duyệt trước.
```

> **Cẩn thận:** Khi Claude xin phép xoá file, hãy bấm Deny. Tự xoá bằng tay, sau khi đã xem lại.

## Nếu không được

- **Không thấy chỗ chọn thư mục:** ứng dụng thay đổi theo từng gói và từng đợt cập nhật. Cứ kéo thả từng file như bài 1; mọi bài trong khoá này đều làm được theo cách đó.
- **Claude báo không thấy file:** hỏi "Bạn đang thấy những file nào?" để biết có chọn đúng thư mục không.

```hoi
? Sếp gửi một báo cáo cần sửa. Việc đầu tiên là gì?
- Mở ra sửa luôn cho nhanh
+ Lưu vào 01-ban-goc, chép một bản sang 02-dang-lam rồi sửa bản chép
- Đổi tên thành "báo cáo cuối cùng"
> Bản gốc là đường lui. Còn bản gốc thì sửa hỏng bao nhiêu lần cũng làm lại được.
```
