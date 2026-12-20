# Báo té ngã và SOS cho người già sống một mình – khảo sát thị trường

> Tóm tắt từ trao đổi ngày 2026-12-19. Số liệu giá cả là tại thời điểm đó, cần kiểm tra lại trước khi dùng.
> Thiết kế kỹ thuật chi tiết: [`03b-thiet-ke-ai-phat-hien-te-nga.md`](03b-thiet-ke-ai-phat-hien-te-nga.md).

## Ý tưởng ban đầu
Thiết bị báo té ngã và nút SOS cho người già sống một mình, gửi cảnh báo qua **Zalo** cho con cái.

## Kết luận khảo sát
Thị trường đã có khá nhiều sản phẩm, nhưng chưa thấy bên nào gửi cảnh báo qua Zalo (họ dùng cuộc gọi, SMS, app riêng). Riêng điểm Zalo thì đối thủ dễ bắt chước, **chưa đủ làm lợi thế**.

### Đang có trên thị trường
- **Nút / chuông SOS** (ATA, DNTECH, Elcare): ~200–500 nghìn cho loại trong nhà; không tự phát hiện ngã.
- **Đồng hồ / mặt dây 4G báo té ngã:** NaviCare (Navihub, Hà Nội) là đối thủ sát nhất – tự báo ngã, gọi nhiều số, định vị, app, PR mạnh 2026. DNTECH DN-V51 ~3,77 triệu. Apple Watch / Galaxy Watch ~5–12 triệu.
- **Radar / camera AI trong nhà** (Aura, TMA AI Center, Lumi, hàng Tuya): ~3–6 triệu một phòng.

### Vì sao chỉ thêm Zalo là chưa đủ
- Zalo ZNS ~250–360 đ/tin, cần Zalo OA và mẫu tin được duyệt; tin có thể đến trễ → trường hợp khẩn vẫn phải gọi điện. Zalo chỉ là kênh phụ.
- Phần khó là phần cứng (độ chính xác, báo nhầm, pin, SIM, bảo hành, phân phối) – không phải thế mạnh phần mềm của Ngọc.
- Quy mô lớn: 14,2 triệu người ≥60 tuổi (2024), nhưng 75% không có lương hưu → người trả tiền là con cái ở thành phố.

## Quyết định của Ngọc (2026-12-19)
- Làm **AI phát hiện té ngã trên camera trước**; vòng đeo tay / đồng hồ để trong kế hoạch ở dạng "đang phát triển".
- Cách làm: camera IP phổ thông (RTSP/ONVIF) + **hộp xử lý tại nhà** (mini PC / Raspberry Pi 5 / Jetson) chạy nhận dạng tư thế (MediaPipe). Không sửa firmware camera.
- Mô hình: **ML cổ điển trên bộ xương** (MediaPipe + RF/SVM, sau lên LSTM/GRU), dữ liệu khởi đầu UR Fall, Le2i.
- Hệ thống phải **liên tục bổ sung tư thế ngã mới** (vòng lặp thu thập → gán nhãn → huấn luyện lại → cổng đánh giá → cập nhật OTA).

## Rủi ro đã nêu
- Nhà tắm là nơi hay ngã nhất nhưng không lắp camera được → bù bằng radar hoặc vòng tay.
- Quyền riêng tư: áp dụng **Luật Bảo vệ dữ liệu cá nhân 91/2025/QH15** và **Nghị định 356/2025/NĐ-CP** (không còn là NĐ 13/2023). Xử lý hình tại nhà, chỉ gửi bộ xương.
- Báo nhầm: cần bước để người già xác nhận "tôi không sao" trước khi báo.

## Bước tiếp theo đề xuất (chưa làm)
Bản thử: webcam / camera IP → MediaPipe → Random Forest trên laptop → gửi cảnh báo Zalo thử, đo độ chính xác với các cú ngã dàn dựng.
