---
ten: Skill, biến cách làm của bạn thành một lệnh
phan: Nghề nghiên cứu và báo cáo
goc: 01-slash-commands, 03-skills
phut: 50
xong: Tự viết được một skill cho việc mình lặp lại hằng tuần
tep: bo-thuc-hanh.zip
---

**Skill** là một tờ hướng dẫn công việc để trong thư mục. Gõ `/ten-skill` thì Claude làm theo. Claude cũng có thể tự lấy ra dùng khi thấy hợp. Trước đây có thêm loại "lệnh tuỳ chỉnh" trong `.claude/commands`; nay hai thứ đã gộp làm một và nên viết dưới dạng skill.

## Khi nào dùng gì

| Bạn muốn | Dùng |
|---|---|
| Một quy tắc luôn đúng trong dự án | `CLAUDE.md` |
| Một quy trình nhiều bước, chỉ dùng khi cần | Skill |
| Một việc làm đúng một lần | Gõ thẳng |

Dấu hiệu nên viết skill: bạn đã dán cùng một câu dài lần thứ ba.

## Bên trong một skill

```cay
.claude/skills
└── cham-bai
    ├── SKILL.md       hướng dẫn, bắt buộc
    ├── mau.md         mẫu để điền, tuỳ chọn
    └── scripts/       chương trình hỗ trợ, tuỳ chọn
```

Mở `du-an-mau/.claude/skills/cham-bai/SKILL.md`. Phần đầu nằm giữa hai dòng `---`:

```yaml
---
name: cham-bai
description: Nhận xét đề cương hoặc bài nghiên cứu theo thang chấm. Dùng khi người dùng muốn chấm, góp ý, phản biện.
argument-hint: "[bài cần chấm] [thang chấm]"
disable-model-invocation: true
---
```

- `description`: Claude đọc dòng này để biết khi nào dùng. Hãy viết đúng những từ bạn hay nói.
- `disable-model-invocation: true`: chỉ chạy khi bạn gọi. Dùng cho việc nhạy cảm như chấm bài, ẩn danh.
- `$ARGUMENTS` trong phần thân là chỗ nhận chữ bạn gõ sau tên lệnh.

Phần thân viết như dặn người mới: các bước, nơi lưu kết quả, điều không được làm.

## Để ở đâu

| Nơi | Ai dùng được |
|---|---|
| `.claude/skills/` trong dự án | Mọi người mở dự án này |
| `~/.claude/skills/` | Chỉ bạn, ở mọi dự án |

Trùng tên thì bản cá nhân thắng bản trong dự án. Đặt tên riêng để tránh nhầm.

## Viết skill đầu tiên

Cách tốt nhất là **làm tay một lần cho đúng**, rồi mới đóng gói:

1. Làm việc đó với Claude đến khi ưng ý, chẳng hạn biên bản họp.
2. Ngay trong phiên đó, gõ:

```cau
Việc vừa rồi tôi làm mỗi tuần. Đóng gói cách làm này thành skill trong .claude/skills/bien-ban-hop/SKILL.md:
- Đầu vào: ghi chép họp thô.
- Đầu ra: biên bản 1 trang, gồm quyết định, việc cần làm, người phụ trách, hạn.
- Những điều tôi đã phải nhắc bạn trong phiên này thì ghi thành quy tắc.
- Không có tên người phụ trách hoặc hạn thì ghi "chưa rõ", không đoán.
Dưới 50 dòng. Cho tôi xem trước.
```

3. Mở **phiên mới** và thử với một ghi chép khác. Phiên cũ còn nhớ mọi thứ nên không phải là phép thử công bằng.
4. Kết quả lệch chỗ nào thì sửa SKILL.md chỗ đó.

## Cài skill của người khác

Skill có thể kèm chương trình chạy trên máy bạn. Trước khi cài, nhờ Claude giải thích, và tự xem thư mục `scripts/`:

```cau
Đọc skill trong thư mục này và cho tôi biết: nó làm gì, chạy lệnh nào, có gửi dữ liệu ra ngoài hay xoá file không? Chưa chạy gì.
```

## Dùng skill trên Claude web và ứng dụng

Nén cả thư mục skill thành `.zip`, rồi tải lên trong phần **Customize → Skills**. Bản tải lên chỉ nhận một số trường ở phần đầu: hãy bỏ `argument-hint` và `disable-model-invocation`. Đây là cách đưa skill cho đồng nghiệp không dùng terminal.

```hoi
? Skill của bạn không bao giờ được Claude tự dùng. Xem gì trước?
- Độ dài của phần thân
+ Dòng description có chứa những từ bạn hay dùng khi giao việc không
- Tên thư mục có dấu tiếng Việt không
> Lúc chưa dùng, Claude chỉ thấy tên và mô tả. Cũng kiểm tra xem có disable-model-invocation không.
```
