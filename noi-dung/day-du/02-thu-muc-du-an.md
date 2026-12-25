---
ten: Dựng thư mục dự án mà Claude hiểu được
phan: Nền tảng
phut: 30
xong: Có khung thư mục dùng lại cho mọi dự án nghiên cứu và báo cáo
tep: bo-thuc-hanh.zip
---

Claude Code tìm file bằng tên và vị trí. Thư mục gọn giúp nó đọc đúng file, đọc ít hơn và không nhầm bản nháp với bản gốc.

## Khung chung

```cay
ten-du-an
├── CLAUDE.md            quy tắc của dự án (bài 3)
├── .claude/             skill, tác nhân, quyền (bài 6, 10, 12)
├── 01-ban-goc/          chỉ đọc
├── 02-dang-lam/         nháp, bảng trung gian, phiếu đọc
├── 03-ban-giao/         bản đã duyệt
└── 04-tham-khao/        thang chấm, văn phong, mẫu
```

## Ba biến thể theo việc

**Báo cáo dự án**

```cay
01-ban-goc
├── so-lieu/       Excel, xuất từ phần mềm khảo sát
├── thuc-dia/      biên bản đã ẩn danh
└── yeu-cau/       hợp đồng, mẫu báo cáo của nhà tài trợ
```

**Tổng quan tài liệu**

```cay
01-ban-goc/pdf             2021_ho-tac-gia_tu-khoa.pdf
02-dang-lam
├── phieu-doc_*.md         mỗi bài một phiếu
├── bang-tong-hop.csv      mỗi bài một dòng
└── nhat-ky-tim-kiem.md    tìm ở đâu, từ khoá, ngày, loại bài nào vì sao
```

**Chấm bài**

```cay
01-ban-goc/bai-nop         BN01.docx, BN02.docx
02-dang-lam/nhan-xet       BN01.md, BN02.md
04-tham-khao               thang-cham.docx, bai-mau-da-cham/
```

Bảng nối mã `BN01` với tên người viết để **ngoài** thư mục dự án.

## Dữ liệu nhạy cảm nằm ngoài

Claude có thể đọc mọi thứ trong thư mục đang mở. Để danh sách người hưởng lợi ở nơi khác giúp tránh đọc nhầm, nhưng chưa phải là khoá: Claude Code chạy bằng quyền của bạn và có thể xin đọc file ngoài dự án. Gặp yêu cầu đó thì từ chối. Dữ liệu thật nhạy cảm nên nằm trên máy hoặc ổ đã mã hoá mà bạn không cắm vào khi dùng Claude. Tạo một thư mục riêng, chẳng hạn `Du-lieu-co-danh-tinh`, và không bao giờ mở Claude Code tại đó.

## Thực hành

Chọn một dự án cũ của bạn, **chép ra bản sao**, mở Claude Code trong bản sao rồi chuyển sang chế độ Plan:

```cau
Đây là bản sao của một dự án cũ. Hãy đề xuất cách xếp lại theo khung 01-ban-goc, 02-dang-lam, 03-ban-giao, 04-tham-khao.
- Lập bảng: đường dẫn cũ, đường dẫn mới, lý do.
- Tên file không dấu, có số phiên bản hoặc ngày.
- Đánh dấu file trùng nội dung và file có thể chứa thông tin cá nhân. Chỉ dựa vào tên file, đừng mở nội dung.
Chưa chuyển file nào.
```

Duyệt bảng xong:

```cau
Làm theo bảng. Không xoá file nào; file trùng thì đưa vào thư mục _cho-xem-lai. Ghi nhat-ky-chuyen.csv gồm đường dẫn cũ và mới để có thể chuyển ngược lại. Cuối cùng đếm số file trước và sau.
```

Số file trước và sau phải khớp. Đây là phép kiểm tra đơn giản và rất đáng làm.

```hoi
? Bảng nối mã người trả lời với tên thật nên để ở đâu?
- 01-ban-goc, vì đó là bản gốc
- 04-tham-khao
+ Ngoài thư mục dự án, nơi không mở Claude Code
> Để ngoài dự án giúp tránh đọc nhầm. Quy tắc trong CLAUDE.md chỉ là lời dặn.
```
