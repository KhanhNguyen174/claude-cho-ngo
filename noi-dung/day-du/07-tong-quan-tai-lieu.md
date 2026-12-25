---
ten: Đọc nhiều bài và viết tổng quan
phan: Nghề nghiên cứu và báo cáo
phut: 60
xong: Có bảng tổng hợp mà mỗi ô chỉ được về trang trong bài gốc
tep: bo-thuc-hanh.zip
---

Yêu cầu "tổng quan 20 bài này" trong một lần thường cho ra đoạn văn mượt nhưng khó kiểm tra. Hãy đi qua ba tầng: **phiếu đọc → bảng tổng hợp → bài viết**. Mỗi tầng kiểm tra xong mới lên tầng trên.

## Tầng 1. Mỗi bài một phiếu

```cau
/doc-bai 01-ban-goc/bai-nghien-cuu-mau.pdf
```

Skill `doc-bai` yêu cầu số trang cho mỗi con số, tách hạn chế tác giả tự nêu với hạn chế Claude nhận ra, và tìm chỗ tóm tắt không khớp bảng.

Với nhiều bài, mỗi bài một phiên hoặc một tác nhân con (bài 10), để bài nọ không lẫn sang bài kia.

**Kiểm mẫu:** cứ 5 phiếu, mở lại PDF của 1 phiếu và dò mọi con số. Sai một chỗ thì dò cả 5.

## Tầng 2. Bảng tổng hợp

```cau
Từ các file 02-dang-lam/phieu-doc_*.md, tạo 02-dang-lam/bang-tong-hop.csv. Mỗi bài một dòng, các cột: ma_bai, cau_hoi, dia_ban, co_mau, thiet_ke, cach_do_ket_qua, ket_qua_chinh, trang, han_che, do_tin_cay (cao, vừa, thấp) và ly_do.
Phiếu không có thông tin thì ghi "không nêu". Không lấy thêm từ ngoài phiếu.
```

Mở bảng bằng Excel, lọc và sắp xếp. Bạn sẽ thấy điều mà đọc từng bài không thấy: phần lớn nghiên cứu dùng tự báo cáo, hoặc không bài nào làm ở miền núi.

## Tầng 3. Viết theo ý, không theo bài

Dấu hiệu của tổng quan yếu: "Bài A cho rằng... Bài B cho rằng... Bài C cho rằng...". Mỗi đoạn nên là **một nhận định**, các bài là bằng chứng cho nó.

```cau
Từ bang-tong-hop.csv, đề xuất 4 nhận định có thể làm ý chính của 4 đoạn. Với mỗi nhận định: bài nào ủng hộ, bài nào ngược lại, vì sao có thể khác nhau (địa bàn, cách đo, thiết kế). Nhận định nào chỉ dựa trên một bài thì nói rõ. Chưa viết đoạn văn.
```

Chọn nhận định, sửa theo hiểu biết của bạn, rồi mới viết:

```cau
Viết đoạn cho nhận định số 2, khoảng 150 chữ. Trích dẫn bằng ma_bai trong ngoặc vuông. Không dùng bài ngoài bảng.
```

## Tìm bài

Claude có thể tìm trên web hoặc qua cơ sở dữ liệu học thuật được kết nối (bài 11). Hai quy tắc:

- **Không trích bài chưa mở được.** Mỗi bài phải có DOI hoặc đường dẫn mở ra đúng tên bài, đúng tác giả.
- **Ghi nhật ký tìm kiếm:** nơi tìm, từ khoá, ngày, số kết quả, lý do loại. Tổng quan hệ thống bắt buộc có, tổng quan thường cũng nên có.

```cau
Kiểm tra danh mục tài liệu tham khảo này. Với từng mục, mở DOI hoặc trang của nhà xuất bản, so tên bài, tác giả, năm, tạp chí. Bảng kết quả: khớp, khớp một phần (nêu chỗ lệch), không tìm thấy. Không tự sửa mục nào thành bài khác.
```

> **Cẩn thận:** "Không tìm thấy" không có nghĩa là bài không tồn tại, nhất là bài tiếng Việt hoặc báo cáo nội bộ. Bạn phải tự tìm trước khi bỏ.

## Thực hành

Chạy `/doc-bai` với bài mẫu. So phiếu với đáp án: Claude có nhận ra 12 và 8 điểm phần trăm không khớp không? Có nhận ra hai lần khảo sát rơi vào hai mùa không?

```hoi
? Vì sao cần bảng tổng hợp thay vì viết thẳng từ 20 file PDF?
- Để bài viết dài hơn
+ Để kiểm tra được từng ô và nhìn ra khuôn mẫu giữa các bài
- Vì Claude không đọc được 20 file PDF
> Sai ở bảng thì sửa một ô. Sai trong đoạn văn trôi chảy thì khó mà nhìn ra.
```
