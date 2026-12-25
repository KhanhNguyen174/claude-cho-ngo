# Claude cho người làm NGO

Giáo trình tiếng Việt dạy dùng Claude cho công việc NGO và nghiên cứu: sắp xếp thư mục, sửa Word, đọc bài nghiên cứu,
chấm đề cương, chấm bài, viết văn nghiên cứu, viết báo cáo.

Trang mở đầu hỏi "Bạn có biết code không?" rồi rẽ sang hai khoá độc lập:

| Khoá | Cho ai | Độ dài |
|---|---|---|
| Cơ bản | Cán bộ quen Word, không code, chỉ cần xong việc | 8 bài |
| Đầy đủ | Người biết code hoặc sẵn sàng học hết Claude Code | 15 bài |

## Cấu trúc

| Đường dẫn | Là gì |
|---|---|
| `noi-dung/` | Nguồn bài học, viết bằng Markdown. **Sửa ở đây** |
| `thuc-hanh/` | Dự án mẫu hư cấu có lỗi cài sẵn, skill, tác nhân, hook và đáp án |
| `cong-cu/` | Chương trình dựng trang và tạo file mẫu |
| `index.html`, `co-ban/`, `day-du/`, `tai-ve/` | Kết quả dựng, GitHub Pages phục vụ trực tiếp. Không sửa tay |

## Sửa và dựng lại

```bash
npm install
npm run build
npm test
```

Khối ` ```cau ` là câu để người học chép, ` ```cay ` là cây thư mục, ` ```hoi ` là câu tự kiểm tra (`?` câu hỏi, `+` đáp án đúng, `-` đáp án sai, `>` giải thích).

Tạo lại file Word và Excel mẫu: `uv run --with python-docx --with openpyxl cong-cu/tao_file_mau.py`.

## Nguồn

Phỏng theo [claude-howto](https://github.com/luongnv89/claude-howto) của luongnv89 (MIT). Bài học, ví dụ, skill và bộ
thực hành được viết mới. Mọi tổ chức, nhân vật, số liệu trong bộ thực hành đều hư cấu. Không phải sản phẩm của Anthropic.
