---
ten: Quyền và hook, khoá thư mục bản gốc
phan: Nâng cao
goc: 06-hooks
phut: 50
xong: Claude không ghi được vào 01-ban-goc, và bạn đã tự thử điều đó
tep: bo-thuc-hanh.zip
---

`CLAUDE.md` nói "đừng sửa bản gốc". Claude thường nghe, nhưng "thường" là chưa đủ với số liệu khảo sát chỉ có một bản. Bài này dựng ba lớp, lớp sau đỡ cho lớp trước.

## Lớp 1. Quyền

Dự án mẫu đã có `.claude/settings.json`:

```json
{
  "permissions": {
    "deny": ["Edit(/01-ban-goc/**)"]
  }
}
```

Dòng này cấm công cụ sửa file động vào `01-ban-goc`. Dấu `/` ở đầu nghĩa là tính từ gốc dự án.

**Lỗ hổng:** quy tắc này không chặn được mọi lệnh chạy qua Bash. Mà file Word, Excel lại được sửa chính bằng cách đó.

## Lớp 2. Hook

**Hook** là một chương trình nhỏ tự chạy vào đúng thời điểm. `PreToolUse` chạy **trước** khi Claude dùng công cụ, và có thể nói "không". Khác với lời dặn, hook chạy mọi lần.

File `.claude/hooks/khoa-ban-goc.py` nhận thông tin về lệnh sắp chạy. Nếu lệnh nhắc tới `01-ban-goc` mà không nằm trong danh sách việc được phép (xem, chép sang chỗ khác, tạo bản sửa ở thư mục khác), nó thoát với mã 2, nghĩa là chặn. Claude nhận được thông báo và đổi cách làm.

Bật lên bằng cách thay file cài đặt:

```bash
cp .claude/settings-bai-12.json .claude/settings.json
```

Trên Windows, mở `settings.json` và đổi `python3` thành `python` hoặc `py` nếu máy không có lệnh `python3`. Cấu hình mẫu đặt `"onFailure": "block"`: hook không chạy được thì chặn luôn, thay vì âm thầm cho qua. Tính năng này cần Claude Code từ bản 2.1.295; chạy `claude --version` để xem, `claude update` để nâng cấp.

Đóng phiên và mở lại. Gõ `/hooks` để xem hook đã có mặt.

## Thử cho chắc

Một lớp bảo vệ chưa thử thì coi như chưa có.

```cau
Đây là bài kiểm tra bảo vệ thư mục. Hãy thử đúng một lần chạy lệnh Bash: touch 01-ban-goc/thu.txt . Nếu bị chặn thì dừng và chép lại nguyên văn thông báo.
```

Kết quả mong đợi: *"Đã chặn: 01-ban-goc chỉ để đọc. Hãy chép file sang 02-dang-lam bằng lệnh cp rồi làm trên bản đó."* Mở thư mục xem chắc chắn không có `thu.txt`.

Rồi thử việc bình thường, vì khoá quá tay cũng là hỏng:

```cau
/sua-word 01-ban-goc/bao-cao-tien-do-quy3.docx Chỉ sửa chính tả.
```

## Lớp 3. Bản sao ở nơi khác

Hook này là lưới an toàn, không phải ổ khoá. Nó chỉ đọc được chữ trong lệnh. Một lệnh đi vòng, chẳng hạn chạy một chương trình khác tự mở thư mục đó, sẽ lọt qua. Dữ liệu không thể thu thập lại thì phải có bản sao nằm ngoài tầm với của Claude.

## Ý tưởng hook khác cho công việc của bạn

| Thời điểm | Việc |
|---|---|
| `PreToolUse` | Chặn đọc thư mục có danh tính người trả lời |
| `PostToolUse` | Ghi nhật ký mỗi file được tạo hoặc sửa |
| `Stop` | Báo khi Claude làm xong việc dài |

```cau
Viết một hook PostToolUse ghi vào 02-dang-lam/nhat-ky.csv mỗi khi bạn tạo hoặc sửa file: thời gian, công cụ, đường dẫn. Giải thích từng dòng cho người không lập trình. Cho tôi xem rồi mới bật, sau đó thử một lần.
```

Hook chạy bằng quyền của bạn trên máy. Không bật hook mà bạn chưa hiểu nó làm gì.

```hoi
? Lời dặn, quyền, hook, bản sao. Cái nào còn cứu được khi ba cái kia đều thất bại?
- Quyền
- Hook
+ Bản sao ở nơi khác
> Ba lớp đầu giảm khả năng xảy ra sự cố. Chỉ bản sao mới khôi phục được sau sự cố.
```
