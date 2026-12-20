# Hướng dẫn cho AI agent

Repo này chứa toàn bộ bối cảnh dự án khởi nghiệp của **Ngọc** (GitHub `ThanhNgocTNg`). Ngọc làm việc với nhiều AI agent trên nhiều máy, nên **mọi bối cảnh phải nằm trong repo**, không nằm trong trí nhớ hội thoại.

## Về người dùng

- Ngọc mạnh về CNTT, tự "vibe code", muốn khởi nghiệp thật (và có thể đem đi thi khởi nghiệp sáng tạo cấp quốc gia).
- **Trao đổi bằng tiếng Việt.** Tài liệu, giao diện, commit message hướng tới người dùng đều viết tiếng Việt.
- Ngọc không thích ý tưởng chung chung, "không mới, không hiệu quả". Cần đề xuất cụ thể, có khách hàng trả tiền rõ ràng.
- Ngọc xem kết quả qua link bản xem thử (artifact) nhiều hơn là chạy code. Sau khi đổi giao diện/nghiệp vụ Rikkei Edu, đóng gói lại bản demo (`npm run build-demo`).
- Ngọc dùng **Lark** (không phải Slack).

## Bắt đầu mỗi phiên

1. Đọc [`docs/yeu-cau-va-quyet-dinh.md`](docs/yeu-cau-va-quyet-dinh.md) – các yêu cầu đã chốt. **Không làm ngược các quyết định ở đó** nếu Ngọc chưa đổi ý.
2. Nếu làm Rikkei Edu: đọc [`rikkei-edu/CLAUDE.md`](rikkei-edu/CLAUDE.md) và [`rikkei-edu/docs/PROGRESS.md`](rikkei-edu/docs/PROGRESS.md), chạy `cd rikkei-edu && npm test` trước khi sửa.
3. Muốn hiểu vì sao chọn hướng này: [`docs/y-tuong/02-ke-hoach-kinh-doanh-phan-mem-quan-ly-dao-tao.md`](docs/y-tuong/02-ke-hoach-kinh-doanh-phan-mem-quan-ly-dao-tao.md) và [`docs/lich-su-du-an.md`](docs/lich-su-du-an.md).

## Quy tắc khi làm việc trong repo này

- **Rikkei Edu** (`rikkei-edu/`): tuân theo toàn bộ quy tắc trong `rikkei-edu/CLAUDE.md` (không thêm thư viện npm khi chưa hỏi; logic tiền chỉ ở `shared/domain.js`; mỗi action kiểm tra quyền; tăng phiên bản + cập nhật `PROGRESS.md` cùng commit với code; commit message `vX.Y.Z | GĐn: mô tả`).
  - Các lệnh `npm ...` chạy **trong thư mục `rikkei-edu/`**.
  - Hook `commit-msg` (`npm run setup-hooks`) được viết cho repo gốc, **không bật trong repo này** (nó sẽ chặn cả commit tài liệu). CI ở `.github/workflows/ci.yml` vẫn chạy `check-progress` + test khi `rikkei-edu/` thay đổi.
  - Commit chỉ sửa tài liệu ngoài `rikkei-edu/` thì không cần tăng phiên bản.
- Ý tưởng mới / khảo sát mới: thêm file vào `docs/y-tuong/` (đánh số tiếp), cập nhật bảng trạng thái trong `README.md` và ghi quyết định vào `docs/yeu-cau-va-quyet-dinh.md`.
- Mỗi khi Ngọc chốt một yêu cầu hay quyết định mới, **ghi ngay** vào `docs/yeu-cau-va-quyet-dinh.md` (kèm ngày).
- **Repo đang công khai (public).** Không commit dữ liệu thật (`data/*.json`), token, App Secret, thông tin khách hàng, tài liệu nội bộ của Rikkei (bảng lương thật, hợp đồng...). Mật khẩu `Rikkei@2026` chỉ là mật khẩu demo.
- Thông tin thị trường, luật, giá cả thay đổi nhanh: kiểm tra lại trên web trước khi dùng số liệu trong tài liệu cũ.

## Câu hỏi còn mở

- **Quyền sở hữu mã nguồn Rikkei Edu:** code viết cho Rikkei Education. Trước khi bán cho đơn vị khác cần thỏa thuận bằng văn bản với Rikkei.
- Chưa có file MISA thật (Sổ nhật ký chung) để khớp tên cột; chưa thử với Moodle / Lark Base thật.
- Giá học phí các khóa ngắn hạn trong demo là số giả lập (website không công bố giá).
- Kiến trúc nhiều công ty dùng chung (multi-tenant, PostgreSQL) chưa làm.
