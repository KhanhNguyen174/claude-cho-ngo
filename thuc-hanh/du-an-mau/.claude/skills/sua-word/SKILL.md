---
name: sua-word
description: Sửa file Word (.docx) bằng Track Changes thật, giữ nguyên bản gốc. Dùng khi người dùng muốn biên tập, sửa chính tả, sửa câu hoặc thống nhất số liệu trong file Word.
argument-hint: "[file.docx] [yêu cầu sửa]"
---

# Sửa Word có theo dõi

Yêu cầu: $ARGUMENTS

1. Xem nội dung, mỗi đoạn có số thứ tự: `python3 "${CLAUDE_SKILL_DIR}/scripts/word.py" xem "<file>"`. Trên Windows, thay `python3` bằng `python` hoặc `py` nếu cần.
2. Lập bảng các chỗ định sửa: đoạn, câu cũ, câu mới, lý do. Tách hai nhóm:
   - **Sửa được ngay**: chính tả, dấu câu, câu dài, lặp từ.
   - **Phải hỏi người viết**: số liệu, tên riêng, ngày tháng, kết luận. Nêu nguồn đối chiếu, không tự quyết.
3. Chờ người dùng đồng ý. Nếu họ đã nói sửa luôn thì chỉ sửa nhóm đầu.
4. Ghi các chỗ đã duyệt vào `02-dang-lam/sua-<tên>.json` theo dạng `[{"doan": 5, "cu": "...", "moi": "..."}]`. Phần `cu` là đoạn chữ ngắn nhất, chỉ xuất hiện một lần trong đoạn văn.
5. Tạo bản mới: `python3 "${CLAUDE_SKILL_DIR}/scripts/word.py" sua "<file gốc>" "<sua.json>" "02-dang-lam/<tên>_v2_co-theo-doi.docx"`. Nếu tên đã có, tăng số phiên bản.
6. Báo: file mới ở đâu, sửa bao nhiêu chỗ, còn câu nào chờ người viết trả lời.

Giới hạn: script chỉ sửa chữ trong đoạn văn và ô bảng. Chữ nằm trong liên kết, trường tự động, chú thích hoặc trong một chỗ đang có Track Changes thì không sửa được; hãy báo để người dùng tự sửa trong Word.
