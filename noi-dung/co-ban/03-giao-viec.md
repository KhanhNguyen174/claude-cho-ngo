---
ten: Giao việc bằng bốn ý
phut: 20
xong: Tự viết được một câu giao việc cho công việc của mình
---

Nếu nói với nhân viên mới: "Sửa giúp báo cáo này", họ sẽ phải đoán. Sửa chính tả hay viết lại? Ai đọc? Có được đổi số không? Claude cũng phải đoán, và thường không nói là mình đang đoán.

## Bốn ý

| Ý | Tự hỏi | Ví dụ |
|---|---|---|
| **Việc** | Tôi cần làm gì? | Rút gọn phần kết quả |
| **Bối cảnh** | Ai đọc, để làm gì? | Nhà tài trợ đọc để quyết định cấp tiếp kinh phí |
| **Giới hạn** | Điều gì không được làm? | Không đổi số liệu, không thêm ý mới |
| **Kết quả** | Tôi muốn nhận về cái gì? | Một trang Word, kèm danh sách chỗ đã đổi |

Thứ tự không quan trọng. Thiếu ý nào thì Claude đoán ý đó. Ý hay bị quên nhất là **Giới hạn**.

## So sánh

Câu giao việc thường gặp:

```cau
Viết lại đoạn này hay hơn.
```

Cũng việc đó, đủ bốn ý:

```cau
Viết lại đoạn dưới đây cho lãnh đạo huyện đọc trước cuộc họp. Tối đa 100 chữ, giọng trang trọng, câu ngắn. Giữ nguyên mọi con số và tên riêng, không thêm ý mới. Sau đó nói cho tôi biết bạn đã bỏ bớt những gì.

Các buổi tập huấn được tổ chức vào buổi tối hoặc cuối tuần để phù hợp với lịch mùa vụ của người dân, bên cạnh đó thì cán bộ xã cũng đã có sự tham gia hỗ trợ trong việc tiến hành thực hiện công tác vận động các hộ dân tham gia và việc này đã góp phần làm cho số lượng người tham gia được tăng lên.
```

Hãy thử cả hai câu trong hai cuộc trò chuyện khác nhau. Câu đầu thiếu đoạn văn, Claude sẽ phải hỏi lại. Đó cũng là điều đáng nhớ: Claude chỉ biết những gì anh chị đưa cho.

## Ba câu nên thuộc

Khi chưa biết giao việc thế nào:

```cau
Tôi muốn làm việc này: [mô tả việc]. Trước khi làm, hãy hỏi tôi tối đa 5 câu để hiểu đúng yêu cầu.
```

Khi việc lớn hoặc quan trọng:

```cau
Chưa làm vội. Hãy cho tôi xem bạn định làm những bước nào, tôi duyệt rồi mới làm.
```

Khi có sẵn một bản mẫu ưng ý:

```cau
Đây là một báo cáo mà cơ quan tôi hài lòng. Hãy nhận xét cách trình bày, giọng văn, độ dài của nó, rồi viết bản mới theo đúng kiểu đó. Chỉ học cách viết, không lấy nội dung hay số liệu của bản mẫu.
```

## Đến lượt anh chị

Lấy một việc sắp phải làm trong tuần. Viết bốn dòng: Việc, Bối cảnh, Giới hạn, Kết quả. Dán cho Claude. Nếu kết quả chưa ổn, xem lại dòng nào còn thiếu rồi bổ sung, không cần viết lại từ đầu.

```hoi
? "Tóm tắt báo cáo này cho nhà tài trợ, nửa trang, bản Word." Câu này còn thiếu ý nào?
- Việc
- Kết quả
+ Giới hạn
> Chưa nói điều không được làm, chẳng hạn: không làm tròn số, không thêm nhận xét ngoài báo cáo.
```
