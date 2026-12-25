---
ten: Đọc một bài nghiên cứu trong 20 phút
phut: 25
xong: Có phiếu đọc một trang và biết bài đó đáng tin đến đâu
tep: bai-nghien-cuu-mau.pdf
---

Bài nghiên cứu thường dài và nhiều thuật ngữ. Claude giúp anh chị hiểu nhanh, nhưng đừng dừng ở tóm tắt. Câu cần hỏi là: **bằng chứng trong bài cho phép tin đến đâu?**

## Lượt 1. Hiểu bài nói gì

Thả file PDF vào cuộc trò chuyện mới, rồi dán:

```cau
Đọc bài này và giải thích cho tôi, một cán bộ dự án không chuyên về thống kê:
1. Bài hỏi câu gì?
2. Họ hỏi ai, ở đâu, khi nào, bao nhiêu người?
3. Kết quả chính là gì? Ghi rõ con số và nằm ở trang hoặc bảng nào.
4. Giải thích các thuật ngữ khó bằng ví dụ đời thường.
Bài không nói thì ghi "bài không nêu", đừng đoán.
```

## Lượt 2. Xem có đáng tin không

```cau
Bây giờ đọc lại như một người khó tính:
- Con số ở phần tóm tắt có khớp với bảng không?
- Họ so sánh với ai? Có cách giải thích nào khác cho kết quả không?
- Kết luận có đi xa hơn bằng chứng không?
Trích đúng câu trong bài cho từng điểm.
```

Bài mẫu có lỗi cài sẵn. Một lỗi nằm ở chỗ nhiều người bỏ qua: con số ở tóm tắt khác với con số trong bảng.

## Lượt 3. Dùng vào việc của mình

```cau
Dự án của tôi tập huấn nước sạch cho 6 xã miền núi. Từ bài này, tôi có thể học được gì và không nên áp dụng điều gì? Viết thành phiếu nửa trang, bản Word.
```

## Ba từ hay làm người đọc hiểu nhầm

| Bài viết | Nghĩa là | Chưa có nghĩa là |
|---|---|---|
| "có liên quan" | Hai việc hay đi cùng nhau | Việc này gây ra việc kia |
| "có ý nghĩa thống kê" | Nếu thật ra không có khác biệt nào, sẽ hiếm khi thấy chênh lệch lớn như vậy | Chênh lệch lớn, quan trọng, hay chắc chắn đúng |
| "tăng 8 điểm phần trăm" | Từ 54% lên 62% | Tăng 8% |

## Kiểm tra lại

Chọn **ba điều** anh chị định dùng. Mở PDF, tìm đúng trang và đọc câu gốc. Không tìm thấy thì không dùng.

> **Cẩn thận:** Đừng nhờ Claude "tìm giúp 10 tài liệu tham khảo" rồi chép vào báo cáo. AI có thể đưa ra tên bài nghe rất thật nhưng không tồn tại. Chỉ trích dẫn bài mà anh chị đã mở được bản gốc.

## Nếu không được

- **PDF là bản chụp (scan):** hỏi "Bạn đọc được chữ trong file này không? Chép lại cho tôi đoạn đầu trang 2" rồi so với bản gốc.
- **Bài rất dài:** đọc từng phần: "Chỉ đọc phần Phương pháp, từ trang 5 đến trang 9."
- **Bài tiếng Anh:** thêm câu "Giải thích bằng tiếng Việt, giữ thuật ngữ tiếng Anh trong ngoặc."

<details><summary>Xem các điểm yếu của bài mẫu</summary>

- Tóm tắt ghi tăng **12** điểm phần trăm; bảng cho thấy **8** (từ 54% lên 62%).
- Tóm tắt ghi 300 hộ; bảng ghi 296 hộ rồi 271 hộ, không giải thích vì sao thiếu.
- p = 0,07 thường không được coi là có ý nghĩa thống kê (mức hay dùng là dưới 0,05).
- Không có nhóm so sánh, hai lần hỏi lại rơi vào hai mùa khác nhau. Không chắc thay đổi là do tập huấn.
- Từ sáu xã mà đề nghị nhân rộng toàn quốc là quá xa.

</details>

```hoi
? Bài viết: "Hộ đã tập huấn đun sôi nước nhiều hơn". Có thể viết "tập huấn làm người dân đun sôi nước nhiều hơn" không?
- Có, hai câu giống nhau
+ Chưa. Cần biết họ so với ai và có lý do nào khác không
- Có, nếu bài đã được đăng
> Có thể những hộ quan tâm đến nước sạch mới đi tập huấn, và họ vốn đã đun nước từ trước.
```
