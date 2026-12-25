---
ten: Viết báo cáo và văn nghiên cứu từ bằng chứng
phan: Nghề nghiên cứu và báo cáo
phut: 60
xong: Có báo cáo một trang, mỗi nhận định đều truy được về ô hoặc đoạn nguồn
tep: bo-thuc-hanh.zip
---

## Chuỗi bốn file

```cay
02-dang-lam
├── bang-bang-chung.md     1. nhận định, số, nguồn
├── dan-y.md               2. mỗi mục một câu ý chính
├── bao-cao_v1.docx        3. bản nháp
└── soat.md                4. kết quả kiểm tra
```

Mỗi bước để lại một file, nên khi có người hỏi "số này ở đâu ra", bạn trả lời được ngay.

```cau
/viet-bao-cao Báo cáo quý III, 1 trang, cho nhà tài trợ quyết định có hỗ trợ tập huấn bổ sung không. Nguồn: so-lieu-tap-huan.xlsx và phong-van-ho-07.docx (chỉ dùng ý chung, không nêu thông tin nhận dạng). Dừng sau bảng bằng chứng.
```

Duyệt bảng rồi mới cho đi tiếp. Lỗi ở bảng sẽ có mặt trong mọi bước sau.

## Đầu mục là câu, không phải nhãn

| Nhãn | Câu nêu ý chính |
|---|---|
| Kết quả đạt được | Dự án tập huấn 421 người, vượt chỉ tiêu 420 |
| Khó khăn | Sạt lở làm Nà Pheo và Khe Giữa chưa đạt chỉ tiêu |

Khoan, câu thứ hai có vấn đề. Báo cáo chỉ nói đường sạt lở và hai buổi phải hoãn. Đó **có thể** là lý do, chưa chắc là lý do duy nhất. Viết đúng mức: "Nà Pheo và Khe Giữa chưa đạt chỉ tiêu; hai buổi tập huấn bị hoãn do sạt lở."

## Văn nghiên cứu

| Phần | Nhờ Claude | Tự làm |
|---|---|---|
| Đặt vấn đề | Chỉ ra bước nhảy trong lập luận | Chọn vấn đề, nêu đóng góp |
| Phương pháp | Tìm chi tiết còn thiếu để người khác làm lại được | Quyết định thiết kế |
| Kết quả | Viết câu mô tả từ bảng, dò số | Chọn kết quả nào quan trọng |
| Thảo luận | Đưa cách giải thích khác | Lập luận và lập trường |
| Tóm tắt | Rút gọn, dò số với bài | Duyệt từng câu |

```cau
Đóng vai người đọc không đồng ý với tôi. Đọc phần Thảo luận dưới đây, nêu 3 phản bác mạnh nhất và cho biết câu nào trong bài mở đường cho phản bác đó. Không viết lại.

[dán đoạn văn]
```

## Giữ giọng của mình

Lấy 2 hoặc 3 đoạn bạn tự viết và ưng ý, lưu vào `04-tham-khao/giong-van-cua-toi.md`:

```cau
Đọc @04-tham-khao/giong-van-cua-toi.md. Mô tả giọng văn này bằng 6 đặc điểm cụ thể: độ dài câu, cách mở đoạn, cách nối ý, từ hay dùng, từ tránh, mức khẳng định. Sau đó biên tập đoạn dưới đây theo giọng đó. Giữ nguyên lập luận, chỉ sửa câu nào thực sự cần.
```

Dấu hiệu văn chưa qua tay người: đoạn nào cũng có đúng ba ý, câu nào cũng cân đối, nhiều chữ "quan trọng", "toàn diện", "không chỉ... mà còn". Xoá bớt và thay bằng chi tiết cụ thể từ thực địa.

## Soát bản nháp

```cau
Soát bản nháp theo 4 lượt, mỗi lượt một bảng riêng, lưu vào 02-dang-lam/soat.md:
1. Số: mọi con số so với bảng bằng chứng.
2. Nhân quả: câu có "nhờ", "do", "tác động", "giúp" có đủ bằng chứng không.
3. Người đọc: sau khi đọc, nhà tài trợ biết phải quyết định gì chưa.
4. Bảo mật: có chi tiết nào giúp nhận ra người trả lời không.
Chưa sửa bản nháp.
```

## Thực hành

Chạy trọn chuỗi bốn file với dự án mẫu. Tự viết đoạn "Đề nghị với nhà tài trợ", vì đó là phán đoán của bạn. Cuối cùng chọn ba con số bất kỳ trong bản nháp và tìm ngược về ô Excel, tính giờ. Quá một phút cho một số thì bảng bằng chứng chưa đủ rõ.

```hoi
? "Tập huấn giúp phụ nữ tự tin hơn", nguồn là một biên bản phỏng vấn. Viết thế nào?
- Giữ nguyên, đã có nguồn
+ "Một người tham gia cho biết..." và chỉ nêu đúng điều người đó nói
- "Đa số phụ nữ tự tin hơn"
> Một cuộc phỏng vấn cho biết điều có thể xảy ra với một người, không cho biết điều đó phổ biến đến đâu.
```
