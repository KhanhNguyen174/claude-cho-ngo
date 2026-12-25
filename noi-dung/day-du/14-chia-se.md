---
ten: Đóng gói cho cả nhóm
phan: Nâng cao
goc: 07-plugins
phut: 40
xong: Đồng nghiệp dùng được cách làm của bạn mà không phải cài từng thứ
tep: bo-thuc-hanh.zip
---

Bạn đã có quy tắc, skill, tác nhân và hook. Đưa cho nhóm thế nào?

| Cách | Hợp với | Hạn chế |
|---|---|---|
| Gửi câu mẫu bằng Word | Người chỉ dùng Claude trên web | Phải chép dán, khó cập nhật |
| Tải skill lên Claude và bấm Share | Nhóm dùng tài khoản cơ quan | Không kèm hook, tác nhân |
| Chép thư mục dự án mẫu | Nhóm 2 đến 5 người | Mỗi người một bản, dễ lệch nhau |
| **Plugin** | Nhóm dùng Claude Code thường xuyên | Cần một người giữ và cập nhật |

Nhiều nhóm chỉ cần hai dòng đầu. Đừng làm plugin vì nó hay.

## Plugin là gì

Một thư mục gói skill và tác nhân lại (có thể thêm cả hook), kèm một file giới thiệu:

```cay
goi-viec-ngo
├── .claude-plugin
│   └── plugin.json      tên, mô tả, phiên bản
├── skills/              chép từ .claude/skills
└── agents/              chép từ .claude/agents
```

```json
{
  "name": "goi-viec-ngo",
  "description": "Sửa Word, đọc bài, chấm bài và viết báo cáo cho nhóm nghiên cứu",
  "version": "1.0.0"
}
```

## Làm thử

```cau
Tạo plugin goi-viec-ngo ở thư mục cùng cấp với du-an-mau. Chép skills (trừ skill hoc) và agents từ .claude của dự án này. Tạo .claude-plugin/plugin.json với tên, mô tả, phiên bản 1.0.0. Trong hai file ở agents, đường dẫn tới word.py đang trỏ vào .claude/skills: đổi thành ${CLAUDE_PLUGIN_ROOT}/skills. Viết README.md ngắn. Chạy "claude plugin validate" với thư mục đó để kiểm tra.
```

Thử trong một phiên riêng, không cần cài:

```bash
claude --plugin-dir ../goi-viec-ngo
```

Skill trong plugin có tên kèm tiền tố, ví dụ `/goi-viec-ngo:sua-word`, nên không đụng với skill khác.

**Plugin này không mang theo quyền và hook của bài 12.** Hook mẫu gắn với cấu trúc thư mục của từng dự án, nên hãy bật và thử riêng ở mỗi dự án.

Khi ổn, đưa thư mục lên một kho Git riêng của nhóm và cài qua **marketplace** của kho đó. Bài gốc về plugin có hướng dẫn chi tiết.

## Trước khi chia sẻ

```cau
Rà soát thư mục plugin này trước khi tôi gửi cho đồng nghiệp:
- Có tên người, email, đường dẫn trên máy tôi, mã truy cập, số liệu dự án không?
- Skill nào sẽ hỏng trên Windows hoặc máy không có Python?
- Viết README 1 trang bằng tiếng Việt cho người không lập trình: dùng để làm gì, gõ gì, không được dùng vào việc gì.
```

## Hướng dẫn đồng nghiệp không code

1. Cho họ học [khoá Cơ bản](../co-ban/index.html), đừng bắt đầu bằng plugin.
2. Ngồi cạnh khi họ làm việc thật đầu tiên. Họ dừng ở đâu thì câu mẫu còn thiếu ở đó.
3. Mỗi skill có một người chịu trách nhiệm. Góp ý gửi về người đó, sửa một nơi.
4. Thống nhất bằng văn bản: dữ liệu nào không được đưa vào, ai duyệt sản phẩm cuối, khi nào phải khai báo dùng AI.

```hoi
? Nhóm 4 người, 3 người chỉ dùng Claude trên web. Nên chia sẻ thế nào?
- Làm plugin cho chuyên nghiệp
+ Tải skill lên Claude rồi Share, kèm một trang câu mẫu
- Yêu cầu cả ba học terminal
> Chọn cách ít người phải thay đổi thói quen nhất.
```
