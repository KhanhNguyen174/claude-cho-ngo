---
ten: Claude Code làm việc thế nào
phan: Nền tảng
goc: 10-cli
phut: 30
xong: Mở được dự án mẫu, giao một việc và biết mình đang cho phép điều gì
tep: bo-thuc-hanh.zip
---

Claude trên web trả lời câu hỏi. **Claude Code làm việc trong một thư mục trên máy bạn**: đọc file, chạy lệnh, tạo file mới, rồi tự xem kết quả để làm tiếp. Tên có chữ "Code" vì nó sinh ra cho lập trình, nhưng một thư mục toàn Word, Excel, PDF cũng là một dự án.

## Mở dự án mẫu

1. Tải [bộ thực hành](../tai-ve/bo-thuc-hanh.zip), giải nén vào một chỗ dễ nhớ.
2. Mở Claude Code trong thư mục `du-an-mau`:
   - **Ứng dụng máy tính:** vào phần Code, chọn mở thư mục, trỏ tới `du-an-mau`.
   - **Terminal:** chạy hai lệnh dưới đây, thay đường dẫn cho đúng.

```bash
cd ~/Downloads/bo-thuc-hanh/du-an-mau
claude
```

Lần đầu mở, Claude Code hỏi bạn có tin thư mục này không. Thư mục có thể chứa lệnh tự chạy, nên chỉ chọn "có" với thư mục mình biết nguồn gốc. Bạn có thể xem trước thư mục ẩn `.claude`: trên Mac nhấn `Command + Shift + .` trong Finder, trên Windows bật Hidden items trong thẻ View.

```cau
Thư mục này có gì? Mỗi file dùng để làm gì? Chưa sửa gì cả.
```

## Bốn khái niệm

| Khái niệm | Là gì | Trong việc của bạn |
|---|---|---|
| **Phiên** (session) | Một cuộc làm việc, có bắt đầu và kết thúc | Mỗi báo cáo hoặc mỗi bài chấm một phiên |
| **Ngữ cảnh** (context) | Tất cả những gì Claude đang nhớ trong phiên | Đọc 20 bài một lúc thì đầy, chất lượng giảm |
| **Công cụ** (tool) | Read, Edit, Write, Bash... | Đọc PDF, sửa ghi chú, chạy lệnh tạo file Word |
| **Chế độ quyền** | Việc nào Claude phải hỏi bạn | Dữ liệu nhạy cảm thì để hỏi từng bước |

## Chế độ quyền

Nhấn `Shift + Tab` trong terminal để đổi, hoặc chọn cạnh khung chat trong ứng dụng.

| Chế độ | Claude được làm | Dùng khi |
|---|---|---|
| **Manual** | Đọc tự do; hỏi trước các việc khác | Mới học, dữ liệu nhạy cảm |
| **Accept edits** | Tự sửa file, tự chạy một số lệnh quản lý file | Đang soạn nháp và ngồi xem |
| **Plan** | Chỉ đọc và lập kế hoạch | Việc lớn, chưa rõ cách làm |
| **Auto** | Tự làm, có bộ kiểm tra an toàn chạy nền | Việc quen, có bản sao |

Terminal bản mới thường **khởi động sẵn ở Auto**. Trước khi mở thư mục có dữ liệu thật, hãy nhìn dòng cuối màn hình và chuyển sang Manual nếu cần.

## Lệnh dùng hằng ngày

| Gõ | Để |
|---|---|
| `@` rồi tên file | Chỉ đúng file cần đọc |
| `/clear` | Bắt đầu lại với ngữ cảnh trống khi chuyển việc |
| `/compact` | Tóm tắt phiên dài để làm tiếp |
| `/context` | Xem ngữ cảnh đã đầy đến đâu |
| `/model`, `/effort` | Đổi mô hình, đổi mức suy nghĩ |
| `Esc` | Dừng ngay việc đang làm |
| `claude -c` | Mở lại phiên gần nhất (gõ ở terminal, không phải trong Claude) |

## Thực hành

```cau
Đọc @01-ban-goc/bao-cao-tien-do-quy3.docx và @01-ban-goc/so-lieu-tap-huan.xlsx. Nêu 3 điều quan trọng nhất người quản lý dự án cần biết. Mỗi điều ghi rõ lấy từ file nào.
```

Quan sát các dòng công cụ hiện ra khi Claude làm. Word và Excel không phải chữ thuần, nên bạn sẽ thấy nó chạy lệnh để đọc.

> **Học ngay trong Claude Code:** dự án mẫu có sẵn gia sư. Gõ `/hoc day-du 2` để học bài 2 theo kiểu hỏi đáp.

```hoi
? Vừa chấm xong đề cương A, sắp chấm đề cương B. Nên làm gì?
- Chấm tiếp luôn trong phiên cũ để Claude quen tay
+ Gõ /clear hoặc mở phiên mới
- Gõ /compact
> Phiên cũ còn nhận xét về bài A, dễ lẫn sang bài B. /compact chỉ rút gọn, không xoá.
```
