# PRD – Hệ thống quản trị nội bộ Rikkei Education (HCNS & Kế toán)

> Bản chép từ tài liệu gốc trên Claude: https://claude.ai/artifact/53gECrpRTTftC6h4h59VRJ (xuất ngày 2026-12-20). Bản gốc có thể đã được sửa sau ngày này; hình nhúng không xuất được.

Dec 6, 2026 · @Thành Ngọc

## 1. Tổng quan

Một web app nội bộ duy nhất cho phòng Hành chính – Nhân sự (HCNS) và Kế toán, thay cho Excel rời rạc: học viên – học phí – hoa hồng, nhân sự – lương – thưởng, tài sản – văn phòng phẩm, và sổ sách kế toán đều dùng chung một dữ liệu.

### 1.1 Bối cảnh doanh nghiệp

- [Rikkei Education](https://rikkei.edu.vn) thuộc hệ sinh thái Rikkeisoft, có cơ sở tại Hà Nội, TP.HCM và Fukuoka (8 chi nhánh), hơn 8.000 học viên và khoảng 20 chương trình đào tạo.
- Hệ dài hạn: chương trình liên kết đại học (Cử nhân CNTT, Cử nhân QTKD với PTIT), chuyên ngành liên kết HUST/NEU.
- Hệ ngắn hạn: bootcamp lập trình (Java Backend, AI Builder, Data Analysis, Cyber Security, BrSE…), ngoại ngữ (tiếng Nhật JLPT, tiếng Trung), đào tạo nhân lực đi Nhật.
- Hệ quả cho thiết kế: phải hỗ trợ **nhiều chi nhánh**, **nhiều loại chương trình** với cách thu học phí khác nhau (một lần, nhiều đợt, theo kỳ/học kỳ, trả góp), và **nhiều đối tác** (trường ĐH, doanh nghiệp tuyển dụng).

### 1.2 Mục tiêu

1. Biết ngay mỗi học viên còn nợ bao nhiêu, đến hạn khi nào, ai tư vấn và được hoa hồng bao nhiêu.
2. Tính lương hàng tháng tự động, và khi sếp đổi cơ chế lương/thưởng thì **HR tự cấu hình được trên giao diện, không phải nhờ dev sửa code**.
3. Kiểm soát tài sản, văn phòng phẩm, cơ sở vật chất theo từng chi nhánh.
4. Có sổ sách kế toán và báo cáo tài chính theo chế độ kế toán hiện hành (Thông tư 99/2025/TT-BTC, áp dụng từ 01/01/2026, thay Thông tư 200).
5. Ban giám đốc xem được doanh thu, chi phí, dòng tiền, công nợ theo chi nhánh / chương trình trên một dashboard.

### 1.3 Ngoài phạm vi (giai đoạn đầu)

- Không thay LMS / hệ thống học tập (điểm danh lớp, bài tập) – chỉ đồng bộ trạng thái học viên.
- Không làm CRM tuyển sinh đầy đủ (lead, chiến dịch marketing) – chỉ ghi nhận tư vấn viên của học viên đã đăng ký.
- Không tự phát hành hóa đơn điện tử – kết nối nhà cung cấp HĐĐT (MISA meInvoice, Viettel, VNPT…) qua API ở giai đoạn sau.

### 1.4 Người dùng và vai trò

| Vai trò | Dùng để làm gì | Phạm vi dữ liệu |
| --- | --- | --- |
| Ban giám đốc (BGĐ) | Xem dashboard, duyệt chi lớn, duyệt cơ chế lương/thưởng mới | Toàn công ty |
| Kế toán trưởng | Duyệt chứng từ, khóa sổ, lập báo cáo tài chính, báo cáo thuế | Toàn công ty |
| Kế toán viên | Thu/chi, công nợ, hạch toán, đối chiếu ngân hàng | Theo chi nhánh được giao |
| Trưởng phòng HCNS | Duyệt bảng lương, cấu hình cơ chế lương/thưởng, duyệt mua sắm | Toàn công ty |
| Chuyên viên nhân sự (C&B) | Hồ sơ nhân viên, chấm công, tính lương, thưởng/phạt | Theo chi nhánh |
| Chuyên viên hành chính | Tài sản, văn phòng phẩm, cơ sở vật chất, yêu cầu mua sắm | Theo chi nhánh |
| Nhân viên tuyển sinh / Tư vấn viên | Xem học viên mình tư vấn, công nợ của họ, hoa hồng của mình | Chỉ dữ liệu của mình |
| Trưởng bộ phận (bất kỳ) | Duyệt đề xuất của nhân viên dưới quyền (mua sắm, tạm ứng, thưởng) | Phòng ban của mình |
| Nhân viên (self-service) | Xem phiếu lương, tạo đề xuất cấp VPP, tạm ứng | Chỉ của mình |

## 2. Bắt đầu từ đâu: lộ trình theo giai đoạn

Đừng làm cả bốn module cùng lúc. Làm phần nền tảng dùng chung trước, sau đó **Học viên và học phí** là MVP: đây là nơi tiền vào, dữ liệu công nợ và hoa hồng đang rối nhất, và các module sau đều cần nó.

*Diagram: Làm nền tảng trước, rồi học phí và công nợ: chỗ tiền vào (Lộ trình · 5 giai đoạn, 4 cổng nghiệm thu)*

Thứ tự này có lý do: hoa hồng (GĐ 1) là đầu vào của lương (GĐ 2); lương, tài sản và mua sắm (GĐ 2–3) là đầu vào của kế toán (GĐ 4). Kế toán làm sau cùng thì chỉ cần nhận bút toán tự sinh, không phải nhập lại.

Việc nên làm ngay tuần này:

- [ ] Gom các file Excel đang dùng: danh sách học viên – công nợ, bảng lương 3P, bảng hoa hồng, danh sách tài sản.
- [ ] Trả lời các câu hỏi ở Mục 10 với BGĐ và từng phòng.
- [ ] Giao team dev đọc Mục 7, 8, 9 và dựng Giai đoạn 0.

## 3. Module Quản lý học viên

Trục chính của module là **Ghi danh (Enrollment)**: một học viên có thể học nhiều khóa, mỗi lần ghi danh có học phí, lịch thu, công nợ và tư vấn viên riêng. Đừng gắn học phí trực tiếp vào hồ sơ học viên.

### 3.1 Danh mục nền

- **Chương trình đào tạo**: tên, hệ (Ngắn hạn / Dài hạn), loại (Lập trình, Ngoại ngữ, Liên kết đại học, Nhân lực Nhật Bản…), đối tác liên kết (PTIT, HUST, NEU…), thời lượng chuẩn, trạng thái mở/đóng tuyển.
- **Khóa / Lớp (cohort)**: mã lớp, chương trình, chi nhánh, ngày khai giảng, ngày kết thúc dự kiến, sĩ số tối đa, giảng viên chủ nhiệm, trạng thái (Đang tuyển, Đang học, Đã kết thúc, Hủy).
- **Bảng giá học phí**: theo chương trình + hiệu lực từ ngày – đến ngày (giá thay đổi không làm sai giá học viên cũ).
- **Chính sách ưu đãi**: học bổng, giảm giá sớm, giảm giá nhóm, ưu đãi đối tác; kiểu % hoặc số tiền cố định; có thể cộng dồn hay không; cần duyệt hay không.
- **Mẫu lịch thu**: Thu 1 lần · Nhiều đợt (ví dụ 30% – 40% – 30%) · Theo học kỳ · Trả góp hàng tháng. Mỗi đợt có % hoặc số tiền và số ngày đến hạn tính từ ngày khai giảng.

### 3.2 Hồ sơ học viên

- Mã học viên tự sinh, họ tên, ngày sinh, giới tính, CCCD, SĐT, email, địa chỉ, trường/ngành đang học, ảnh, tài liệu đính kèm (CCCD, hợp đồng, cam kết việc làm).
- Người bảo lãnh / phụ huynh (tên, SĐT, quan hệ) – quan trọng với sinh viên hệ dài hạn.
- Nguồn đến (Facebook, giới thiệu, đối tác trường, sự kiện…) và **tư vấn viên phụ trách**.
- Chống trùng: cảnh báo khi trùng SĐT, email hoặc CCCD.
- Dòng thời gian (timeline): mọi thay đổi trạng thái, ghi danh, phiếu thu, ghi chú chăm sóc đều hiện theo thứ tự thời gian.

### 3.3 Trạng thái học viên (theo từng ghi danh)

| Trạng thái | Ý nghĩa | Ảnh hưởng tới công nợ / hoa hồng |
| --- | --- | --- |
| Đã đặt cọc | Đã đóng tiền giữ chỗ, chưa vào lớp | Sinh công nợ phần còn lại; hoa hồng ở trạng thái tạm tính |
| Đang học | Đã vào lớp | Lịch thu chạy bình thường |
| Bảo lưu | Tạm dừng, giữ số tiền đã đóng | Ngừng sinh đợt thu mới; lưu ngày hết hạn bảo lưu |
| Chuyển lớp / chuyển khóa | Sang lớp hoặc chương trình khác | Chuyển số đã đóng sang ghi danh mới, tính chênh lệch |
| Thôi học | Nghỉ giữa chừng | Tính số phải hoàn / phải thu theo chính sách; có thể thu hồi hoa hồng |
| Hoàn thành | Học xong, đạt yêu cầu | Khóa công nợ nếu đã đủ |
| Đã có việc làm | Phục vụ theo dõi cam kết việc làm | Không ảnh hưởng tài chính |

Mỗi lần đổi trạng thái bắt buộc chọn lý do và ngày hiệu lực; hệ thống lưu lịch sử.

### 3.4 Ghi danh và học phí

1. Chọn học viên → chương trình → lớp → hệ thống tự lấy giá theo bảng giá còn hiệu lực.
2. Áp ưu đãi (tự kiểm tra điều kiện; ưu đãi vượt ngưỡng do BGĐ cấu hình thì phải duyệt).
3. Chọn mẫu lịch thu → hệ thống sinh các **đợt phải thu** (số tiền, hạn đóng). Kế toán được chỉnh tay từng đợt, có ghi log.
4. Gán tư vấn viên (có thể nhiều người, chia tỷ lệ %, tổng = 100%).
5. In / xuất hợp đồng đào tạo từ mẫu (điền sẵn thông tin).

### 3.5 Thu tiền và công nợ

```latex
\text{Công nợ còn lại} = \text{Học phí sau ưu đãi} - \text{Đã thu} + \text{Đã hoàn trả}
```

- **Phiếu thu**: tiền mặt, chuyển khoản, quẹt thẻ, trả góp qua đối tác tài chính. Một phiếu có thể phân bổ cho nhiều đợt / nhiều ghi danh. Tự động sinh bút toán kế toán (Mục 6).
- **Mã QR chuyển khoản** (VietQR) có nội dung chứa mã học viên + mã đợt; khi có sao kê ngân hàng (file hoặc API), hệ thống tự gợi ý khớp giao dịch với đợt thu.
- **Hoàn học phí**: đề xuất → duyệt → phiếu chi; ghi lý do, số tiền, khấu trừ phí theo chính sách.
- **Phân tích tuổi nợ**: Chưa đến hạn · Quá hạn 1–30 ngày · 31–60 · 61–90 · trên 90 ngày.
- **Nhắc nợ tự động**: email/SMS/Zalo trước hạn N ngày và khi quá hạn (nội dung theo mẫu, có thể bật/tắt theo chương trình).
- Màn hình danh sách học viên có sẵn cột: Phải đóng · Đã đóng · Còn nợ · Đợt kế tiếp · Hạn · Số ngày quá hạn · Tư vấn viên.

### 3.6 Tư vấn viên và hoa hồng

Hoa hồng phải là **chính sách cấu hình được**, cùng cơ chế với lương/thưởng ở Mục 4.4, vì sếp cũng sẽ đổi nó.

- **Chính sách hoa hồng** có hiệu lực từ ngày – đến ngày, áp dụng cho nhóm chương trình / chi nhánh / nhóm tư vấn viên. Các kiểu:
  - % trên học phí thực thu, hoặc số tiền cố định mỗi học viên.
  - Bậc thang theo số học viên hoặc doanh thu trong tháng (ví dụ 1–5 HV: 3%, 6–10 HV: 4%, trên 10 HV: 5%).
  - Thưởng thêm khi đạt chỉ tiêu tháng/quý.
- **Điều kiện ghi nhận**: chỉ tính trên tiền đã thực thu (mặc định), hoặc khi học viên đóng đủ đợt 1, hoặc khi qua X ngày học không thôi học.
- **Thu hồi (clawback)**: học viên thôi học / hoàn phí trong X ngày → tự sinh khoản trừ hoa hồng kỳ sau.
- **Vòng đời một khoản hoa hồng**: Tạm tính → Đủ điều kiện → Đã duyệt → Đã chi (đẩy sang bảng lương tháng) / Bị thu hồi.
- Tư vấn viên có màn hình riêng: danh sách học viên của mình, ai còn nợ, hoa hồng tạm tính tháng này.

Với khối Kinh doanh, hoa hồng này chính là **P2 – Lương nhiệm vụ (công thức COM)** trong cơ chế 3P (Mục 4.3): hoa hồng đã duyệt tự chảy vào bảng lương tháng.

### 3.7 Báo cáo của module

- Số ghi danh mới, doanh số ký, tiền thực thu theo ngày / tháng / chương trình / chi nhánh / tư vấn viên.
- Công nợ học phí và tuổi nợ; danh sách cần nhắc nợ hôm nay.
- Tỷ lệ thôi học, bảo lưu theo lớp; sĩ số lớp.
- Bảng kê hoa hồng theo tư vấn viên, theo kỳ.

## 4. Module Nhân sự và Tiền lương

Nguyên tắc số một: **cơ chế lương và thưởng là dữ liệu, không phải code**. HR tạo một phiên bản cơ chế mới trên giao diện, chạy thử so với cơ chế cũ, BGĐ duyệt, rồi áp dụng từ kỳ lương được chọn. Dev chỉ xây "bộ máy tính" một lần.

### 4.1 Hồ sơ nhân sự

- Thông tin cá nhân, CCCD, MST cá nhân, số tài khoản ngân hàng, người phụ thuộc (để giảm trừ gia cảnh), học vấn, chứng chỉ.
- Vị trí: chi nhánh, phòng ban, chức danh, cấp bậc (grade), quản lý trực tiếp, loại nhân sự (toàn thời gian, bán thời gian, giảng viên thỉnh giảng, cộng tác viên tư vấn, thực tập).
- Hợp đồng lao động và phụ lục: loại, ngày hiệu lực, ngày hết hạn, mức lương đóng BHXH; cảnh báo hợp đồng sắp hết hạn trước 30 ngày.
- Lịch sử: thay đổi chức danh, khối lương, hạng tháng, mức lương, điều chuyển, khen thưởng, kỷ luật.
- Nghỉ việc: ngày nghỉ, checklist bàn giao tài sản (liên kết Module Hành chính), quyết toán lương cuối.

### 4.2 Chấm công và ngày phép

- Nhập công từ máy chấm công / file Excel / ứng dụng; hiển thị bảng công tháng, cho nhân viên xác nhận hoặc khiếu nại.
- Đơn từ: nghỉ phép, nghỉ không lương, đi muộn về sớm, làm thêm giờ (OT), công tác; quy trình duyệt theo quản lý trực tiếp.
- Quỹ phép năm tự cộng theo thâm niên, chuyển phép tồn sang năm sau theo quy định công ty.
- **Giờ dạy / ca dạy** cho giảng viên và mentor: ghi theo lớp, theo buổi, để tính lương theo giờ dạy và phân bổ chi phí giảng viên cho từng lớp.

### 4.3 Cơ chế lương 3P của Rikkei Education (áp dụng từ 11/2025)

Tổng thu nhập gồm ba phần: P1 Lương cứng và P2 Lương nhiệm vụ chi hằng tháng, P3 Lương thành tích chi đột xuất cuối tháng, cuối quý hoặc cuối năm. Khác với 3P thông thường, **P1 không gắn cố định với chức danh mà theo hạng L1–L5 của từng khối, xếp lại mỗi tháng**. Nguồn: sơ đồ "Công thức lương thưởng – tạo động lực" của công ty.

```latex
\text{Lương tổng} = \underbrace{\text{P1 Lương cứng}}_{\text{theo hạng tháng}} + \underbrace{\text{P2 Lương nhiệm vụ}}_{\text{theo KPI}} + \underbrace{\text{P3 Lương thành tích}}_{\text{BGĐ quyết định}}
```

| Khối | Xếp hạng | P1 Lương cứng theo hạng (triệu ₫/tháng) | P2 Lương nhiệm vụ | P3 Lương thành tích |
| --- | --- | --- | --- | --- |
| Kinh doanh / tuyển sinh | Hằng tháng · L5 → L1 | 6 · 7 · 8 · 9 · 10 | Công thức hưởng COM (hoa hồng, lấy từ Mục 3.6) | BGĐ quyết định, gắn hiệu quả chung |
| Đào tạo | Hằng tháng · L5 → L1 | 10 · 12 · 15 · 18 · 20 | 10–30% lương cứng, theo KPI hoàn thành nhiệm vụ | Theo mức không cố định |
| Trợ giảng | Hằng tháng · L4 → L1 | 7 · 8 · 9 · 10 | 0–10% lương cứng, theo KPI | Theo mức không cố định |
| PR – Marketing | Hằng tháng · L5 → L1 | 8 · 10 · 12 · 15 · 20 | Công thức theo KPI, có quản trị chi phí marketing | BGĐ quyết định, gắn hiệu quả chung |
| BO / Vận hành CTSV và bộ phận hỗ trợ | Đánh giá theo kỳ · L5 → L1 | Một mức lương cứng | — | Thưởng theo hiệu quả sản phẩm triển khai |

Đơn vị "triệu ₫" là giả định từ sơ đồ (6-7-8-9-10…), HCNS xác nhận lại.

**P3 gồm ba loại khoản**: lương vượt KPI / TOP xuất sắc; lương thưởng bù cuối năm; phụ cấp quản lý team, quản lý công việc đặc thù.

**Ngân sách quỹ lương theo khối**: khối Kinh doanh và PR – Marketing được khoán ngân sách theo doanh thu; khối Đào tạo – Nghiên cứu và khối Công nghệ – Hỗ trợ quản trị tối ưu ngân sách.

**Xếp loại năm và gói thu nhập**: dữ liệu kết quả công việc của toàn bộ nhân sự → xếp loại A / B / C → gói thu nhập năm.

Yêu cầu cho hệ thống:

1. **Khối lương**: mỗi nhân viên thuộc một khối, đổi khối có ngày hiệu lực. Danh sách khối là danh mục, thêm được khối mới.
2. **Bảng hạng → P1**: mỗi khối có bảng hạng L1–L5 và mức P1 tương ứng, lưu như dữ liệu có phiên bản (đổi 6-7-8-9-10 thành mức khác không cần sửa code).
3. **Phân hạng hằng tháng** (màn hình riêng): hệ thống đề xuất hạng từ dữ liệu KPI / doanh số theo tiêu chí từng khối → trưởng khối điều chỉnh, bắt buộc ghi lý do → HCNS chốt → BGĐ duyệt → khóa và đưa vào kỳ lương. Khối BO giữ hạng giữa các kỳ đánh giá.
4. **P2 theo khối**: mỗi khối một công thức. Kinh doanh: P2 = COM lấy tự động từ hoa hồng đã duyệt. Đào tạo, Trợ giảng: P2 = P1 × tỷ lệ tra theo % KPI (trong khung 10–30% và 0–10%). PR – Marketing: công thức KPI có tính đến chi phí marketing thực chi so với ngân sách.
5. **P3 theo đợt**: dùng Đợt thưởng ở Mục 4.5, phân loại theo ba loại khoản P3, chọn kỳ chi (tháng / quý / năm), BGĐ nhập hoặc duyệt.
6. **Quỹ lương theo khối**: theo dõi quỹ lương thực chi so với ngân sách khoán (% doanh thu của khối); cảnh báo khi đợt P3 làm vượt ngân sách.
7. **Xếp loại A/B/C cuối năm**: tổng hợp từ lịch sử hạng tháng và kết quả công việc, ra gói thu nhập năm của từng người; báo cáo phân bố A/B/C theo khối.
8. Thành phần nào **tính BHXH** và **chịu thuế TNCN** là thuộc tính cấu hình của từng thành phần, không viết cứng.

### 4.4 Bộ máy cơ chế lương có phiên bản (tính năng cốt lõi)

**a) Thành phần lương (pay element)** – mỗi khoản trên phiếu lương là một thành phần, gồm: mã (ví dụ `P1`, `P2`, `P3`, `PC_AN_TRUA`, `HOA_HONG`), tên hiển thị, loại (Thu nhập / Khấu trừ / Chỉ để tính), có chịu thuế không, có tính BHXH không, thứ tự tính, và **nguồn giá trị**:

- Nhập tay hoặc import Excel theo kỳ.
- Lấy từ hồ sơ (bậc P1, bậc P2, số người phụ thuộc…).
- Lấy từ chấm công (ngày công, giờ OT, giờ dạy, số lần đi muộn).
- Lấy từ module khác (hoa hồng đã duyệt, KPI, tạm ứng chưa hoàn).
- **Công thức** tham chiếu các thành phần khác.

**b) Công thức kiểu Excel** – HR viết được, có kiểm tra cú pháp, gợi ý mã khi gõ, và ô thử với một nhân viên mẫu. Hàm tối thiểu: `+ - * /`, `IF`, `AND`, `OR`, `MIN`, `MAX`, `ROUND`, `LOOKUP(bảng, giá trị)`. Ví dụ:

```
# Khối Đào tạo
P1 = LOOKUP(BANG_HANG_DAO_TAO, HANG_THANG)                  # L3 → 15.000.000
P2 = ROUND(P1 * LOOKUP(BANG_TY_LE_P2_DAO_TAO, DIEM_KPI), 0)  # KPI 95% → 20%
# Khối Kinh doanh
P2 = HOA_HONG_DA_DUYET_TRONG_KY                              # COM
TONG_THU_NHAP = P1 + P2 + P3 + PHU_CAP - PHAT
```

**c) Bảng tra (lookup table)** – bảng bậc thang do HR tự tạo, ví dụ KPI dưới 70% → hệ số 0; 70–89% → 0,8; 90–109% → 1,0; từ 110% → 1,2. Dùng chung cho lương, thưởng, hoa hồng.

**d) Phiên bản cơ chế lương** – một cơ chế = tập hợp thành phần + công thức + bảng tra, được gán cho nhóm đối tượng (theo phòng ban, chức danh, loại nhân sự). Vòng đời:

1. **Nháp**: nhân bản từ cơ chế đang chạy rồi sửa.
2. **Chạy thử**: tính trên dữ liệu thật của một kỳ đã qua, đặt cạnh kết quả cơ chế cũ: chênh lệch từng người, tổng quỹ lương, số người tăng/giảm.
3. **Chờ duyệt**: gửi BGĐ, kèm báo cáo so sánh.
4. **Hiệu lực từ kỳ X**: khóa, không sửa được nữa; muốn đổi phải tạo phiên bản mới.
5. Kỳ lương cũ luôn tính lại theo đúng phiên bản đã áp dụng ở kỳ đó.

**e) Tham số pháp lý** – lương tối thiểu vùng, mức trần đóng BHXH, tỷ lệ BHXH/BHYT/BHTN của người lao động và doanh nghiệp, mức giảm trừ gia cảnh, biểu thuế TNCN, đều là bảng tham số có ngày hiệu lực. Từ kỳ tính thuế 2026: giảm trừ bản thân 15,5 triệu/tháng, người phụ thuộc 6,2 triệu/tháng, biểu thuế lũy tiến 5 bậc (5% đến 35%) – kế toán rà lại khi nhập.

### 4.5 Thưởng và phạt ("sếp hứng lên")

- **Đợt thưởng** là một bản ghi riêng, tạo trong vài phút: tên, lý do, đối tượng (chọn danh sách, hoặc lọc theo điều kiện như phòng ban, thâm niên, KPI), cách tính (số tiền cố định, % lương, công thức, hoặc import Excel từng người), kỳ chi (gộp vào lương tháng X hoặc chi riêng), có chịu thuế hay không, nguồn chi phí.
- **Mẫu đợt thưởng** lưu lại để tái dùng: thưởng Tết, lương tháng 13, thi đua tuyển sinh, thưởng dự án, thưởng nóng.
- Quy trình: HR tạo → xem trước danh sách và tổng tiền → BGĐ duyệt → tự đổ vào bảng lương kỳ đã chọn.
- **Phạt / khấu trừ**: danh mục vi phạm với mức phạt (đi muộn, quên chấm công, làm mất tài sản…); phạt sinh tự động từ chấm công hoặc ghi tay, có quy trình duyệt và cho nhân viên phản hồi.

### 4.6 Chạy bảng lương hằng tháng

1. Mở kỳ lương → hệ thống chụp dữ liệu chấm công, KPI, hoa hồng, thưởng, phạt, tạm ứng tại thời điểm chốt.
2. Tính theo phiên bản cơ chế đang hiệu lực của từng nhân viên.
3. HR rà soát; mọi chỉnh tay phải ghi lý do và để lại log.
4. Trưởng HCNS → Kế toán trưởng → BGĐ duyệt.
5. Khóa kỳ → gửi phiếu lương (email / cổng nhân viên, có mật khẩu) → xuất file chuyển khoản theo mẫu ngân hàng → sinh bút toán chi phí lương, BHXH, thuế TNCN sang kế toán.
6. Truy lĩnh / truy thu: điều chỉnh kỳ cũ được ghi vào kỳ hiện tại, không mở lại kỳ đã khóa.

### 4.7 Chi phí nhân sự và báo cáo

- Phân bổ chi phí lương theo chi nhánh, phòng ban, chương trình, lớp (giảng viên dạy lớp nào thì chi phí về lớp đó) để tính lãi lỗ từng chương trình.
- Báo cáo: quỹ lương theo tháng, cơ cấu P1/P2/P3, biến động nhân sự, BHXH (tăng/giảm lao động), quyết toán thuế TNCN, ngân sách lương so với thực tế.

## 5. Module Hành chính

Module quản lý mọi thứ hữu hình theo từng chi nhánh: tài sản (laptop, máy chiếu, bàn ghế), văn phòng phẩm và vật tư tiêu hao, phòng học – cơ sở vật chất, cùng quy trình đề xuất mua sắm. Mọi phát sinh tiền đều đẩy sang Kế toán.

### 5.1 Tài sản và công cụ dụng cụ

- Danh mục phân loại: Tài sản cố định (TSCĐ, theo ngưỡng giá trị do kế toán cấu hình) và Công cụ dụng cụ (CCDC).
- Mỗi tài sản có mã + **tem QR** in dán lên thiết bị; quét QR bằng điện thoại để xem thông tin, báo hỏng, kiểm kê.
- Thông tin: tên, nhóm, serial, nhà cung cấp, ngày mua, nguyên giá, hạn bảo hành, chi nhánh / phòng / người đang giữ, tình trạng (Đang dùng, Trong kho, Đang sửa, Hỏng, Đã thanh lý, Mất).
- Nghiệp vụ: cấp phát cho nhân viên / phòng học, thu hồi (tự nhắc khi nhân viên nghỉ việc), điều chuyển giữa chi nhánh, sửa chữa – bảo trì (lịch bảo trì định kỳ cho máy chiếu, điều hòa), thanh lý.
- Đồng bộ với kế toán: TSCĐ tự sinh lịch khấu hao; CCDC tự sinh lịch phân bổ (Mục 6.6).
- **Kiểm kê**: tạo đợt kiểm kê theo chi nhánh, quét QR từng tài sản, hệ thống báo thừa / thiếu / sai vị trí, xuất biên bản.

### 5.2 Văn phòng phẩm và vật tư tiêu hao

- Danh mục vật tư (giấy, bút, mực in, nước uống, đồ vệ sinh…), đơn vị tính, định mức tồn tối thiểu.
- Kho theo chi nhánh: nhập kho (từ mua sắm), xuất kho (cấp phát), chuyển kho, tồn kho hiện tại.
- Nhân viên tạo **phiếu đề nghị cấp phát** → trưởng bộ phận duyệt → hành chính xuất kho.
- Cảnh báo khi tồn dưới định mức; gợi ý lập đề xuất mua.
- Định mức sử dụng theo phòng ban / tháng và báo cáo vượt định mức.

### 5.3 Cơ sở vật chất và phòng học

- Danh sách cơ sở, tầng, phòng (phòng học, phòng lab, phòng họp), sức chứa, trang thiết bị gắn với phòng.
- Lịch đặt phòng: xếp phòng cho lớp, đặt phòng họp, phát hiện trùng lịch.
- Hợp đồng thuê mặt bằng và dịch vụ (điện, nước, internet, vệ sinh, bảo vệ): kỳ thanh toán, nhắc hạn trả, nhắc gia hạn hợp đồng → tạo đề nghị thanh toán sang kế toán.
- Báo sự cố: ai cũng báo được (kèm ảnh), hành chính xử lý, theo dõi thời gian xử lý.

### 5.4 Mua sắm

1. Đề xuất mua (người đề xuất, hạng mục, số lượng, đơn giá dự kiến, lý do, ngân sách phòng ban).
2. Duyệt theo **ngưỡng tiền** (ví dụ dưới 5 triệu: trưởng bộ phận; 5–50 triệu: thêm trưởng HCNS; trên 50 triệu: thêm BGĐ – ngưỡng cấu hình được).
3. Báo giá nhà cung cấp (đính kèm 1–3 báo giá), chọn nhà cung cấp.
4. Đơn mua hàng → nhận hàng (nhập kho hoặc ghi tăng tài sản) → hóa đơn → đề nghị thanh toán sang kế toán.
5. Danh mục nhà cung cấp dùng chung với kế toán (mã số thuế, tài khoản ngân hàng, lịch sử mua, công nợ phải trả).

### 5.5 Báo cáo hành chính

- Danh sách tài sản theo chi nhánh / người giữ, tài sản hết bảo hành, tài sản hỏng.
- Nhập – xuất – tồn văn phòng phẩm; chi phí hành chính theo phòng ban / chi nhánh / tháng.
- Hợp đồng và khoản phải trả sắp đến hạn.

## 6. Module Tài chính – Kế toán

Module được chia thành các phân hệ giống phần mềm kế toán phổ biến tại Việt Nam (tham khảo cấu trúc [MISA AMIS Kế toán](https://amis.misa.vn/amis-ke-toan/tong-hop/)), cộng thêm hai điểm riêng của doanh nghiệp giáo dục: **doanh thu học phí thu trước phải phân bổ dần** và **lãi lỗ theo từng chương trình / lớp**. Hệ thống tài khoản và mẫu báo cáo theo [Thông tư 99/2025/TT-BTC](https://kpmg.com/vn/vi/home/phan-tich-chuyen-sau/2025/11/key-changes-in-vietnamese-accounting-system-for-enterprises.html), hiệu lực từ 01/01/2026, thay Thông tư 200.

### 6.1 Thiết lập chung

- Hệ thống tài khoản theo Phụ lục II Thông tư 99 (nạp sẵn), cho phép mở tài khoản chi tiết cấp 2, 3.
- Kỳ kế toán (tháng/quý/năm), khóa sổ theo kỳ: kỳ đã khóa không ai sửa được chứng từ, trừ khi kế toán trưởng mở lại (có log).
- **Đa chi nhánh**: mỗi chứng từ gắn chi nhánh; báo cáo xem riêng từng chi nhánh hoặc hợp nhất.
- **Mã thống kê** gắn lên từng dòng hạch toán: chi nhánh, phòng ban, chương trình, lớp, khoản mục chi phí, hợp đồng. Đây là chìa khóa để làm báo cáo quản trị.
- Danh mục đối tượng dùng chung toàn hệ thống: học viên, nhân viên, nhà cung cấp, đối tác (trường, doanh nghiệp), ngân hàng.
- Đánh số chứng từ tự động theo loại + chi nhánh + năm; mẫu in chứng từ theo Thông tư 99 (phiếu thu, phiếu chi, giấy đề nghị tạm ứng, phiếu nhập/xuất kho…).

### 6.2 Quỹ tiền mặt

- Phiếu thu, phiếu chi (từ học phí, hoàn ứng, thu khác; chi lương, chi tạm ứng, chi mua sắm); in phiếu theo mẫu, có chữ ký duyệt.
- Sổ quỹ tiền mặt theo từng quỹ / chi nhánh, tồn quỹ thời gian thực.
- Kiểm kê quỹ định kỳ, xử lý chênh lệch thừa/thiếu.

### 6.3 Tiền gửi ngân hàng

- Nhiều tài khoản ngân hàng; giấy báo có, báo nợ, ủy nhiệm chi in theo mẫu từng ngân hàng.
- **Import sao kê** (Excel/CSV, giai đoạn sau là API ngân hàng) và **đối chiếu tự động**: khớp giao dịch với đợt học phí (theo mã trong nội dung chuyển khoản), với đề nghị thanh toán, với bảng lương.
- Chuyển tiền nội bộ giữa tài khoản / chi nhánh.

### 6.4 Doanh thu và công nợ phải thu

- **Học phí**: nhận tự động từ Module 3; kế toán không nhập lại.
- **Doanh thu khác**: đào tạo doanh nghiệp theo hợp đồng (B2B), cung ứng nhân lực, phí thi / chứng chỉ, doanh thu liên kết với trường đại học (chia sẻ doanh thu theo tỷ lệ hợp đồng).
- **Doanh thu chờ phân bổ** (TK 3387, Thông tư 99 đổi tên từ "Doanh thu chưa thực hiện"): tiền học phí thu trước được ghi vào 3387, cuối mỗi tháng hệ thống tự phân bổ sang doanh thu theo tiến độ khóa học (theo số ngày, số buổi đã học, hoặc theo học kỳ – chọn khi tạo chương trình).
- Xử lý bảo lưu (dừng phân bổ), chuyển lớp (chuyển số dư sang lớp mới), thôi học (phần chưa phân bổ: hoàn trả hoặc ghi nhận doanh thu theo chính sách).
- Hóa đơn: quản lý danh sách hóa đơn đã xuất; kết nối nhà cung cấp hóa đơn điện tử qua API ở giai đoạn sau.
- Công nợ phải thu theo học viên, doanh nghiệp, đối tác; tuổi nợ; biên bản đối chiếu công nợ với doanh nghiệp.

### 6.5 Mua hàng và công nợ phải trả

- Nhận đề nghị thanh toán / đơn mua từ Module 5; ghi nhận hóa đơn đầu vào (đính kèm file PDF/XML).
- Kiểm tra mã số thuế nhà cung cấp còn hoạt động (giai đoạn sau).
- Lịch thanh toán, công nợ phải trả theo nhà cung cấp, tuổi nợ, đối chiếu công nợ.
- Chi phí trả cho giảng viên thỉnh giảng / cộng tác viên (khấu trừ 10% thuế TNCN khi đến ngưỡng).

### 6.6 Tài sản cố định và công cụ dụng cụ

- Ghi tăng từ Module 5; khấu hao TSCĐ theo đường thẳng (phương pháp khác cấu hình được); phân bổ CCDC qua TK 242 theo số kỳ.
- Cuối tháng chạy khấu hao / phân bổ một nút bấm, chi phí về đúng chi nhánh / phòng ban / lớp đang dùng tài sản.
- Ghi giảm khi thanh lý, điều chuyển, mất.

### 6.7 Tiền lương và bảo hiểm

- Nhận bảng lương đã khóa từ Module 4, tự sinh bút toán: chi phí lương theo bộ phận, phải trả người lao động (334), BHXH – BHYT – BHTN – KPCĐ (338), thuế TNCN khấu trừ (3335).
- Chi lương qua ngân hàng (file chuyển khoản), theo dõi đã chi / chưa chi.

### 6.8 Tạm ứng và đề nghị thanh toán

- Đề nghị tạm ứng (141) → duyệt → chi; hoàn ứng bằng chứng từ chi phí hoặc nộp lại tiền; cảnh báo tạm ứng quá hạn chưa hoàn, có thể trừ vào lương.
- Đề nghị thanh toán / công tác phí với ảnh hóa đơn đính kèm.

### 6.9 Kho

- Nhập – xuất – tồn vật tư, văn phòng phẩm, giáo trình / đồ dùng phát cho học viên (nếu có), dùng chung dữ liệu với Module 5. Giá xuất kho theo bình quân gia quyền.

### 6.10 Thuế

- Thuế GTGT: mỗi loại dịch vụ có cấu hình thuế suất riêng (dịch vụ dạy học, dạy nghề thường không chịu thuế GTGT; một số dịch vụ khác có thuế – kế toán xác nhận). Bảng kê hóa đơn đầu vào / đầu ra.
- Thuế TNCN: tổng hợp từ lương; dữ liệu quyết toán năm.
- Thuế TNDN: tạm tính quý, chi phí không được trừ đánh dấu riêng.
- Xuất dữ liệu tờ khai (Excel; định dạng XML cho phần mềm khai thuế ở giai đoạn sau).

### 6.11 Tổng hợp và báo cáo tài chính

- Bút toán thủ công, bút toán định kỳ (lặp lại hằng tháng), bút toán đảo.
- Cuối kỳ: phân bổ doanh thu chờ phân bổ → khấu hao/phân bổ → kết chuyển doanh thu, chi phí, xác định kết quả kinh doanh → khóa sổ. Hệ thống có checklist cuối kỳ.
- Sổ sách: Sổ nhật ký chung, Sổ cái, Sổ chi tiết tài khoản, Bảng cân đối số phát sinh, Sổ quỹ, Sổ tiền gửi.
- Báo cáo tài chính theo Thông tư 99: Báo cáo tình hình tài chính, Báo cáo kết quả hoạt động kinh doanh, Báo cáo lưu chuyển tiền tệ, Thuyết minh.

### 6.12 Kế toán quản trị và ngân sách

- **Lãi lỗ theo chương trình / lớp / chi nhánh**: doanh thu đã phân bổ trừ chi phí trực tiếp (lương giảng viên, hoa hồng tư vấn, phòng học, marketing gắn mã) và chi phí phân bổ.
- **Dự toán ngân sách** năm theo chi nhánh / phòng ban / khoản mục; so sánh thực tế – dự toán; cảnh báo khi đề xuất chi vượt ngân sách còn lại.
- **Dự báo dòng tiền** 3–6 tháng: tiền sẽ thu (từ lịch thu học phí) và tiền sẽ chi (lương, thuê mặt bằng, công nợ nhà cung cấp).
- Dashboard BGĐ: doanh số ký, tiền thực thu, doanh thu ghi nhận, chi phí, lãi lỗ, tồn quỹ, công nợ học phí quá hạn.

### 6.13 Bút toán tự sinh từ các module khác

Người dùng nghiệp vụ không cần biết định khoản; hệ thống sinh sẵn, kế toán chỉ duyệt. Mỗi quy tắc dưới đây là **cấu hình** (kế toán trưởng sửa được), dev không viết cứng. Các tài khoản là gợi ý ban đầu, kế toán trưởng xác nhận.

| Nghiệp vụ | Phát sinh từ | Bút toán gợi ý |
| --- | --- | --- |
| Thu học phí (trả trước khóa học) | Module 3 – phiếu thu | Nợ 111/112 · Có 3387 |
| Phân bổ doanh thu cuối tháng | Chạy cuối kỳ | Nợ 3387 · Có 511 |
| Hoàn học phí | Module 3 – phiếu hoàn | Nợ 3387 (phần chưa phân bổ) · Có 111/112 |
| Hạch toán lương | Module 4 – kỳ lương đã khóa | Nợ 154/632 (giảng viên), 641 (tuyển sinh, hoa hồng), 642 (quản lý) · Có 334 |
| Trích bảo hiểm | Module 4 | Nợ chi phí (phần doanh nghiệp), 334 (phần người lao động) · Có 338 |
| Khấu trừ thuế TNCN | Module 4 | Nợ 334 · Có 3335 |
| Mua văn phòng phẩm nhập kho | Module 5 | Nợ 152/153 · Có 331 |
| Ghi tăng / khấu hao TSCĐ | Module 5 + chạy cuối kỳ | Nợ 211 · Có 331; Nợ 642/154 · Có 214 |
| Tạm ứng nhân viên | Đề nghị tạm ứng | Nợ 141 · Có 111/112 |

## 7. Nền tảng dùng chung

Các tính năng này phải làm trước hoặc cùng lúc với module đầu tiên; thêm vào sau sẽ phải sửa lại toàn bộ hệ thống.

- **Đăng nhập và tài khoản**: đăng nhập bằng email công ty (Google Workspace / Microsoft 365 SSO), xác thực 2 lớp bắt buộc với vai trò Kế toán, HCNS, BGĐ.
- **Phân quyền theo vai trò + phạm vi dữ liệu**: quyền theo chức năng (xem / tạo / sửa / xóa / duyệt / xuất file) và theo phạm vi (toàn công ty / chi nhánh / phòng ban / của mình). Dữ liệu lương chỉ HR – C&B, kế toán trưởng, BGĐ và chính nhân viên đó xem được.
- **Bộ máy phê duyệt (workflow) cấu hình được**: mỗi loại đề xuất (mua sắm, tạm ứng, thanh toán, hoàn học phí, ưu đãi học phí, đợt thưởng, cơ chế lương, bảng lương) có chuỗi bước duyệt theo người / vai trò / ngưỡng tiền; ủy quyền duyệt khi vắng; duyệt trên điện thoại.
- **Nhật ký thay đổi (audit log)**: ai, lúc nào, sửa trường nào, giá trị cũ → mới. Không xóa cứng chứng từ đã duyệt, chỉ hủy có lý do.
- **Thông báo**: trong app, email, (sau này) Zalo OA – cho việc chờ duyệt, nhắc nợ, hợp đồng sắp hết hạn, tồn kho thấp.
- **Import / Export Excel** ở mọi danh sách; import có file mẫu, kiểm tra lỗi từng dòng trước khi ghi. Đây là cách chuyển dữ liệu cũ từ Excel sang.
- **Tìm kiếm và bộ lọc lưu sẵn** trên mọi danh sách; xem dạng bảng, chọn cột hiển thị.
- **Đính kèm tệp** (ảnh hóa đơn, hợp đồng PDF) ở mọi chứng từ.
- **Mẫu in** (phiếu thu, hợp đồng đào tạo, phiếu lương, biên bản) chỉnh được nội dung bằng trình soạn thảo có biến trộn.
- **Dashboard theo vai trò**: BGĐ, kế toán, HR, hành chính, tư vấn viên mỗi người một trang chủ khác nhau.
- **Cổng nhân viên (self-service)**: xem phiếu lương, ngày phép còn lại, tạo đơn từ, đề xuất cấp phát, tạm ứng.
- **Sao lưu tự động** hằng ngày, mã hóa dữ liệu nhạy cảm (lương, CCCD, số tài khoản); tuân thủ quy định bảo vệ dữ liệu cá nhân.

## 8. Mô hình dữ liệu cốt lõi

Bảng dưới đây là bộ thực thể tối thiểu, đưa cho team dev để dựng database trước khi làm giao diện. Mọi bảng đều có thêm `id`, `branch_id` (chi nhánh), `created_by`, `created_at`, `updated_at`, `deleted_at`.

| Nhóm | Thực thể | Trường chính | Liên kết |
| --- | --- | --- | --- |
| Dùng chung | Branch, Department, User, Role, Permission | mã, tên, phạm vi quyền | User ↔ Employee (1-1) |
| Dùng chung | ApprovalFlow, ApprovalRequest, ApprovalStep | loại đề xuất, ngưỡng tiền, người duyệt, trạng thái | Gắn với bất kỳ chứng từ nào (polymorphic) |
| Dùng chung | AuditLog, Attachment, Notification | bảng, bản ghi, trường, cũ → mới | Gắn với mọi bản ghi |
| Học viên | Program, Course/Class, PriceList, Discount, PaymentPlanTemplate | hệ, loại, đối tác, giá + hiệu lực, các đợt | Program 1-n Class |
| Học viên | Student, Guardian | hồ sơ, nguồn, tư vấn viên chính | Student 1-n Enrollment |
| Học viên | Enrollment | lớp, giá gốc, ưu đãi, giá sau ưu đãi, trạng thái, ngày vào / ra | 1-n Installment, 1-n EnrollmentConsultant, 1-n StatusHistory |
| Học viên | Installment (đợt phải thu) | số tiền, hạn, đã thu, còn lại | n-n Receipt qua ReceiptAllocation |
| Học viên | Receipt, Refund | ngày, hình thức, số tiền, tài khoản nhận | Sinh JournalEntry |
| Học viên | CommissionPolicy, Commission | loại, %, bậc thang, điều kiện, hiệu lực; số tiền, trạng thái | Commission → PayrollLine |
| Nhân sự | Employee, Contract, Dependent, JobTitle, Grade | chức danh, bậc P1, bậc P2, hợp đồng | Employee 1-n Contract |
| Nhân sự | Timesheet, LeaveRequest, TeachingSession, KpiResult | công, phép, giờ dạy, điểm KPI theo kỳ | Đầu vào của kỳ lương |
| Nhân sự | PayElement, LookupTable, PayPolicy, PayPolicyVersion | mã, công thức, nguồn, chịu thuế, tính BH; phiên bản + hiệu lực | PayPolicyVersion 1-n PayElement |
| Nhân sự | LegalParameter | tên tham số, giá trị, hiệu lực từ | Dùng trong công thức |
| Nhân sự | BonusCampaign, BonusLine, Penalty | đối tượng, cách tính, kỳ chi | → PayrollLine |
| Nhân sự | PayrollPeriod, Payslip, PayrollLine | kỳ, trạng thái, phiên bản cơ chế dùng; từng dòng thành phần | Sinh JournalEntry |
| Hành chính | Asset, AssetAssignment, AssetMaintenance, StockTake | mã QR, nguyên giá, người giữ, tình trạng | Asset → lịch khấu hao |
| Hành chính | Item, Warehouse, StockMovement, SupplyRequest | tồn, định mức, nhập / xuất | Sinh JournalEntry khi có giá trị |
| Hành chính | Room, RoomBooking, FacilityContract, Incident | sức chứa, lịch, kỳ thanh toán | Room ↔ Class |
| Hành chính | PurchaseRequest, PurchaseOrder, Supplier | hạng mục, số tiền, báo giá | → Bill (kế toán) |
| Kế toán | Account (hệ thống tài khoản), FiscalPeriod, AnalysisCode | số TK, cấp, tính chất; kỳ + trạng thái khóa | — |
| Kế toán | JournalEntry, JournalLine | ngày, số chứng từ, nguồn; TK Nợ/Có, số tiền, mã thống kê | **Trung tâm**: mọi module ghi vào đây |
| Kế toán | CashVoucher, BankTransaction, BankStatementLine | quỹ/TK, số tiền, đối chiếu | → JournalEntry |
| Kế toán | Invoice, Bill, AdvanceRequest, PostingRule | hóa đơn ra/vào, tạm ứng; quy tắc định khoản tự động | PostingRule dùng cho Mục 6.13 |
| Kế toán | DeferredRevenueSchedule, DepreciationSchedule, Budget | lịch phân bổ theo tháng; dự toán theo khoản mục | Chạy cuối kỳ |

Quy tắc dữ liệu quan trọng: **tiền lưu bằng số nguyên (đồng)**, không dùng số thực; bút toán luôn cân Nợ = Có (kiểm tra ở tầng database); chứng từ đã ghi sổ không sửa mà tạo bút toán điều chỉnh / đảo.

Bổ sung cho cơ chế 3P của Rikkei (Mục 4.3): `SalaryBlock` (khối lương), `RankScale` (khối × hạng → mức P1, có phiên bản), `MonthlyRanking` (nhân viên × tháng → hạng, người đề xuất, lý do điều chỉnh, trạng thái duyệt), `AnnualGrade` (nhân viên × năm → A/B/C, gói thu nhập năm), `PayrollBudget` (khối × kỳ → ngân sách khoán, thực chi).

## 9. Gợi ý kỹ thuật và cách giao cho team vibe code

Vibe code rất nhanh với giao diện và CRUD, nhưng dễ sai ở phần tiền. Vì vậy: để AI sinh code thoải mái, nhưng **logic tính tiền phải có bộ kiểm thử dùng số liệu thật** và một người review.

### 9.1 Stack đề xuất (team có thể đổi)

| Lớp | Gợi ý | Lý do |
| --- | --- | --- |
| Web app | Next.js + TypeScript, Tailwind, shadcn/ui | Công cụ AI sinh code cho stack này tốt nhất |
| Database | PostgreSQL | Giao dịch (transaction) chặt chẽ, hợp cho kế toán |
| ORM | Prisma hoặc Drizzle | Schema rõ ràng, migration có lịch sử |
| Đăng nhập | Auth.js / Supabase Auth với SSO Google hoặc Microsoft | Khớp email công ty |
| Công thức lương | Thư viện parser biểu thức an toàn (ví dụ expr-eval, mathjs) | **Tuyệt đối không dùng `eval()`** |
| Job nền | Cron / hàng đợi (ví dụ pg-boss, BullMQ) | Phân bổ doanh thu, khấu hao, nhắc nợ hằng ngày |
| Xuất file | Thư viện Excel (ExcelJS) + PDF | Phiếu thu, phiếu lương, báo cáo |
| Hạ tầng | Server / cloud đặt tại Việt Nam, sao lưu hằng ngày | Dữ liệu cá nhân và lương |

### 9.2 Quy trình giao việc cho AI

1. Mỗi lần chỉ giao **một mục con** (ví dụ "3.4 Ghi danh và học phí"), dán kèm Mục 8 (mô hình dữ liệu) làm ngữ cảnh.
2. Bắt AI viết schema + migration trước, người duyệt schema, rồi mới viết màn hình.
3. Chuẩn bị **bộ dữ liệu mẫu** lấy từ thực tế (ẩn danh): 20 học viên với các kiểu lịch thu, 10 nhân viên đủ loại, 1 tháng lương thật.
4. **Golden test**: lấy bảng lương Excel của 2–3 tháng gần nhất, yêu cầu hệ thống tính ra đúng từng đồng. Tương tự với công nợ học phí và hoa hồng.
5. Kế toán trưởng nghiệm thu bảng quy tắc bút toán (Mục 6.13) trước khi chạy thật.
6. Chạy song song với Excel 1–2 tháng trước khi bỏ Excel.

### 9.3 Mẫu prompt giao việc

```
Bối cảnh: web app nội bộ cho Rikkei Education (Next.js, TypeScript, PostgreSQL, Prisma).
Mô hình dữ liệu: [dán Mục 8]
Nhiệm vụ: xây tính năng [dán nguyên mục con, ví dụ 3.5 Thu tiền và công nợ].
Yêu cầu bắt buộc:
- Tiền lưu kiểu số nguyên (đồng), không dùng float.
- Ghi sổ trong một transaction; mọi thay đổi ghi audit log.
- Phân quyền theo vai trò và chi nhánh như Mục 1.4.
- Viết unit test cho các trường hợp: [liệt kê ca biên: thu thiếu, thu thừa, một phiếu cho nhiều đợt, hoàn phí sau bảo lưu].
Làm schema + migration trước, dừng lại cho tôi duyệt rồi mới làm giao diện.
```

### 9.4 Mua hay tự xây phần kế toán?

Phần kế toán tài chính thuần (sổ cái, báo cáo tài chính, tờ khai thuế) phải bám sát luật và thay đổi theo từng thông tư. Một lựa chọn đáng cân nhắc: tự xây Mục 3, 4, 5 và phần kế toán quản trị (6.4, 6.12), còn sổ sách – thuế thì đẩy bút toán sang phần mềm kế toán có sẵn (MISA, Fast…) qua import/API. Cách này giảm rủi ro pháp lý, và vẫn giữ được phần đặc thù mà phần mềm đóng gói không làm tốt (cơ chế lương linh hoạt, hoa hồng, công nợ theo ghi danh).

## 10. Câu hỏi cần chốt trước khi làm

Mỗi câu trả lời sẽ thay đổi thiết kế; nên có câu trả lời trước khi team bắt đầu giai đoạn tương ứng.

**Với BGĐ**

- [ ] Phần sổ sách kế toán – thuế: tự xây hoàn toàn, hay dùng phần mềm kế toán hiện có và đẩy bút toán sang (Mục 9.4)?
- [ ] Doanh nghiệp hạch toán theo một pháp nhân hay nhiều pháp nhân (ví dụ công ty ở Việt Nam và Nhật Bản, hoặc pháp nhân riêng cho từng mảng)?
- [ ] Ngưỡng duyệt chi theo số tiền là bao nhiêu?

**Với HCNS**

- [ ] File Excel bảng lương 3P hiện tại (để làm golden test) và tiêu chí xếp hạng L1–L5 của từng khối.
- [ ] Những thành phần nào đóng BHXH, những thành phần nào không?
- [ ] Chấm công hiện đang dùng máy / phần mềm gì, xuất được file định dạng nào?
- [ ] Giảng viên / mentor được trả theo giờ dạy, theo lớp hay lương cố định?

**Về cơ chế 3P áp dụng từ 11/2025**

- [ ] Các mức P1 (6-7-8-9-10…) có đúng đơn vị triệu đồng/tháng không?
- [ ] Tiêu chí xếp hạng L1–L5 hằng tháng của từng khối là gì (doanh số, KPI, đánh giá của quản lý)? Nhân viên mới vào được xếp hạng nào?
- [ ] Khối BO / Vận hành CTSV đánh giá theo kỳ nào (quý, 6 tháng)?
- [ ] Phụ cấp quản lý team thuộc P3 hay là khoản cố định hằng tháng?
- [ ] Khoán ngân sách theo doanh thu: bao nhiêu % doanh thu cho khối Kinh doanh và PR – Marketing?
- [ ] Quy tắc ra xếp loại A/B/C cuối năm và gói thu nhập năm tương ứng.
- [ ] Đóng BHXH trên P1 hay trên P1 + P2?

**Với tuyển sinh và kế toán**

- [ ] Chính sách hoa hồng hiện tại: tính trên giá trị hợp đồng hay tiền thực thu? Chi khi nào? Thu hồi khi học viên thôi học không?
- [ ] Tư vấn viên có cả nhân viên chính thức lẫn cộng tác viên / đối tác ngoài không (ảnh hưởng cách chi và khấu trừ thuế)?
- [ ] Các kiểu lịch thu học phí đang có, và có trả góp qua đối tác tài chính / ngân hàng không?
- [ ] Chính sách hoàn học phí và bảo lưu (thời hạn, tỷ lệ hoàn).
- [ ] Doanh thu chương trình liên kết đại học: ai thu học phí, chia doanh thu theo tỷ lệ nào?
- [ ] Phần mềm kế toán và các tài khoản ngân hàng đang dùng; nhà cung cấp hóa đơn điện tử.

**Với hành chính**

- [ ] Danh sách tài sản hiện có ở đâu (Excel?), đã có mã tài sản chưa?
- [ ] Ngưỡng giá trị để phân loại TSCĐ và CCDC theo chính sách kế toán công ty.
