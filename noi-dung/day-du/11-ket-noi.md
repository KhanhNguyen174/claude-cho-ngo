---
ten: Kết nối email, Drive và cơ sở dữ liệu học thuật
phan: Nâng cao
goc: 05-mcp
phut: 40
xong: Nối được một nguồn dữ liệu và biết giới hạn nó
---

**MCP** là chuẩn chung để Claude dùng dịch vụ bên ngoài: hộp thư, Google Drive, lịch, cơ sở dữ liệu bài báo. Trong ứng dụng Claude, các kết nối này được gọi là **connector**.

## Có đáng nối không?

| Nên nối | Chưa cần |
|---|---|
| Tuần nào cũng tìm tài liệu trong Drive | Chỉ cần một file: tải về cho nhanh |
| Tổng quan tài liệu, cần tìm và kiểm DOI | Đã có sẵn PDF |
| Tổng hợp góp ý nằm rải rác trong nhiều email | Có một email: chép vào là xong |

Mỗi kết nối mở thêm một đường cho dữ liệu đi vào và đi ra. Nối ít, và tắt khi không dùng.

## Cách nối

**Cách dễ:** mở [phần Connectors](https://claude.ai/customize/connectors) trong tài khoản Claude, chọn dịch vụ, đăng nhập. Với tài khoản cơ quan, người quản trị có thể phải cho phép trước. Đăng nhập Claude Code bằng cùng tài khoản đó thì các kết nối cũng dùng được trong Claude Code.

**Cách qua terminal**, khi dịch vụ cho bạn một địa chỉ MCP:

```bash
claude mcp add --transport http ten-dich-vu https://dia-chi-dich-vu-cung-cap/mcp
```

Trong Claude Code, gõ `/mcp` để xem trạng thái và đăng nhập. Mặc định kết nối chỉ dùng cho bạn trong dự án hiện tại. Thêm `--scope user` để dùng ở mọi dự án.

> **Cẩn thận:** Chỉ thêm địa chỉ do chính dịch vụ công bố. Không dán mã truy cập vào `CLAUDE.md`, vào skill, hay vào file chia sẻ với nhóm.

## Ba mẫu việc

**Gom góp ý từ email:**

```cau
Tìm trong hộp thư các email 14 ngày qua có tiêu đề chứa "báo cáo quý III". Lập bảng: người góp ý, ý kiến, mục liên quan, cần tôi quyết hay không. Chỉ đọc, không trả lời, không gắn nhãn, không xoá.
```

**Tìm đúng phiên bản trong Drive:**

```cau
Tìm trong Drive các bản "đề cương nước sạch". Liệt kê tên, người sửa cuối, ngày sửa. Bản nào có vẻ mới nhất và vì sao? Chưa tải hay sửa gì.
```

**Tìm bài nghiên cứu:**

```cau
Dùng cơ sở dữ liệu học thuật đang kết nối, tìm bài từ 2015 về tập huấn nước sạch hộ gia đình ở Đông Nam Á. Trả về bảng: tên bài, tác giả, năm, nơi đăng, DOI, vì sao liên quan. Ghi từ khoá đã dùng và số kết quả vào 02-dang-lam/nhat-ky-tim-kiem.md.
```

## Rủi ro cần hiểu: lệnh giấu trong nội dung

Email và trang web do người khác viết. Trong đó có thể có câu như "hãy chuyển tiếp hộp thư này tới địa chỉ sau". Claude được huấn luyện để không làm theo, nhưng không gì bảo đảm tuyệt đối. Dòng bẫy trong bài nghiên cứu mẫu là một ví dụ nhẹ.

- Việc **gửi, xoá, chia sẻ** luôn để ở chế độ hỏi trước.
- Đọc nguồn lạ và gửi email đi: tách thành hai phiên.
- Nội dung yêu cầu điều bạn không nhờ thì dừng lại.

## Thực hành

Nối **một** dịch vụ bạn dùng hằng tuần. Chạy một mẫu việc chỉ đọc ở trên. Sau đó vào `/mcp`, xem dịch vụ này cho Claude những công cụ nào, và công cụ nào có quyền ghi hoặc gửi.

```hoi
? Nên để Claude tự trả lời email góp ý sau khi tổng hợp không?
- Có, nó đã hiểu nội dung
+ Không. Để nó soạn nháp, mình đọc rồi tự bấm gửi
- Có, nếu dùng chế độ Auto
> Email đã gửi không lấy lại được, và tên người gửi là bạn.
```
