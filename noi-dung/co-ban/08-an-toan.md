---
ten: Kiểm tra, bảo mật và khi gặp trục trặc
phut: 20
xong: Biết file nào được đưa vào và soát được bài trong năm phút
tep: phong-van-ho-07.docx
---

## Trước khi thả file vào: dừng lại mười giây

Thả file vào Claude nghĩa là **gửi nội dung đó tới một dịch vụ bên ngoài cơ quan**. Hãy tự hỏi: gửi file này qua email cho một công ty ngoài thì có được phép không?

| Loại file | Nên làm |
|---|---|
| Tài liệu đã công bố, mẫu biểu, bài báo đã đăng | Dùng được |
| Báo cáo nội bộ, đề cương, bản thảo | Hỏi quy định của cơ quan trước |
| Danh sách người dân, số điện thoại, bệnh án, ghi âm, biên bản phỏng vấn có tên | **Không đưa vào.** Che thông tin trước, và chỉ khi dự án cho phép |
| Mật khẩu, tài khoản ngân hàng, giấy tờ tùy thân | **Không bao giờ** |

Với tài khoản cá nhân, hãy vào [phần quyền riêng tư](https://claude.ai/settings/data-privacy-controls) và xem mục cho phép dùng dữ liệu để huấn luyện AI. Tắt đi nếu không muốn. Tài khoản do cơ quan cấp có quy định riêng, hãy hỏi người quản trị.

## Che thông tin không chỉ là xoá tên

Mở file biên bản thực hành (mọi thông tin đều hư cấu). Che tên và số điện thoại xong, hãy đọc lại: "chi hội trưởng phụ nữ thôn 3, xã Nà Pheo". Cả xã đều biết đó là ai.

Cần che cả **chức vụ, thôn, tuổi chính xác, bệnh tật, tên người thân**. Hãy làm bằng Word ngay trên máy: nhấn `Ctrl + H` (trên Mac: `Control + H`) để tìm và thay hàng loạt. Làm trên một bản sao.

Tên còn có thể nằm ở những chỗ mắt không thấy ngay. Trước khi gửi, kiểm tra thêm:

- Góp ý bên lề (comment) và phần chữ đã xoá trong Track Changes: vào Review, Accept hết, rồi xoá hết comment.
- Đầu trang, chân trang, tên file.
- Tên tác giả lưu trong file: Word cho Windows có File → Info → Check for Issues → Inspect Document.

Đóng file, mở lại và tìm thử vài cái tên bằng `Ctrl + F`. Không còn thấy thì mới thả vào Claude.

So kết quả của mình với [bản đã che mẫu](../tai-ve/phong-van-ho-07_da-an-danh.docx).

## Năm phút soát trước khi gửi đi

1. **Số:** dò từng con số với file gốc.
2. **Tên:** tên người, địa danh, tổ chức, chức danh.
3. **Nguồn:** mở được từng tài liệu được trích.
4. **Kết luận:** có câu nào nói quá không? Tìm các chữ "nhờ", "tác động", "đáng kể".
5. **Giọng văn:** đọc to đoạn đầu. Câu nào mình không bao giờ nói như vậy thì sửa lại.

Người ký tên chịu trách nhiệm, không phải Claude.

## Khi gặp trục trặc

| Tình huống | Câu nên gõ |
|---|---|
| Trả lời lan man | "Trả lời lại trong 5 dòng." |
| Nghi ngờ thông tin | "Câu này lấy từ đâu? Trích đúng câu trong file. Không có thì nói không có." |
| Làm sai nhiều lần | Mở cuộc trò chuyện mới, giao lại đủ bốn ý của bài 3 |
| Không hiểu câu trả lời | "Giải thích lại cho người không học ngành này, kèm một ví dụ." |
| Làm quá điều mình nhờ | "Quay lại bản trước. Chỉ làm đúng việc này: ..." |
| Không biết bắt đầu từ đâu | "Tôi cần [kết quả]. Hãy hỏi tôi từng câu một." |

## Lưu câu hay dùng

Tạo một file Word tên `cau-mau.docx`, dán vào đó những câu giao việc đã cho kết quả tốt. Lần sau chỉ cần đổi tên file. Trang [Tra nhanh](tra-nhanh.html) có sẵn các câu của khoá này để bắt đầu.

```hoi
? Cần tóm tắt 10 biên bản phỏng vấn có tên và bệnh của người dân. Làm gì trước?
- Thả cả 10 file vào và dặn Claude giữ bí mật
+ Hỏi quy định của dự án, rồi che thông tin trên máy mình trước
- Chỉ xoá số điện thoại là đủ
> Dặn Claude giữ bí mật không có tác dụng: lúc nó đọc được lời dặn thì dữ liệu đã được gửi đi rồi.
```
