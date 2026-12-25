---
ten: Lập kế hoạch, quay lại và giữ phiên bản
phan: Nền tảng
goc: 08-checkpoints, 09-advanced-features
phut: 35
xong: Biết khi nào /rewind cứu được bạn và khi nào không
tep: bo-thuc-hanh.zip
---

## Kế hoạch trước, làm sau

Chế độ **Plan** chỉ cho Claude đọc và đề xuất. Dùng khi việc có nhiều bước, nhiều file, hoặc chính bạn chưa rõ mình muốn gì. Bật bằng `Shift + Tab` hoặc gõ `/plan`.

```cau
/plan Viết báo cáo quý III cho nhà tài trợ từ các file trong 01-ban-goc. Nêu: các bước, file nào dùng ở bước nào, chỗ nào thiếu dữ liệu, chỗ nào cần tôi quyết định.
```

Đọc kế hoạch và hỏi ba câu: có bước kiểm tra số liệu không, có động vào bản gốc không, có chỗ nào Claude tự giả định không? Sửa kế hoạch rẻ hơn nhiều so với sửa báo cáo.

## Quay lại

Mỗi lần bạn gửi yêu cầu, Claude Code ghi một **mốc** (checkpoint). Gõ `/rewind` hoặc nhấn `Esc` hai lần để chọn mốc và khôi phục cuộc trò chuyện, file, hoặc cả hai.

**Điều quan trọng nhất của bài:** `/rewind` chỉ theo dõi file được sửa bằng công cụ sửa file của Claude.

| Thay đổi | `/rewind` có cứu được không |
|---|---|
| Claude sửa `.md`, `.csv`, `.txt` bằng công cụ Edit, Write | Có |
| Claude tạo hay ghi đè **Word, Excel** bằng lệnh hoặc chương trình | **Không** |
| Claude chạy lệnh xoá, chuyển, đổi tên file | **Không** |
| Tác nhân con sửa file (bài 10) | Thường là không |
| Bạn tự sửa bằng Word | Không, và khôi phục có thể ghi đè phần bạn vừa sửa |

Phần lớn file của bạn là Word và Excel. Vì vậy đừng coi `/rewind` là đường lui.

## Đường lui thật cho Word và Excel

1. **Bản gốc không ai sửa**, nằm trong `01-ban-goc`.
2. **Mỗi lần sửa là một file mới**: `_v2`, `_v3`.
3. **Sao lưu ra nơi khác** trước việc lớn: ổ cứng ngoài, hoặc kho lưu trữ của cơ quan có lịch sử phiên bản.

```cau
Trước khi làm, chép toàn bộ 02-dang-lam vào _sao-luu/ kèm ngày giờ trong tên thư mục. Xác nhận số file bằng nhau rồi mới bắt đầu.
```

## Còn Git thì sao

Git lưu lịch sử từng dòng của file chữ, rất hợp với ghi chú `.md`, bảng `.csv` và lệnh phân tích. Với Word, Git giữ được phiên bản nhưng không cho thấy khác nhau ở đâu. Bạn dùng Stata, R hoặc viết bằng Markdown thì nên học Git. Nếu chỉ dùng Word thì ba quy tắc trên là đủ.

## Thực hành

1. Yêu cầu Claude tạo `02-dang-lam/ghi-chu.md` gồm 5 dòng, rồi yêu cầu sửa cả 5 dòng.
2. Gõ `/rewind`, khôi phục file về trước lần sửa. Mở file xem đã trở lại chưa.
3. Yêu cầu Claude dùng skill `sua-word` tạo một bản v2 của báo cáo. Gõ `/rewind`. Kiểm tra xem file v2 còn đó không.

Bước 3 cho bạn thấy giới hạn bằng mắt mình.

```hoi
? Claude vừa chạy lệnh ghi đè lên bao-cao_v2.docx. Bản cũ ở đâu?
- Trong /rewind
- Trong Thùng rác
+ Chỉ còn nếu bạn có bản sao hoặc phiên bản trước
> Lệnh ghi đè không đi qua Thùng rác và /rewind không theo dõi nó.
```
