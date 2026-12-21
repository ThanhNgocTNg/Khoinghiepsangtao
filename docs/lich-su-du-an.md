# Lịch sử dự án

Tóm tắt các cuộc trao đổi giữa Ngọc và Claude (dự án "Khởi nghiệp sáng tạo" trên Claude), theo thời gian.

## 2026-12-19

1. **Tìm ý tưởng thi khởi nghiệp cấp quốc gia.** Claude khảo sát các cuộc thi (SV_STARTUP, Khởi nghiệp Quốc gia, TECHFEST, Hult Prize...) và đề xuất 36 ý tưởng trong 6 lĩnh vực. Nhận xét: giám khảo thích thiết bị giá rẻ thay hàng nhập, biến phụ phẩm thành sản phẩm, và dự án đã có doanh thu / triển khai thật. → [`y-tuong/01-...`](y-tuong/01-36-y-tuong-thi-khoi-nghiep-cap-quoc-gia.md)
2. **Ngọc chọn 3 hướng** (gia sư, tự động hóa, app quản trị doanh nghiệp đào tạo). Claude viết kế hoạch kinh doanh, khuyên tập trung hướng 3. Sau đó đối chiếu với Rikkei Edu Prototype v0.3.0: đã có khoảng 60% MVP. → [`y-tuong/02-...`](y-tuong/02-ke-hoach-kinh-doanh-phan-mem-quan-ly-dao-tao.md)
3. **Thiết bị báo té ngã + SOS gửi Zalo.** Thị trường đã nhiều sản phẩm, chưa ai gửi qua Zalo nhưng đó là lợi thế mỏng. Ngọc chọn làm AI trên camera trước; Claude viết thiết kế kiến trúc có vòng lặp bổ sung tư thế. → [`y-tuong/03a-...`](y-tuong/03a-bao-te-nga-khao-sat-thi-truong.md), [`y-tuong/03b-...`](y-tuong/03b-thiet-ke-ai-phat-hien-te-nga.md)
4. **Cảnh báo ngập.** Khoảng trống là ngập tầng hầm chung cư; đề xuất B2B cho ban quản lý tòa nhà. → [`y-tuong/04-...`](y-tuong/04-canh-bao-ngap-khao-sat-thi-truong.md)
5. **Rikkei Edu v0.4.0 → v0.7.0:** kế toán theo MISA, giao diện mới (teal, sidebar thu gọn), dashboard tài chính, theo dõi học viên, chia hệ dài hạn / ngắn hạn, phân hệ Hành chính.

## 2026-12-20

6. **Rikkei Edu v0.8.0:** hệ đào tạo cấu hình được cho từng công ty; nhập học viên từ Moodle, Lark Base, Excel/CSV.
7. **v0.9.0:** nhập sổ kế toán từ MISA + đối chiếu học phí; trạng thái Chấm dứt hợp đồng có thanh lý.
8. **v0.10.0:** phân quyền theo phòng ban, kế toán trưởng xem toàn bộ. 34/34 test đạt.
9. Ngọc gác lại ý tưởng cảnh báo ngập.
10. Tạo repo `Khoinghiepsangtao` để gom toàn bộ bối cảnh cho agent khác.

## 2026-12-21

11. **Tìm thêm hướng kiếm tiền.** Khảo sát 5 hướng mới; đề xuất ưu tiên phần mềm vận hành cho công ty phái cử lao động / du học Nhật (tận dụng code Rikkei Edu, hạn chót Ikusei Shūrō 1/4/2027). → [`y-tuong/05-...`](y-tuong/05-tim-them-huong-kiem-tien.md)

## Tài liệu gốc trên Claude (chỉ Ngọc mở được)

| Tài liệu | Link |
| --- | --- |
| 36 ý tưởng thi khởi nghiệp | https://claude.ai/artifact/9RsUCNUA69gJY7YmDdVoTQ |
| Kế hoạch kinh doanh phần mềm quản lý đào tạo | https://claude.ai/artifact/WZGw873gahyD6VdUL1x3Wj |
| PRD Rikkei Edu | https://claude.ai/artifact/53gECrpRTTftC6h4h59VRJ |
| Thiết kế AI phát hiện té ngã | https://claude.ai/artifact/CnbJ84L1zrcswVEmg23pBE |
| Bản xem thử Rikkei Edu (chạy trên trình duyệt) | https://claude.ai/artifact/6bZs3uvnX4TGWv5cHuF9h1 |
