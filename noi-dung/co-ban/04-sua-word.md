---
ten: Sửa văn bản Word mà không sợ hỏng
phut: 25
xong: Có một bản Word đã sửa và biết chính xác nó khác bản gốc ở đâu
tep: bao-cao-tien-do-quy3.docx, so-lieu-tap-huan.xlsx
---

Lo nhất khi nhờ người khác sửa văn bản là họ sửa thêm chỗ mình không biết. Bài này chỉ cách nhìn thấy **từng chỗ đã đổi**.

## Bước 1. Hỏi trước, chưa sửa

Mở cuộc trò chuyện mới, thả cả hai file thực hành vào, rồi dán:

```cau
Đọc báo cáo Word và bảng số liệu Excel. CHƯA SỬA GÌ. Lập một bảng các chỗ cần sửa, gồm: vị trí, câu hiện tại, đề xuất, lý do.
Chia làm hai nhóm:
A. Sửa được ngay: chính tả, câu dài, lặp từ.
B. Phải hỏi tôi: số liệu, ngày tháng, tên riêng, kết luận.
Với số liệu, hãy tính lại từ file Excel và cho tôi xem phép tính.
```

Đọc bảng. Báo cáo này có **lỗi cài sẵn**: tổng số người, tỷ lệ phụ nữ, số xã đạt chỉ tiêu, thời gian của quý và một kết luận không có bằng chứng. Xem Claude tìm được mấy lỗi.

## Bước 2. Duyệt, rồi mới sửa

```cau
Đồng ý toàn bộ nhóm A. Nhóm B: sửa tổng số người, tỷ lệ phụ nữ và số xã đạt chỉ tiêu theo file Excel; quý III sửa thành từ tháng 7 đến tháng 9. Câu về trẻ em bị tiêu chảy thì bỏ, vì chưa có số liệu.
Tạo một file Word mới tên bao-cao-quy3_v2.docx, bật Track Changes nếu làm được, giữ nguyên định dạng. Những chỗ khác không đụng tới.
```

Tải file mới về, lưu vào `02-dang-lam`.

## Bước 3. Nhờ Word so hai bản

Đừng chỉ tin lời Claude rằng "tôi chỉ sửa những chỗ đã nói". Word có sẵn công cụ kiểm tra:

1. Mở Word, vào thẻ **Review** (Xem lại), chọn **Compare** (So sánh), rồi chọn Compare lần nữa.
2. Ô bản gốc: chọn file gốc. Ô bản sửa: chọn file v2. Bấm OK.
3. Mọi khác biệt hiện ra thành màu. Đồng ý thì bấm **Accept**, không đồng ý thì bấm **Reject**.
4. Duyệt xong, vào File, chọn **Save As** (Lưu thành), đặt tên `bao-cao-quy3_v3.docx`. Đây mới là bản dùng tiếp; file v2 không tự đổi theo.

Cách này dùng được cho mọi file Word, kể cả bản do đồng nghiệp sửa.

## Mẫu câu cho việc sửa văn bản

**Chỉ sửa chính tả:**

```cau
Chỉ sửa lỗi chính tả, dấu câu và viết hoa. Không đổi cách diễn đạt. Liệt kê từng lỗi đã sửa.
```

**Làm câu văn dễ đọc:**

```cau
Tách câu dài thành câu ngắn, bỏ từ thừa như "tiến hành", "công tác", "có sự". Giữ nguyên ý, số liệu và thuật ngữ. Đưa bảng trước và sau để tôi so.
```

**Trả lời góp ý của sếp:**

```cau
Trong file này có các góp ý bên lề (comment). Lập bảng: góp ý, cách xử lý bạn đề xuất, chỗ cần tôi quyết định. Chưa sửa file.
```

**Dịch Anh – Việt:**

```cau
Dịch sang tiếng Việt cho cán bộ dự án đọc. Giữ nguyên tên tổ chức và số liệu. Thuật ngữ khó thì ghi tiếng Anh trong ngoặc ở lần đầu. Cuối bài liệt kê những chỗ bạn không chắc.
```

## Nếu không được

- **File mới bị lệch định dạng:** giữ file gốc, mở bảng đề xuất của Claude và tự chép từng câu sang. Lâu hơn một chút nhưng chắc chắn.
- **Claude chỉ trả chữ, không trả file:** gõ "Tạo file Word để tôi tải về". Nếu vẫn không được, vào Settings, mục Capabilities, bật phần cho phép tạo file. Với tài khoản cơ quan, có thể phải nhờ người quản trị bật.

<details><summary>Xem các lỗi cài sẵn trong báo cáo</summary>

- 412 người: cộng đúng là **421**.
- Phụ nữ 60%: đúng là 240/421 = **57,0%**.
- 5 trên 6 xã đạt chỉ tiêu: đúng là **4 trên 6**. Nà Pheo và Khe Giữa chưa đạt.
- Quý III kéo dài đến tháng 10: đúng là **tháng 9**.
- "Tỷ lệ trẻ em bị tiêu chảy đã giảm rõ rệt": không có số liệu nào chứng minh.
- "chia sẽ", "sử lý": chia sẻ, xử lý.

</details>

```hoi
? Claude nói: "Tôi đã sửa 6 chỗ như yêu cầu." Làm gì tiếp theo?
- Gửi luôn cho sếp
+ Dùng Compare trong Word để xem đúng 6 chỗ đó đã đổi
- Nhờ Claude khẳng định lại lần nữa
> Hỏi lại Claude không phải là kiểm tra. Compare so hai file thật với nhau.
```
