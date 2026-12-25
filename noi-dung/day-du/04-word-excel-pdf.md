---
ten: Word, Excel, PDF trong Claude Code
phan: Nền tảng
phut: 45
xong: Sửa được file Word bằng Track Changes thật và tự kiểm tra bằng Word
tep: bo-thuc-hanh.zip
---

Các khoá Claude Code thường dạy với file code. Với người làm nghiên cứu, phần khó nằm ở ba loại file này.

| Loại | Claude đọc bằng cách | Dễ sai ở đâu |
|---|---|---|
| Word `.docx` | Chạy lệnh lấy chữ ra | Mất định dạng, comment, chú thích nếu không nhắc |
| Excel `.xlsx` | Chạy lệnh đọc từng ô | Ô công thức, ô gộp, nhiều sheet |
| PDF có chữ | Đọc trực tiếp hoặc tách chữ | Bảng bị lệch cột |
| PDF scan | Nhìn như ảnh | Nhầm số, nhầm dấu |

Hệ quả: **luôn hỏi Claude đã đọc được những gì**.

```cau
Đọc @01-ban-goc/so-lieu-tap-huan.xlsx. Trước khi phân tích, cho tôi biết: có mấy sheet, mỗi sheet mấy dòng, cột nào có công thức, có ô trống hay ô bất thường không.
```

## Sửa Word có theo dõi

Dự án mẫu có skill `sua-word`. Nó dùng một đoạn chương trình nhỏ để ghi Track Changes thật vào file, không cần cài thêm gì ngoài Python. Máy chưa có Python thì hỏi Claude cách cài cho hệ điều hành của bạn.

```cau
/sua-word 01-ban-goc/bao-cao-tien-do-quy3.docx Đối chiếu với so-lieu-tap-huan.xlsx. Sửa luôn nhóm chính tả và câu dài, còn số liệu thì liệt kê để tôi quyết.
```

Khi chúng tôi chạy thử câu này, Claude sửa 5 chỗ trong một bản mới, giữ nguyên bản gốc, và trả về bảng số liệu cần quyết:

| Báo cáo ghi | Đề xuất | Căn cứ |
|---|---|---|
| 412 người | 421 người | Cộng C2:C7 |
| Phụ nữ 60% | 240 trên 421 (57,0%) | Tổng D2:D7 là 240 |
| 5 trên 6 xã đạt | 4 trên 6 xã | Nà Pheo 58/70, Khe Giữa 51/60 |
| Tháng 7 đến tháng 10 | Tháng 7 đến tháng 9 | Ghi chú ở sheet 2 |

Mở file mới bằng Word, vào **Review**, xem từng chỗ rồi Accept hoặc Reject.

## Kiểm tra độc lập

Track Changes cho biết điều Claude **khai** là đã sửa. Để thấy **mọi** khác biệt, dùng Word: Review → Compare → Compare, chọn bản gốc và bản mới.

## Khi nào không nên để Claude sửa thẳng file Word

Văn bản có nhiều chú thích, mục lục tự động, trích dẫn từ Zotero hoặc EndNote, biểu mẫu có ô khoá: hãy để Claude lập bảng đề xuất, bạn sửa tay. Sửa bằng chương trình có thể làm hỏng các trường tự động.

## Bảng trong PDF

```cau
Lấy Bảng 1 trong @01-ban-goc/bai-nghien-cuu-mau.pdf ra file CSV ở 02-dang-lam. Sau đó đọc lại trang PDF và so từng ô với file CSV. Báo ô nào không chắc.
```

Với bảng quan trọng, tự dò lại dòng tổng và hai ô bất kỳ.

## Thực hành

1. Chạy câu lệnh `/sua-word` ở trên.
2. Trả lời bảng số liệu: chọn sửa chỗ nào, bỏ câu nào.
3. Bảo Claude tạo bản v3. Mở bằng Word và chạy Compare với bản gốc.
4. Đối chiếu với `dap-an/dap-an.md`, nằm cạnh thư mục `du-an-mau`.

```hoi
? Track Changes hiện 5 chỗ sửa. Còn cần Compare không?
- Không, Track Changes đã đủ
+ Có, vì Compare cho thấy cả những chỗ đổi mà không được đánh dấu
- Chỉ khi file dài hơn 10 trang
> Track Changes chỉ ghi lại những gì chương trình sửa có đánh dấu. Compare so hai file với nhau.
```
