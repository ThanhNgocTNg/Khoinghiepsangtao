# Yêu cầu và quyết định đã chốt

File này ghi lại những gì **Ngọc đã nói rõ** (yêu cầu, sở thích, quyết định). Agent phải bám theo các mục ở đây. Khi Ngọc đổi ý, sửa mục tương ứng và ghi ngày.

## 1. Định hướng khởi nghiệp

| Ngày | Quyết định |
| --- | --- |
| 2026-12-19 | Mục tiêu ban đầu: tìm ý tưởng thi khởi nghiệp sáng tạo cấp quốc gia, ưu tiên dự án "chắc ăn", triển khai thực tế được, khởi nghiệp luôn được. Không giới hạn phần mềm hay phần cứng. |
| 2026-12-19 | Trong 36 ý tưởng được đề xuất, Ngọc chỉ thích 3 hướng: (1) quản lý trung tâm gia sư / lớp học thêm, (2) dịch vụ tự động hóa cho doanh nghiệp nhỏ, (3) app Kế toán + Tài chính + Nhân sự + Học viên + Tình trạng học viên cho doanh nghiệp đào tạo như Rikkei Education. Các ý tưởng khác "không mới, không hiệu quả". |
| 2026-12-19 | Khuyến nghị (Ngọc chưa xác nhận chính thức, nhưng đã làm theo trên thực tế): tập trung hướng 3, thu hẹp vào doanh nghiệp đào tạo người lớn / nghề 300–5.000 học viên/năm; định vị là lớp "hành trình học viên + công nợ, doanh thu theo từng học viên" **tích hợp với MISA**, không làm ERP đầy đủ. Hướng 2 làm song song để có dòng tiền, chỉ nhận khách ngành đào tạo. Hướng 1 đông đối thủ (LopHoc, CenterPro, Bado: 0–600 nghìn đồng/tháng). |
| 2026-12-19 | Hướng 3 chính là dự án Ngọc đang làm: **Rikkei Edu Prototype**. |
| 2026-12-19 | Báo té ngã: làm **AI trên camera trước** (AI học chuyển động), vòng đeo tay / đồng hồ để trong kế hoạch kinh doanh ở dạng "đang phát triển". Dùng camera IP thường (RTSP) + hộp xử lý tại nhà, không sửa firmware camera. Dùng **ML cổ điển trên bộ xương** (MediaPipe + RF/SVM/LSTM, dữ liệu khởi đầu UR Fall / Le2i). Hệ thống phải **liên tục bổ sung được tư thế ngã mới**. |
| 2026-12-20 | Cảnh báo ngập: **gác lại**, chưa đủ khả thi thương mại. |
| 2026-12-20 | Rikkei Edu chỉ là **một trong các phương án triển khai**. Ngọc muốn rà sản phẩm bằng cách đóng vai từng người dùng (giám đốc, kế toán, nhân sự, học viên…) – kết quả ở `docs/danh-gia-dong-vai-nguoi-dung.md`. |
| 2026-12-20 | Repo chung của dự án là `ThanhNgocTNg/Khoinghiepsangtao`; đẩy mọi thứ lên đây để agent khác hiểu được. |

## 2. Yêu cầu sản phẩm Rikkei Edu

### Kế toán – tài chính
- **Theo quy trình kế toán của MISA**: chứng từ → ghi sổ → cuối kỳ → khóa sổ; hệ thống tài khoản theo **Thông tư 99/2025/TT-BTC**. (2026-12-19)
- **Kế toán vẫn nhập liệu trên MISA**; app **nhập dữ liệu TỪ MISA** (Sổ nhật ký chung, Bảng cân đối tài khoản), không làm chiều ngược lại. Khi bật chế độ lấy sổ từ MISA thì không tự ghi phiếu thu học phí vào sổ để tránh ghi trùng; có đối chiếu học phí hệ thống ↔ MISA. (2026-12-20)
- Có **Dashboard tài chính**. (2026-12-20)

### Học viên
- Trang **Theo dõi học viên**: bảo lưu (có ngày hẹn quay lại), thôi học (có lý do), tuổi nợ. (2026-12-20)
- Thêm trạng thái **Chấm dứt hợp đồng** có thanh lý (tính học phí theo thời gian đã học, phí phạt, còn phải thu / phải hoàn), khác với bảo lưu và thôi học. (2026-12-20)
- **Lấy dữ liệu học viên từ hệ thống khác**: LMS (Moodle), **Lark Base**, Excel / CSV. (2026-12-20)

### Sản phẩm cho nhiều công ty
- Rikkei Edu sẽ thành **sản phẩm bán cho các doanh nghiệp đào tạo khác**, nên danh mục (hệ đào tạo, chương trình) phải **cấu hình được theo từng công ty**, không viết cứng. Rikkei chỉ là bộ cấu hình mặc định. (2026-12-20)
- Với Rikkei: chia **hệ dài hạn** (đại học liên kết PTIT x Rikkeisoft) và **hệ ngắn hạn** (khóa trên rikkei.edu.vn). (2026-12-19)
- Multi-tenant thật (PostgreSQL, mỗi công ty dữ liệu riêng) là bước lớn tiếp theo, **chưa làm**.

### Phạm vi người dùng
- Rikkei Edu là **hệ thống quản trị cho khối BO** (back office). **Học viên không đăng nhập**, không làm cổng học viên. (2026-12-20)

### Nhân sự – lương
- HCNS **gửi phiếu công + phiếu lương** cho nhân viên vào cuối tháng, có **nút gửi đồng loạt**. (2026-12-20)

### Phân quyền
- **Mỗi trưởng phòng chỉ thấy chức năng của phòng mình**; **kế toán trưởng thấy tất cả** (xem toàn bộ, quyền sửa giữ như cũ). (2026-12-20)

### Hành chính
- Làm đủ GĐ3 Hành chính: tài sản (tem QR), văn phòng phẩm / kho, phòng học, hợp đồng dịch vụ, mua sắm. (2026-12-19)

### Giao diện
- Hiện đại, thân thiện, dễ dùng. (2026-12-19)
- **Sidebar thu gọn thành icon, rê chuột thì mở ra.**
- Màu mang cảm giác tài chính, **KHÔNG dùng đỏ làm màu chính** (đang dùng teal `#0E7C66`; đỏ chỉ cho số âm / quá hạn).

## 3. Các việc đang chờ Ngọc cung cấp
- Một file Sổ nhật ký chung xuất thật từ MISA (1 tháng) để khớp tên cột.
- Giá học phí thật các khóa ngắn hạn.
- App Lark nội bộ / Moodle thật để thử kết nối.
- Thỏa thuận quyền sở hữu mã nguồn với Rikkei trước khi bán cho nơi khác.
