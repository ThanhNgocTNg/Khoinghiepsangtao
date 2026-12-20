# Kế hoạch kinh doanh phần mềm quản lý đào tạo

> Bản chép từ tài liệu gốc trên Claude: https://claude.ai/artifact/WZGw873gahyD6VdUL1x3Wj (xuất ngày 2026-12-20). Bản gốc có thể đã được sửa sau ngày này; hình nhúng không xuất được.

Dec 19, 2026 · @Thành Ngọc

## Tóm tắt

Nên chọn hướng 3, nhưng thu hẹp lại: **phần mềm vận hành và dòng tiền học viên cho doanh nghiệp đào tạo nghề/kỹ năng người lớn quy mô 300–5.000 học viên/năm** (bootcamp lập trình kiểu Rikkei, tiếng Nhật/du học/XKLĐ, kế toán thực hành, marketing...). Không nên vào hướng 1 trước, vì phân khúc trung tâm nhỏ đã có nhiều phần mềm giá 0–600 nghìn đồng/tháng.

- **Khoảng trống:** phần mềm cho trung tâm nhỏ thì rẻ nhưng nông; phần mềm lớn (MISA AMIS, Odoo, CRM chung) thì không hiểu nghiệp vụ đào tạo. Ở giữa là các doanh nghiệp đào tạo thu học phí 10–80 triệu đồng/khóa, có đội tư vấn tuyển sinh, trả góp, học bổng, hoàn phí, nhưng vẫn quản lý bằng Excel + Google Sheet + nhóm Zalo.
- **Định vị:** không làm “phần mềm kế toán” (đó là sân của MISA). Làm lớp nghiệp vụ nằm giữa: hành trình học viên từ lead đến có việc làm, công nợ học phí từng học viên, đối soát chuyển khoản tự động, hoa hồng tư vấn viên, cảnh báo học viên có nguy cơ bỏ học, rồi đẩy số liệu sang phần mềm kế toán và hóa đơn điện tử.
- **Giá đề xuất:** 2,5–8 triệu đồng/tháng mỗi doanh nghiệp, cộng phí triển khai 15–40 triệu. Chỉ cần 20 khách là đạt khoảng 80–100 triệu đồng doanh thu định kỳ mỗi tháng.
- **Mục tiêu 12 tháng:** 3 khách thử nghiệm có trả phí ở tháng 4, 20 khách trả phí ở tháng 12. Rikkei Edu Prototype v0.3.0 đã có khoảng 60% MVP, nên Rikkei có thể là khách thử nghiệm đầu tiên và giai đoạn xây MVP rút còn khoảng 8–10 tuần (xem phần đối chiếu).
- **Hướng 2 (dịch vụ tự động hóa):** nên làm song song để có tiền mặt, nhưng chỉ nhận khách trong ngành đào tạo. Mỗi dự án vừa trả lương cho bạn, vừa là buổi khảo sát khách hàng miễn phí, vừa là nguồn tính năng cho sản phẩm.

## Thị trường Việt Nam

Thị trường đào tạo ngoài nhà trường lớn và đang tăng, nhưng chia thành hai phân khúc có nhu cầu phần mềm rất khác nhau. Chưa có số liệu chính thức về tổng số trung tâm; các con số dưới đây là chỉ báo, cần kiểm chứng bằng phỏng vấn.

- **Quy mô chi tiêu:** chi tiêu bình quân cho giáo dục đào tạo khoảng 9,5 triệu đồng/người đi học/năm 2024, tăng khoảng 36% so với 2022. Riêng thị trường tiếng Anh tăng trên 10%/năm giai đoạn 2019–2024; doanh thu các chuỗi có thương hiệu ước khoảng 540 triệu USD năm 2024 ([EY](https://www.ey.com/vi_vn/insights/strategy/thi-truong-dao-tao-tieng-anh-tai-viet-nam-cuoc-dua-chuan-hoa-va-mo-rong-tang-truong)).
- **Phân hóa:** các chuỗi lớn chiếm ưu thế ở Hà Nội và TP.HCM (gần 80% doanh thu chuỗi), trung tâm nhỏ cạnh tranh bằng giá. Chuỗi lớn thường tự xây hệ thống hoặc dùng ERP; trung tâm nhỏ dùng phần mềm giá rẻ hoặc Excel.
- **Luật mới tạo nhu cầu:** từ 14/02/2025, dạy thêm có thu tiền phải đăng ký kinh doanh và công khai môn học, lịch, người dạy, mức thu trước khi tuyển sinh ([Thông tư 29/2024](https://luatvietnam.vn/tin-van-ban-moi/day-them-ngoai-nha-truong-phai-dang-ky-kinh-doanh-tu-14-02-2025-186-100584-article.html)). Từ 01/01/2026, hộ kinh doanh bỏ thuế khoán, tự kê khai; hộ doanh thu từ 1 tỷ đồng/năm phải dùng hóa đơn điện tử ([VOH](https://voh.com.vn/kinh-te/tu-112026-chinh-thuc-bo-thue-khoan-chuyen-sang-ke-khai-thue-642709.html)). Trung tâm phải ghi nhận doanh thu minh bạch hơn, đây là lý do để họ bỏ Excel.

|  | Hướng 1: trung tâm gia sư, lớp học thêm | Hướng 3: doanh nghiệp đào tạo kiểu Rikkei |
| --- | --- | --- |
| Quy mô một khách | 20–300 học viên, 1–3 cơ sở | 300–5.000 học viên/năm, nhiều lớp, có phòng tuyển sinh |
| Học phí | 0,3–3 triệu đồng/tháng | 10–80 triệu đồng/khóa, hay trả góp |
| Người ra quyết định | Chủ trung tâm, tự làm mọi việc | CEO/CFO, trưởng đào tạo, trưởng tuyển sinh |
| Nỗi đau chính | Điểm danh, nhắc học phí, báo phụ huynh | Công nợ, hoa hồng sales, tỷ lệ bỏ học, báo cáo cho chủ |
| Sẵn sàng trả | 0–600 nghìn đồng/tháng | 3–15 triệu đồng/tháng nếu tiết kiệm được 1 nhân sự |
| Cạnh tranh | Rất đông, có bản miễn phí | Ít sản phẩm chuyên, chủ yếu ERP chung |
| Cách bán | Tự đăng ký, marketing số | Bán trực tiếp, demo, triển khai |

Hai hướng là cùng một thị trường nhưng khác hẳn cách bán. Hướng 3 cần ít khách hơn rất nhiều để sống được, hợp với một founder kỹ thuật bán trực tiếp.

## Đối thủ và giá

Phân khúc trung tâm nhỏ đã có giá sàn rất thấp, có cả bản miễn phí. Phân khúc doanh nghiệp đào tạo vừa chủ yếu bị phục vụ bởi ERP/CRM chung hoặc phần mềm tính phí theo đầu học viên.

| Sản phẩm | Nhắm tới | Giá công bố | Điểm đáng chú ý |
| --- | --- | --- | --- |
| [LopHoc.app](https://lophoc.app/) | Trung tâm nhỏ, gia sư | Free; gói trả phí khoảng 119–499 nghìn đồng/tháng | VietQR tự khớp hóa đơn, sổ liên lạc qua link, lương giáo viên theo buổi |
| [CenterPro](https://centerpro.vn/bang-gia/) | Trung tâm 1–4 cơ sở | Free (70 học viên); 199–599 nghìn đồng/tháng; 14,999 triệu trọn đời | Có ZNS báo điểm danh, học phí; nhân sự, chấm công |
| [Bado Edu](https://bado.vn/phi-dich-vu/nang-khieu-giao-duc-tre-em) | Trung tâm năng khiếu trẻ em | 135–170 nghìn đồng/tháng | Thu ngân, hóa đơn điện tử, kho, công nợ |
| [Easy Edu](https://fptshop.com.vn/tin-tuc/giai-tri/phan-mem-easy-edu-192476) (EMSO) | Trung tâm đến chuỗi nhiều chi nhánh | Có bản miễn phí, không công bố bảng giá | Đủ CRM, đào tạo, tài chính, HRM, thi online |
| KiotViet Giáo dục | Trung tâm nhỏ, vừa | 3,24–5,88 triệu đồng/năm ([Flyer](https://flyer.vn/phan-mem-quan-ly-trung-tam-tieng-anh/)) | Mạnh thu tiền, hóa đơn; gốc bán lẻ nên nghiệp vụ đào tạo nông |
| DotB | Chuỗi, nhiều chi nhánh | 5.000–15.000 đồng/học viên/tháng ([Flyer](https://flyer.vn/phan-mem-quan-ly-trung-tam-tieng-anh/)) | CRM tuyển sinh, KPI; triển khai lâu |
| [MISA AMIS](https://amis.misa.vn/giai-phap/giao-duc-va-dao-tao/), Odoo | Doanh nghiệp mọi ngành | Theo module, không riêng cho đào tạo | Kế toán, nhân sự mạnh; phải tự cấu hình nghiệp vụ học viên |
| Canvas, Moodle, TalentLMS | Dạy và học online | Từ miễn phí đến hàng chục nghìn USD/năm | Là LMS, không có tuyển sinh, học phí |

Nhận xét:

- Ai cũng có “học viên, lớp, điểm danh, học phí”. Cạnh tranh ở tính năng này là đua giá về 0.
- Chưa thấy sản phẩm nào lấy **công nợ và dòng tiền theo từng học viên** làm trung tâm: trả góp nhiều đợt, học bổng, hoàn phí theo điều kiện, chuyển lớp, bảo lưu, doanh thu ghi nhận theo tiến độ khóa học.
- Chưa thấy sản phẩm nào theo dõi **đầu ra** (thực tập, có việc làm, đối tác tuyển dụng), là thứ bootcamp dùng để bán khóa học.
- Giá công bố lấy từ trang của từng hãng hoặc bài tổng hợp, có thể đã đổi; cần kiểm tra lại trước khi chốt giá.

## Khoảng trống và định vị

Định vị đề xuất: **“Biết từng học viên đang nợ bao nhiêu, học tới đâu, có sắp bỏ không, và mỗi tháng công ty thực thu bao nhiêu” cho doanh nghiệp đào tạo người lớn.** Đây là câu CEO và kế toán trưởng hỏi mỗi tuần, và hiện phải ghép 3–4 file Excel mới trả lời được.

Năm điểm khác biệt, xếp theo thứ tự xây:

1. **Hành trình học viên một dòng:** lead → đặt cọc → đang học → có nguy cơ → bảo lưu/chuyển lớp → tốt nghiệp → có việc. Mỗi trạng thái gắn với tiền và người phụ trách.
2. **Sổ công nợ từng học viên:** lịch trả góp, học bổng, giảm giá, hoàn phí theo điều khoản; VietQR riêng cho từng đợt và tự đối soát với sao kê ngân hàng.
3. **Doanh thu thực hiện vs tiền đã thu:** tự tính doanh thu ghi nhận theo buổi đã học, phần còn lại là doanh thu chưa thực hiện. Kế toán cần con số này, phần mềm trung tâm nhỏ không có.
4. **Hoa hồng và KPI tư vấn viên:** hoa hồng chỉ trả khi học viên đóng đủ đợt, tự thu hồi khi hoàn phí; lương giảng viên theo buổi.
5. **Cảnh báo bỏ học:** kết hợp vắng học, nộp bài trễ, trễ đóng tiền để báo sớm cho người chăm sóc học viên. Sau này có thể dùng AI tóm tắt tình trạng từng lớp.

Những thứ cố ý **không làm** trong năm đầu:

- Sổ kế toán đầy đủ, báo cáo thuế, bảng lương có bảo hiểm: xuất sang MISA/Excel và kết nối nhà cung cấp hóa đơn điện tử thay vì tự xây. Đây là chỗ ý tưởng ban đầu (kế toán + tài chính + nhân sự) dễ biến thành ERP quá to cho một người.
- LMS dạy online: tích hợp Google Classroom, Moodle hoặc LMS hiện có của khách.
- App phụ huynh cho trẻ em: đó là bài toán của hướng 1.

Hướng 1 vẫn có thể mở sau 12–18 tháng bằng một gói tự phục vụ rút gọn trên cùng nền tảng, khi sản phẩm đã ổn và có case study.

## Đối chiếu với Rikkei Edu Prototype (v0.3.0)

Prototype đã làm được khoảng 60% MVP đề xuất, và đúng phần khó nhất: công nợ theo đợt, hoàn phí, hoa hồng có thu hồi, phân quyền theo phạm vi dữ liệu. Phần còn thiếu chủ yếu là những thứ giúp khách tự chuyển sang và thu tiền nhanh hơn, cộng với việc biến một công cụ nội bộ cho Rikkei thành sản phẩm cho nhiều khách. Đối chiếu dựa trên [mã nguồn v0.3.0](https://github.com/ThanhNgocTNg/RikkeiEduPrototype), [PROGRESS.md](https://github.com/ThanhNgocTNg/RikkeiEduPrototype/blob/main/docs/PROGRESS.md) và [PRD](https://claude.ai/artifact/53gECrpRTTftC6h4h59VRJ).

| Tính năng MVP đề xuất | Trong prototype | Việc cần làm |
| --- | --- | --- |
| Hồ sơ và trạng thái học viên | Có: ghi danh, trạng thái (đang học, bảo lưu, thôi học, hoàn thành), nhật ký đổi trạng thái | Thêm trạng thái lead/đặt cọc và có việc làm |
| Import từ Excel | Chưa có | Làm sớm: là điều kiện để khách bỏ Excel |
| Danh mục khóa, lớp, bảng giá | Chỉ có dữ liệu mẫu | Màn quản lý danh mục và chính sách ưu đãi |
| Lịch, điểm danh | Chưa có | Điểm danh trên điện thoại cho giảng viên, cũng là dữ liệu cho cảnh báo bỏ học |
| Hợp đồng học phí, trả góp, phiếu thu, hoàn phí | Có: 3 kiểu chia đợt, phiếu thu, hoàn phí, công nợ và số ngày quá hạn | Cho phép tự định nghĩa lịch trả góp, học bổng |
| VietQR và đối soát chuyển khoản | Chưa có | Ưu tiên cao: đây là điểm “wow” khi demo |
| Nhắc đóng tiền qua Zalo/email | Chưa có | Ưu tiên cao, bắt đầu bằng email và mẫu tin Zalo sao chép |
| Hoa hồng tư vấn viên | Có: 4% trên thực thu, thu hồi khi hoàn phí, duyệt theo tháng, tư vấn viên chỉ thấy dữ liệu của mình | Cho cấu hình tỷ lệ theo chương trình/khách |
| Lương giảng viên theo buổi | Chưa (có lương 3P theo hạng, riêng cho Rikkei) | Cần điểm danh trước |
| Bảng điều khiển CEO | Có tổng quan công nợ; chưa có doanh thu đã thực hiện (TK 3387 nằm ở GĐ4, chưa làm) | Thêm doanh thu ghi nhận theo buổi học và số học viên có nguy cơ |
| Xuất sang MISA/Excel | Có xuất dữ liệu và CSV bảng lương | Xuất sổ thu chi theo mẫu MISA |
| Phân quyền, nhật ký | Có: vai trò, phạm vi dữ liệu, nhật ký, kiểm tra quyền ở server, test tự động | Giữ nguyên |

**Những thứ prototype có mà MVP không cần:** lương 3P, phân hạng L1–L5, đợt thưởng P3, thuế TNCN. Đây là quy chế riêng của Rikkei và là sân của MISA AMIS. Nên tách thành module tùy chọn, không đưa vào gói bán cho khách thứ hai trở đi. PRD cũng định làm GĐ3 Hành chính và GĐ4 Kế toán đầy đủ theo TT 99/2025; với hướng sản phẩm, nên dừng ở doanh thu chờ phân bổ và xuất sang MISA.

**Việc nền tảng trước khi bán cho khách thứ hai:**

1. Nhiều khách trên một hệ thống: thêm mã tổ chức vào mọi bản ghi, tách cấu hình (logo, vai trò, chính sách hoa hồng, kiểu chia đợt) khỏi mã nguồn.
2. Chuyển `data/db.json` sang PostgreSQL, sao lưu tự động, HTTPS, lưu phiên đăng nhập bền (đã có trong mục Việc tiếp theo của PROGRESS.md).
3. Bỏ thương hiệu Rikkei khỏi giao diện và dữ liệu mẫu, làm bộ dữ liệu demo trung tính.

**Câu hỏi cần chốt ngay: quyền sở hữu mã nguồn.** Nếu bạn làm prototype khi là nhân viên hoặc theo hợp đồng với Rikkei, mã có thể thuộc về Rikkei. Trước khi bán cho nơi khác, nên thỏa thuận bằng văn bản: ví dụ Rikkei được dùng miễn phí hoặc giảm giá lâu dài, đổi lại bạn giữ quyền thương mại hóa và được nêu Rikkei làm khách hàng tham chiếu.

## Kế hoạch kinh doanh

### Khách hàng mục tiêu

Khách đầu tiên là doanh nghiệp đào tạo người lớn ở Hà Nội và TP.HCM, 300–5.000 học viên/năm, học phí từ 10 triệu đồng/khóa, có ít nhất 3 tư vấn tuyển sinh và 1 kế toán.

- **Nhóm ưu tiên 1:** bootcamp lập trình, data, AI, test (kiểu Rikkei Academy). Bạn hiểu ngành IT nên bán dễ hơn.
- **Nhóm ưu tiên 2:** trung tâm tiếng Nhật/Hàn gắn với du học, XKLĐ. Học phí cao, nhiều đợt đóng, cần theo dõi hồ sơ.
- **Nhóm ưu tiên 3:** đào tạo kế toán thực hành, marketing, thiết kế, IELTS cho người đi làm.
- **Người mua:** CEO hoặc COO. **Người dùng hằng ngày:** kế toán, trưởng tuyển sinh, giáo vụ. **Người có thể chặn:** kế toán trưởng, nên phải xuất được số liệu đúng mẫu họ dùng.

### Tính năng MVP (12–16 tuần)

- [ ] Hồ sơ học viên và trạng thái hành trình; import từ Excel/Google Sheet hiện có (rất quan trọng để khách chuyển sang nhanh)
- [ ] Khóa, lớp, lịch, điểm danh trên điện thoại cho giảng viên
- [ ] Hợp đồng học phí: gói, giảm giá, học bổng, lịch trả góp; phiếu thu và VietQR từng đợt
- [ ] Đối soát chuyển khoản (webhook ngân hàng qua dịch vụ trung gian, hoặc import sao kê)
- [ ] Nhắc đóng tiền và lịch học qua Zalo OA/ZNS và email
- [ ] Hoa hồng tư vấn viên, lương giảng viên theo buổi
- [ ] Bảng điều khiển cho CEO: tiền đã thu, công nợ, doanh thu đã thực hiện, số học viên có nguy cơ bỏ học
- [ ] Xuất sổ thu chi và doanh thu theo mẫu MISA/Excel; phân quyền theo vai, nhật ký sửa đổi

Để sau MVP: theo dõi việc làm sau tốt nghiệp, cổng học viên, kết nối hóa đơn điện tử, CRM lead từ Facebook/TikTok, AI tóm tắt tình trạng lớp.

### Giá

| Gói | Học viên đang học | Giá (đồng/tháng, trả năm) | Ghi chú |
| --- | --- | --- | --- |
| Khởi đầu | Đến 300 | 2.500.000 | Đủ MVP, 1 cơ sở |
| Tăng trưởng | Đến 1.000 | 5.500.000 | Nhiều cơ sở, hoa hồng, cảnh báo bỏ học |
| Doanh nghiệp | Trên 1.000 | Từ 9.000.000 | Tích hợp riêng, hỗ trợ ưu tiên |
| Phí triển khai |  | 15–40 triệu, một lần | Chuyển dữ liệu, cấu hình, đào tạo |

Lý do giá: DotB tính 5.000–15.000 đồng/học viên/tháng, tức 5–15 triệu cho 1.000 học viên. Một nhân viên kế toán/giáo vụ tốn 10–15 triệu/tháng. Mức 2,5–5,5 triệu dễ biện minh nếu tiết kiệm nửa nhân sự hoặc thu được thêm 1–2 khoản nợ học phí mỗi tháng. Phí triển khai giúp có tiền mặt sớm và lọc khách nghiêm túc. Khách thử nghiệm đầu tiên: giảm 50% năm đầu đổi lấy phản hồi hằng tuần và được dùng tên làm case study.

### Kênh bán

1. **Mạng lưới trực tiếp:** liệt kê 100 doanh nghiệp đào tạo ở Hà Nội/TP.HCM, nhắn LinkedIn/Facebook cho CEO, xin 30 phút phỏng vấn về cách họ quản lý học phí. Không chào hàng ngay.
2. **Dịch vụ tự động hóa làm cửa vào:** nhận dự án nhỏ (đồng bộ lead, nhắc học phí, báo cáo tự động), rồi chuyển khách sang sản phẩm.
3. **Nội dung chuyên môn:** viết về cách ghi nhận doanh thu học phí, kê khai thuế 2026 cho trung tâm, mẫu Excel miễn phí để thu email.
4. **Giới thiệu:** giảm 1 tháng phí cho mỗi khách giới thiệu; hợp tác với dịch vụ kế toán thuê ngoài đang làm sổ cho trung tâm.

### Chi phí 12 tháng (ước tính, chưa tính lương founder)

| Hạng mục | Ước tính (triệu đồng) | Ghi chú |
| --- | --- | --- |
| Hạ tầng cloud, sao lưu, giám sát | 25–50 | 2–4 triệu/tháng |
| Công cụ AI lập trình, SaaS khác | 15–30 |  |
| Zalo OA, ZNS, email, SMS | 5–15 | ZNS tính theo tin, nên chuyển phí cho khách |
| Thành lập công ty, kế toán dịch vụ, hóa đơn | 20–30 |  |
| Marketing, gặp khách, sự kiện ngành | 20–40 |  |
| CS/triển khai bán thời gian từ tháng 7 | 40–70 | 7–12 triệu/tháng |
| **Tổng** | **125–235** | Dự phòng thêm 20% |

Các con số chi phí là ước tính của mình, chưa lấy báo giá. Nếu đạt 20 khách trả trung bình 4 triệu/tháng, doanh thu định kỳ là 80 triệu/tháng, đủ hoà vốn vận hành và trả lương một người.

## Lộ trình 12 tháng

Mỗi giai đoạn có một điều kiện để đi tiếp. Không đạt thì dừng lại điều chỉnh, không code thêm.

| Giai đoạn | Việc chính | Điều kiện để đi tiếp |
| --- | --- | --- |
| Tháng 1: Khảo sát | Chốt thỏa thuận quyền sở hữu mã với Rikkei; demo prototype khi phỏng vấn 20 doanh nghiệp đào tạo; xin file Excel mẫu (ẩn danh); nhận 1–2 dự án tự động hóa | Ít nhất 10/20 nơi nói công nợ học phí hoặc hoa hồng là nỗi đau top 3; 3 nơi đồng ý thử |
| Tháng 2–4: MVP với 3 khách thử nghiệm | Tách prototype Rikkei thành bản nhiều khách trên PostgreSQL; thêm import Excel, VietQR + đối soát, nhắc nợ, điểm danh; chạy song song với Excel của khách; gặp khách hằng tuần | 3 khách trả tiền (kể cả giảm giá) và dùng hằng ngày |
| Tháng 5–6: Khách thật đầu tiên | Bỏ Excel hẳn ở khách thử nghiệm; viết 2 case study; chuẩn hóa quy trình triển khai dưới 2 tuần | 6–8 khách trả phí, doanh thu định kỳ 20–30 triệu/tháng |
| Tháng 7–9: Lặp lại bán hàng | Thuê CS/triển khai bán thời gian; ra cảnh báo bỏ học, theo dõi việc làm; kênh giới thiệu | 12–15 khách, tỷ lệ rời bỏ dưới 3%/tháng |
| Tháng 10–12: Mở rộng | Kết nối hóa đơn điện tử; thử gói rút gọn cho hướng 1; cân nhắc gọi vốn thiên thần | 20 khách, doanh thu định kỳ 80–100 triệu/tháng |

Chỉ số theo dõi hằng tháng: số khách trả phí, doanh thu định kỳ, số ngày từ ký đến dùng thật, tỷ lệ rời bỏ, số người dùng hoạt động mỗi tuần tại mỗi khách.

## Hướng 2: dịch vụ tự động hóa làm dòng tiền song song

Nên làm, nhưng chỉ trong ngành đào tạo và giới hạn tối đa 40% thời gian. Nếu nhận mọi loại khách, bạn sẽ thành agency và không bao giờ xong sản phẩm.

- **Điểm mạnh:** có tiền ngay từ tháng 1; rào cản thấp với người vibe code giỏi; công cụ (n8n, Make, Google Apps Script, Zalo OA API) rẻ hoặc miễn phí nếu tự host.
- **Điểm yếu:** rất nhiều người đang bán dịch vụ n8n/AI agent nên giá bị ép; doanh thu theo dự án không lặp lại; bảo trì nhiều luồng nhỏ cho nhiều khách rất tốn công.
- **Gói dịch vụ gợi ý cho trung tâm:** lead từ Facebook/TikTok/form về Google Sheet hoặc CRM, tự chia cho tư vấn viên và nhắn Zalo chào; nhắc học phí tự động; báo cáo doanh thu tuần gửi CEO; chatbot trả lời câu hỏi khóa học.
- **Giá gợi ý (ước tính, cần thử thị trường):** 5–30 triệu đồng/dự án và 1–3 triệu đồng/tháng bảo trì. Mục tiêu 20–40 triệu đồng/tháng trong 6 tháng đầu, đủ nuôi bạn.
- **Quy tắc chuyển đổi:** mỗi luồng tự động hóa làm đến lần thứ ba cho khách khác nhau thì đưa vào sản phẩm. Khách dịch vụ là khách đầu tiên được mời dùng sản phẩm.
- **Khi nào giảm dịch vụ:** khi doanh thu định kỳ của sản phẩm vượt doanh thu dịch vụ, thường vào khoảng tháng 8–10 nếu đúng kế hoạch.

## Rủi ro và bước tiếp theo

| Rủi ro | Cách giảm |
| --- | --- |
| Doanh nghiệp đào tạo lớn tự xây hệ thống hoặc đã gắn với MISA/Odoo | Nhắm nhóm 300–5.000 học viên chưa có đội IT; tích hợp với MISA thay vì cạnh tranh |
| Dữ liệu tiền bạc, cá nhân nhạy cảm (Nghị định 13/2023 về dữ liệu cá nhân) | Phân quyền, nhật ký, sao lưu hằng ngày, hợp đồng xử lý dữ liệu ngay từ khách đầu |
| Code vibe chạy được nhưng sai số tiền | Viết test cho mọi phép tính công nợ, hoa hồng, doanh thu; đối chiếu với Excel của khách trong giai đoạn thử |
| Phình thành ERP | Giữ danh sách “không làm” ở trên; mỗi tính năng mới phải có 3 khách xin |
| Chu kỳ bán dài (1–3 tháng) | Dùng dịch vụ tự động hóa nuôi dòng tiền trong lúc chờ |

Bước tiếp theo trong 2 tuần tới:

- [ ] Lập danh sách 100 doanh nghiệp đào tạo (bootcamp IT, tiếng Nhật/du học, kế toán thực hành) kèm CEO và kênh liên hệ
- [ ] Viết bộ 10 câu hỏi phỏng vấn về học phí, công nợ, hoa hồng, báo cáo
- [ ] Đặt 10 cuộc phỏng vấn đầu tiên
- [ ] Dựng trang giới thiệu dịch vụ tự động hóa cho trung tâm đào tạo
- [ ] Kiểm tra lại giá đối thủ và dùng thử 2–3 sản phẩm (LopHoc, CenterPro, Easy Edu)

### Nguồn

- [EY: Thị trường đào tạo tiếng Anh tại Việt Nam](https://www.ey.com/vi_vn/insights/strategy/thi-truong-dao-tao-tieng-anh-tai-viet-nam-cuoc-dua-chuan-hoa-va-mo-rong-tang-truong)
- [LuatVietnam: Dạy thêm ngoài nhà trường phải đăng ký kinh doanh từ 14/02/2025](https://luatvietnam.vn/tin-van-ban-moi/day-them-ngoai-nha-truong-phai-dang-ky-kinh-doanh-tu-14-02-2025-186-100584-article.html)
- [VOH: Từ 1/1/2026 bỏ thuế khoán, chuyển sang kê khai](https://voh.com.vn/kinh-te/tu-112026-chinh-thuc-bo-thue-khoan-chuyen-sang-ke-khai-thue-642709.html)
- [CenterPro: Bảng giá](https://centerpro.vn/bang-gia/)
- [Bado: Bảng giá Bado Edu](https://bado.vn/phi-dich-vu/nang-khieu-giao-duc-tre-em)
- [LopHoc.app](https://lophoc.app/)
- [FPT Shop: Phần mềm Easy Edu](https://fptshop.com.vn/tin-tuc/giai-tri/phan-mem-easy-edu-192476)
- [Flyer: Top 10 phần mềm quản lý trung tâm tiếng Anh 2026](https://flyer.vn/phan-mem-quan-ly-trung-tam-tieng-anh/) (bài của một đơn vị bán phần mềm, giá KiotViet và DotB lấy từ đây)
- [MISA AMIS: Giải pháp giáo dục và đào tạo](https://amis.misa.vn/giai-phap/giao-duc-va-dao-tao/)
