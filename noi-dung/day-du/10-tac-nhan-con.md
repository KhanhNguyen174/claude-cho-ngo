---
ten: Tác nhân con, thêm người đọc độc lập
phan: Nâng cao
goc: 04-subagents
phut: 45
xong: Dùng được người phản biện và người soát số không bị ảnh hưởng bởi cuộc trò chuyện
tep: bo-thuc-hanh.zip
---

Bạn viết báo cáo cùng Claude suốt hai giờ rồi hỏi "bài này ổn chưa?". Nó đã tham gia mọi quyết định nên khó nhìn ra lỗi. **Tác nhân con** (subagent) là một Claude khác, bắt đầu với trí nhớ trống, làm một việc rồi báo kết quả.

## Lợi ích thực tế

| Tình huống | Vì sao dùng tác nhân con |
|---|---|
| Phản biện bản nháp | Không biết bạn đã phân vân gì, nên đọc như người ngoài |
| Đọc 10 bài | Mỗi bài một tác nhân, ngữ cảnh chính không bị đầy |
| Soát số | Chỉ làm một việc, không bị cuốn vào sửa câu |

Đổi lại: tốn hạn mức hơn, và tác nhân con **chỉ biết những gì được giao**. Lời giao phải đủ như giao cho người lạ.

## Hai tác nhân có sẵn

Mở `du-an-mau/.claude/agents/soat-so-lieu.md`:

```yaml
---
name: soat-so-lieu
description: Đối chiếu mọi con số trong báo cáo với bảng số liệu gốc. Dùng trước khi nộp báo cáo có số liệu.
tools: Read, Grep, Glob, Bash
---
```

Bên dưới là lời dặn cho tác nhân. Dòng `tools` không có Edit và Write. Nhưng có Bash, cần để đọc file Word, và Bash vẫn ghi được file. Muốn chắc chắn thì thêm hook ở bài 12.

```cau
Dùng tác nhân soat-so-lieu kiểm tra 01-ban-goc/bao-cao-tien-do-quy3.docx với 01-ban-goc/so-lieu-tap-huan.xlsx rồi báo lại bảng kết quả.
```

Khi chúng tôi chạy thử, nó tìm đủ 4 chỗ lệch, xác nhận Bảng 1 khớp toàn bộ, và liệt kê riêng những điều **không kiểm được** từ file Excel. Phần cuối này đáng giá nhất.

## Phản biện nhiều góc nhìn

```cau
Cho ba tác nhân đọc @01-ban-goc/de-cuong-nghien-cuu.docx độc lập với nhau, mỗi tác nhân một vai:
1. Chuyên gia phương pháp: thiết kế có trả lời được câu hỏi không?
2. Cán bộ thực địa: kế hoạch có làm được ở xã miền núi không?
3. Thành viên hội đồng đạo đức: người tham gia có được bảo vệ không?
Tổng hợp thành một bảng: điểm cả ba cùng nêu, điểm chỉ một người nêu, điểm họ mâu thuẫn. Đừng hoà giải mâu thuẫn, để tôi quyết.
```

Ba tác nhân cùng nêu một điểm chưa có nghĩa là điểm đó đúng. Chúng cùng một mô hình nên có thể cùng sai. Hãy mở tài liệu gốc.

## Viết tác nhân riêng

Tạo một file `.md` trong `.claude/agents/`, có `name`, `description` và lời dặn. Gọi bằng tên như trên, hoặc gõ `@` rồi chọn tác nhân. Dự án mới dùng một hai lần thì không cần tạo file, chỉ cần nói "cho một tác nhân riêng đọc...".

## Thực hành

1. Tự đọc đề cương, ghi ra 5 lỗi.
2. Chạy tác nhân `phan-bien` với đề cương.
3. So hai danh sách với đáp án. Bạn thấy lỗi nào mà nó bỏ sót, và ngược lại?

```hoi
? Tác nhân con trả lời lạc đề. Nguyên nhân hay gặp nhất?
- Mô hình yếu
+ Lời giao thiếu bối cảnh, vì nó không đọc được cuộc trò chuyện của bạn
- Chạy cùng lúc quá nhiều tác nhân
> Hãy ghi rõ file nào, câu hỏi nào, kết quả trả về dạng gì.
```
