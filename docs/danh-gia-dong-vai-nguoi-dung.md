# Đóng vai người dùng – rà soát Rikkei Edu (v0.10.0 → v0.11.0)

Ngày: 2026-12-20. Cách làm: chạy hệ thống với dữ liệu mẫu, đăng nhập lần lượt 8 tài khoản demo (mật khẩu `Rikkei@2026`), mở mọi trang mà vai đó được phép, so với việc người đó thật sự cần làm mỗi ngày.

> Ngọc lưu ý: Rikkei Edu chỉ là **một trong các phương án triển khai**, không phải hướng duy nhất.

## Vấn đề chung lớn nhất (đã sửa ở v0.11.0)

Trước v0.11 chỉ ai có quyền `dash.view` (BGĐ, KTT, TP Tuyển sinh) mới có trang chủ. Mọi người khác đăng nhập là rơi vào **trang đầu tiên được phép** trong menu: kế toán viên vào danh sách 24 ghi danh, HCNS vào hồ sơ nhân sự, chuyên viên hành chính vào "Yêu cầu của tôi", tư vấn viên vào danh sách học viên. Không ai được trả lời câu "hôm nay tôi cần làm gì".

→ v0.11.0: **trang chủ theo vai trò** cho mọi tài khoản, người nhiều vai trò chuyển góc nhìn bằng thanh chọn.

## Từng vai

| Vai | Cần thấy / quản trị | Hệ thống có | Thiếu / vướng | v0.11 đã làm |
| --- | --- | --- | --- | --- |
| **Giám đốc (BGĐ)** | Một màn: tiền về, lãi/lỗ, tiền mặt, sĩ số, thôi học, nợ xấu, đội tư vấn ai bán tốt, việc chờ duyệt | Tổng quan (doanh số, thực thu, nợ), Dashboard tài chính riêng, duyệt hoa hồng / P3 / mua sắm | Lãi/lỗ và tiền mặt nằm ở trang khác; không thấy sĩ số, thôi học; không xếp hạng tư vấn viên; **không có chỉ tiêu / kế hoạch** để so; menu lẫn màn nhập liệu kế toán (Nhập từ MISA, Danh mục) | Thêm học viên đang học + thôi học trong kỳ, lãi/lỗ tháng, tiền hiện có, bảng tư vấn viên (ghi danh, doanh số, thực thu, nợ quá hạn) |
| **Kế toán trưởng** | Như BGĐ + sổ sách, cuối kỳ, khóa sổ, đối chiếu MISA | Đủ phân hệ, "thấy tất cả" | Trang chủ quá chung; phải mở nhiều trang để biết việc kế toán hôm nay | Góc "Kế toán" + chuyển qua lại các góc |
| **Kế toán viên** | Hôm nay thu bao nhiêu, ai đến hạn / quá hạn (kèm SĐT để gọi), chứng từ chờ ghi sổ, khoản phải hoàn | Danh sách ghi danh, phiếu thu, chứng từ | Không có danh sách "cần gọi nhắc"; không thấy tổng phải hoàn sau thanh lý HĐ | Thu hôm nay, đến hạn 7 ngày, chứng từ chờ ghi sổ, phải hoàn, danh sách cần thu kèm SĐT bấm gọi |
| **Trưởng phòng Tuyển sinh – KD** | Doanh số đội, từng tư vấn viên so chỉ tiêu, lead chờ ghi danh, học viên nợ của đội | Học viên, hoa hồng, KPI khối KD | **Không có chỉ tiêu theo tư vấn viên**; không xếp hạng đội | Bảng tư vấn viên trong tháng; doanh số / hoa hồng của chính mình |
| **Tư vấn viên** | Học viên của tôi phải nhắc đóng tiền, hoa hồng tháng này, doanh số của tôi | Danh sách học viên của mình, hoa hồng | Không có màn "việc hôm nay"; phải lọc tay | Góc "Việc tư vấn của tôi": doanh số, hoa hồng (tạm tính / đã duyệt), học viên đang học, danh sách cần nhắc |
| **Trưởng phòng Đào tạo** | Lớp đang chạy, sĩ số, tỷ lệ thôi học, học viên bỏ LMS, bảo lưu sắp quay lại, lớp sắp khai giảng | Học viên, chương trình & lớp, LMS | Không có màn theo **lớp**; đang thấy cả số tiền công nợ (không phải việc của phòng Đào tạo) | Góc "Đào tạo": bảng lớp đang chạy, sắp khai giảng, không vào LMS ≥14 ngày, bảo lưu hẹn quay lại |
| **Trưởng phòng HCNS** | Nhân sự theo khối, ai chưa có KPI, phân hạng đã chốt chưa, quỹ lương; tài sản, kho, hợp đồng | Đủ màn nhân sự + hành chính | Không có trang chủ | Góc "Nhân sự" + "Hành chính" |
| **Chuyên viên hành chính** | Sự cố đang mở, vật tư dưới định mức, hợp đồng đến kỳ trả tiền / hết hạn | Đủ màn | Vào "Yêu cầu của tôi" thay vì tổng quan việc | Góc "Hành chính" |
| **Mọi nhân viên** | Phiếu lương của tôi, tài sản tôi giữ, đề nghị của tôi | Chỉ "Yêu cầu của tôi" | **Không xem được phiếu lương của chính mình** | Trang **Phiếu lương của tôi** (6 tháng, tạm tính / đã chốt, in PDF), góc "Cá nhân" |
| **Học viên** | Lịch đóng tiền, đã đóng, còn nợ, QR chuyển khoản, xin bảo lưu, lịch học | **Không có** | Chưa có cổng học viên | Chưa làm (đề xuất bên dưới) |

## Phát hiện khi dùng thử

1. **Hoa hồng tháng cũ chưa duyệt thì P2 = 0 mãi**: phiếu lương của tư vấn viên Trần Thị Mai: tháng 8 có 2,4 triệu và tháng 9 có 0,54 triệu hoa hồng, nhưng chỉ tháng 10 được duyệt nên P2 tháng 8, 9 (và 11 đang chờ) đều = 0. Bảng lương có cảnh báo cho tháng đang xem, nhưng không ai được nhắc các tháng trước. Cần nhắc "hoa hồng tháng X chưa duyệt" cho mọi tháng đã qua, không chỉ tháng đang chọn.
2. **Kỳ mặc định cố định 11/2026** trong khi hôm nay là 20/12/2026: người dùng phải tự đổi tháng. Nên mặc định là tháng trước (kỳ vừa đóng) theo ngày hiện tại.
3. Trưởng phòng Đào tạo đang có `hv.view` nên thấy đủ số tiền công nợ; nên tách quyền "xem học viên" và "xem tiền".
4. BGĐ thấy các màn nhập liệu kế toán (Nhập từ MISA, Danh mục kế toán) dù chỉ có quyền xem: nên ẩn màn thao tác khi chỉ có quyền xem.

## Đề xuất tiếp (chưa làm, chờ Ngọc chọn)

1. **Cổng học viên** (đăng nhập bằng SĐT + mã OTP hoặc link riêng): lịch đóng tiền, biên lai, QR VietQR, xin bảo lưu / chấm dứt có lưu vết. Đây là điểm bán hàng rõ khi chào cho đơn vị đào tạo khác (giảm việc gọi nhắc).
2. **Chỉ tiêu tuyển sinh** theo tư vấn viên / tháng → dashboard thực hiện so kế hoạch cho BGĐ và TP Kinh doanh.
3. Nhắc hoa hồng cũ chưa duyệt; kỳ mặc định theo ngày hiện tại.
4. Tách quyền xem tiền khỏi xem học viên.
