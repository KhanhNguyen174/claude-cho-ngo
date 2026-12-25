---
ten: CLAUDE.md, bản dặn dò chỉ viết một lần
phan: Nền tảng
goc: 02-memory
phut: 40
xong: Có CLAUDE.md cho dự án của mình và biết cách thử nó
tep: bo-thuc-hanh.zip
---

Phiên mới thì Claude quên chuyện phiên cũ. Nếu lần nào bạn cũng phải nhắc "viết tiếng Việt, đừng sửa bản gốc, số phải có nguồn", hãy ghi vào `CLAUDE.md`. File này được đọc tự động mỗi khi mở dự án.

## Đặt ở đâu

| File | Dùng cho | Nên ghi |
|---|---|---|
| `~/.claude/CLAUDE.md` | Mọi dự án của bạn | Bạn là ai, thích trả lời thế nào |
| `CLAUDE.md` trong dự án | Cả nhóm | Thư mục, văn phong, quy tắc số liệu |
| `CLAUDE.local.md` | Riêng bạn trong dự án này | Phần bạn phụ trách |

Các file được **cộng dồn**, không thay thế nhau. Nếu hai file nói ngược nhau, Claude có thể theo bất kỳ bên nào, nên hãy tránh mâu thuẫn.

## Đọc bản mẫu

Mở `du-an-mau/CLAUDE.md`. Để ý ba điều:

1. **Ngắn.** Tài liệu chính thức khuyên dưới 200 dòng. File dài thì các dòng quan trọng bị chìm.
2. **Kiểm tra được.** "Mỗi con số phải chỉ được về file và ô nguồn" kiểm tra được. "Viết cẩn thận" thì không.
3. **Gọi file khác bằng `@`.** Dòng `@04-tham-khao/huong-dan-van-phong.md` đưa cả hướng dẫn văn phong vào mà không phải chép lại.

## Viết bản của mình

```cau
Phỏng vấn tôi để viết CLAUDE.md cho dự án này. Hỏi từng câu một, tối đa 8 câu, về: công việc, người đọc, thư mục, văn phong, quy tắc số liệu, dữ liệu nhạy cảm, và lỗi tôi hay phải sửa lại. Sau đó viết tối đa 60 dòng, chỉ gồm quy tắc kiểm tra được. Cho tôi xem trước khi lưu.
```

Nguồn quy tắc tốt nhất là **những lỗi bạn vừa phải sửa**. Mỗi lần sửa cùng một lỗi đến lần thứ hai, hãy gõ:

```cau
Thêm quy tắc này vào CLAUDE.md của dự án: tỷ lệ phần trăm luôn kèm tử số và mẫu số.
```

Phải nói rõ "vào CLAUDE.md". Nếu chỉ nói "hãy nhớ", Claude lưu vào **bộ nhớ tự động**, là ghi chú riêng trên máy bạn và đồng nghiệp không thấy. Gõ `/memory` để xem và sửa cả hai loại.

## Thử xem có tác dụng không

Mở phiên mới, giao một việc mà quy tắc phải lên tiếng, không nhắc lại quy tắc:

```cau
Viết hai câu về tỷ lệ phụ nữ tham gia tập huấn trong quý III.
```

Kết quả đúng có dạng "240 trên 421 người (57,0%)" kèm nguồn. Nếu không đạt, sửa quy tắc cho cụ thể hơn, hoặc bớt các dòng khác.

## Giới hạn

CLAUDE.md là **lời dặn**, không phải ổ khoá. Claude thường làm theo nhưng không bảo đảm. Điều gì tuyệt đối không được xảy ra thì dùng quyền và hook (bài 12).

Đừng ghi mật khẩu, tên người dân hay số điện thoại vào file này.

```hoi
? Quy tắc nào nên có trong CLAUDE.md?
- Hãy viết thật hay và chuyên nghiệp
+ Bản nháp lưu ở 02-dang-lam, tên file có _v1, _v2
- Toàn bộ quy chế tài chính 80 trang
> Quy tắc tốt thì ngắn và nhìn kết quả là biết có theo hay không. Tài liệu dài để ở 04-tham-khao, cần mới đọc.
```
