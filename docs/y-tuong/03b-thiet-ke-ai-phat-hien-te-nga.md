# Thiết kế hệ thống AI phát hiện té ngã có thể bổ sung tư thế liên tục

> Bản chép từ tài liệu gốc trên Claude: https://claude.ai/artifact/CnbJ84L1zrcswVEmg23pBE (xuất ngày 2026-12-20). Bản gốc có thể đã được sửa sau ngày này; hình nhúng không xuất được.

Dec 19, 2026 · @Thành Ngọc

## Mục tiêu và nguyên tắc thiết kế

Hệ thống coi mỗi tư thế té ngã là dữ liệu chứ không phải code. Muốn thêm một tư thế mới thì làm bốn việc: thêm mẫu có nhãn, huấn luyện lại, đánh giá, rồi đẩy mô hình mới xuống hộp xử lý tại nhà. Phần mềm trên hộp giữ nguyên.

- **Tư thế là một nhãn trong thư viện.** Mỗi nhãn có mô tả, ví dụ và các mẫu bộ xương đi kèm. Thêm nhãn không cần lập trình viên.
- **Chỉ bộ xương rời khỏi nhà.** Video được xử lý ngay tại nhà. Thứ gửi lên máy chủ là chuỗi tọa độ khớp. Clip chỉ được gửi khi gia đình đồng ý.
- **Có hai tầng quyết định.** Tầng một là mô hình học máy phân loại tư thế. Tầng hai là luật an toàn cố định, ví dụ người nằm thấp và bất động quá 60 giây. Một mô hình mới kém đi cũng không tắt được cảnh báo cơ bản.
- **Mỗi mô hình có số phiên bản.** Mô hình được chấm trên một bộ kiểm thử cố định, phát hành dần và quay lại bản cũ được.
- **Mọi lần báo nhầm hoặc bỏ sót đều thành dữ liệu.** Gia đình bấm “đúng” hoặc “nhầm” trên cảnh báo, và phản hồi đó đi thẳng vào hàng chờ gán nhãn.

## Kiến trúc tổng thể

Hệ thống có ba khu vực. Nhà người già lo nhận dạng ngay tại chỗ. Máy chủ lo cảnh báo và vòng lặp học thêm tư thế. Gia đình nhận cảnh báo và gửi phản hồi.

*Diagram: Video ở lại trong nhà, chỉ bộ xương và cảnh báo đi ra ngoài (kiến trúc tổng thể · 3 khu vực)*

Hộp tại nhà gửi sự kiện kèm bộ xương lên máy chủ, và máy chủ gửi Zalo, gọi điện cho gia đình. Gia đình bấm “đúng” hoặc “nhầm”, phản hồi đó đi vào bước gán nhãn. Mô hình mới từ kho mô hình được tải ngược về hộp.

## Pipeline nhận dạng trên hộp tại nhà

Hộp tại nhà chạy một chương trình cố định. Chương trình này nạp mô hình từ một file riêng (định dạng ONNX), nên đổi mô hình thì không phải đổi code.

1. **Đọc hình:** lấy luồng RTSP từ camera, khoảng 10–15 khung hình mỗi giây.
2. **Lấy bộ xương:** MediaPipe Pose trả về 33 điểm khớp cho mỗi khung, mỗi điểm gồm tọa độ x, y, z và độ tin cậy.
3. **Chuẩn hóa:** đưa gốc tọa độ về giữa hông và chia theo chiều dài thân người. Nhờ vậy mô hình không phụ thuộc vào vị trí đặt camera hay khoảng cách tới người.
4. **Trích đặc trưng trên cửa sổ trượt khoảng 2 giây:** tốc độ hông rơi xuống, góc giữa thân và mặt sàn, tỉ lệ cao/rộng của khung bao người, độ cao của đầu so với hông.
5. **Phân loại:** bản đầu dùng Random Forest hoặc SVM. Khi đủ dữ liệu thì chuyển sang LSTM hoặc GRU, là các mô hình học trực tiếp từ chuỗi chuyển động. Mô hình trả về xác suất cho từng nhãn trong thư viện tư thế.
6. **Máy trạng thái:**
   1. Khi mô hình báo “có thể ngã”, hộp chờ 30–60 giây xem người có bất động không.
   2. Nếu bất động, loa hỏi “Bác có sao không?”.
   3. Nếu không có phản hồi, hộp gửi cảnh báo.
   4. Luật an toàn ở tầng hai chạy song song với các bước trên.
7. **Bộ đệm sự kiện:** giữ lại 10 giây bộ xương trước và 30 giây sau mỗi sự kiện, để gửi lên máy chủ làm dữ liệu huấn luyện.

## Vòng lặp bổ sung tư thế

Vòng lặp này là lõi của sản phẩm. Càng nhiều nhà dùng thì càng có nhiều tư thế thật được thu về, mô hình càng chính xác. Đây cũng là lợi thế mà đối thủ mới vào khó đuổi kịp.

*Diagram: Mỗi báo nhầm hoặc tư thế lạ quay lại thành dữ liệu huấn luyện (vòng lặp bổ sung tư thế · 6 bước, 1 cổng)*

Mô hình không qua được cổng đánh giá thì quay lại bước thu thập. Mô hình qua cổng thì được phát hành dần. Phản hồi từ các nhà sau đó lại trở thành dữ liệu mới.

**Quy trình thêm một tư thế mới**, ví dụ “trượt chân khi bước xuống bậc”:

1. Tạo nhãn mới trong thư viện, kèm mô tả và một vài ví dụ.
2. Thu ít nhất 50 chuỗi bộ xương bằng hai cách. Cách thứ nhất là quay dàn dựng. Cách thứ hai là tìm trong kho sự kiện thật những chuỗi có bộ xương giống ví dụ.
3. Gán nhãn, sau đó một người thứ hai kiểm tra lại 10% số mẫu.
4. Huấn luyện lại trên toàn bộ dữ liệu cũ và mới.
5. Cổng đánh giá trên bộ kiểm thử cố định có ba điều kiện:
   1. Tỉ lệ phát hiện các kiểu ngã cũ không giảm.
   2. Nhãn mới đạt ngưỡng đã đặt trước.
   3. Số lần báo nhầm trên dữ liệu sinh hoạt thường không tăng.
6. Phát hành dần theo mục cập nhật mô hình bên dưới. Khi nhãn mới chưa đủ mẫu, hộp chỉ ghi nhận nó làm dữ liệu, chưa phát cảnh báo.

## Dữ liệu và thư viện tư thế

Thư viện tư thế là danh mục nhãn có phân cấp, lưu trong cơ sở dữ liệu. Nó tách thành hai nhóm: “ngã” và “giống ngã nhưng không phải ngã”. Nhóm thứ hai quan trọng ngang nhóm thứ nhất, vì phần lớn báo nhầm đến từ đây.

| Nhóm | Nhãn ban đầu (thêm dần) |
| --- | --- |
| Ngã | ngã về trước, ngã ngửa, ngã nghiêng, trượt khỏi giường, ngã khi đứng dậy khỏi ghế, quỵ từ từ xuống sàn |
| Giống ngã | nằm xuống giường, ngồi bệt xuống sàn, cúi nhặt đồ, tập thể dục trên sàn, nằm sofa |
| Sinh hoạt thường | đứng, đi, ngồi ghế, nằm giường |

Mỗi nhãn lưu các thông tin sau: mã, mô tả, video hoặc bộ xương ví dụ, số mẫu hiện có, ngày thêm vào thư viện, và mô hình đầu tiên nhận ra được nhãn đó. Một nhãn mới chỉ được bật cảnh báo khi đã đủ mẫu, mốc đề xuất là ít nhất 50 chuỗi.

| Nguồn dữ liệu | Cách thu | Vai trò |
| --- | --- | --- |
| UR Fall Detection, Le2i | Bộ dữ liệu công khai, chạy MediaPipe để lấy bộ xương | Mô hình khởi đầu; kiểm tra giấy phép trước khi dùng thương mại |
| Quay dàn dựng | Người đóng vai ngã lên đệm, trong bối cảnh nhà Việt: sàn gạch, giường thấp, ghế nhựa | Thêm tư thế mới nhanh |
| Sự kiện thật | Bộ đệm sự kiện từ các hộp đã lắp, kèm phản hồi “đúng” hoặc “nhầm” của gia đình | Nguồn quý nhất, đúng với thực tế |
| Tăng cường dữ liệu | Xoay, thêm nhiễu và đổi tỉ lệ cơ thể trên bộ xương có sẵn | Nhân số mẫu, giảm phụ thuộc vào góc camera |

Chuỗi bộ xương được lưu trong kho file (S3 hoặc MinIO), còn thông tin mô tả lưu trong Postgres. Mỗi lần huấn luyện ghi lại ảnh chụp tập dữ liệu đã dùng, để chạy lại được đúng kết quả cũ.

## Cập nhật mô hình xuống thiết bị (OTA)

Mô hình mới được đưa xuống các hộp theo từng đợt. Nếu tỉ lệ cảnh báo tăng bất thường, hệ thống tự quay về bản cũ.

1. **Kho mô hình:** dùng MLflow, lưu mỗi phiên bản cùng điểm đánh giá và tập dữ liệu đã dùng để huấn luyện.
2. **Hộp tự hỏi:** cứ 6 giờ, hộp hỏi máy chủ xem có bản mới không. Hộp tải file đã ký số và kiểm tra chữ ký trước khi nạp.
3. **Chạy song song (shadow):** trong 48 giờ, bản mới chạy cạnh bản cũ nhưng không được phát cảnh báo. Hộp chỉ ghi lại hai bản khác nhau ở đâu.
4. **Phát hành dần:** 5% số hộp, rồi 25%, rồi 100%. Mỗi bước chỉ đi tiếp khi tỉ lệ “báo nhầm” do gia đình đánh dấu không tăng.
5. **Quay lại bản cũ:** hộp luôn giữ bản trước. Một lệnh từ máy chủ, hoặc kết quả tự kiểm tra lỗi, sẽ đưa hộp về bản đó.
6. **Cá nhân hóa (giai đoạn sau):** giữ mô hình chung, nhưng chỉnh ngưỡng theo từng nhà. Ví dụ nhà có người hay nằm sàn cho mát thì chỉnh ngưỡng riêng cho nhà đó.

## Quyền riêng tư

Hình ảnh trong nhà và thông tin về sức khỏe của người già là dữ liệu cá nhân nhạy cảm. Nó chịu sự điều chỉnh của [Luật Bảo vệ dữ liệu cá nhân số 91/2025/QH15](https://thuvienphapluat.vn/van-ban/Bo-may-hanh-chinh/Luat-Bao-ve-du-lieu-ca-nhan-2025-so-91-2025-QH15-625628.aspx) và [Nghị định 356/2025/NĐ-CP](https://www.ey.com/vi_vn/technical/tax/tax-and-law-updates/nghi-dinh-so-356-2025-nd-cp-quy-dinh-chi-tiet-mot-so-dieu-va-bien-phap-thi-hanh-luat-bao-ve-du-lieu-ca-nhan) hướng dẫn luật này. Cần luật sư rà soát trước khi bán.

- **Mặc định chỉ bộ xương rời khỏi nhà.** Clip video chỉ được gửi khi gia đình bật mục “chia sẻ để cải thiện”. Gia đình tắt được mục này và yêu cầu xóa bất cứ lúc nào.
- **Xin đồng ý riêng.** Cần sự đồng ý của chính người già, không chỉ của người con trả tiền.
- **Người gán nhãn không thấy mặt.** Họ chỉ xem bộ xương, hoặc video đã làm mờ mặt.
- **Mã hóa và giới hạn thời gian lưu.** Dữ liệu được mã hóa khi truyền và khi lưu. Clip có thời hạn lưu, còn bộ xương đã bỏ nhận dạng thì giữ lâu để huấn luyện.

## Lộ trình triển khai và công nghệ đề xuất

Nên làm vòng lặp bổ sung tư thế bằng tay trước, rồi mới tự động hóa. Khi chưa có vài chục hộp đang chạy thật thì chưa cần hạ tầng OTA phức tạp.

1. **Bản thử:** webcam hoặc camera IP, chạy MediaPipe và Random Forest trên laptop, huấn luyện bằng UR Fall và Le2i, gửi cảnh báo Zalo thử. Điều kiện qua cửa: phát hiện đúng phần lớn các cú ngã dàn dựng trong nhà thật.
2. **Thí điểm 10–20 nhà:** đưa pipeline lên hộp tại nhà, thêm bộ đệm sự kiện và nút “đúng” hoặc “nhầm” trên cảnh báo. Gán nhãn bằng Label Studio, huấn luyện lại bằng tay mỗi 2 tuần, cập nhật mô hình bằng script. Điều kiện qua cửa: số lần báo nhầm mỗi nhà mỗi tuần thấp đến mức gia đình chấp nhận được.
3. **Sản phẩm:** thêm kho mô hình, bộ kiểm thử cố định, chạy song song (shadow), phát hành dần và chuyển sang LSTM.
4. **Về sau:** vòng đeo tay dùng chung thư viện nhãn và vòng lặp dữ liệu, chỉ khác ở nguồn tín hiệu là cảm biến gia tốc thay cho bộ xương.

| Thành phần | Công nghệ đề xuất |
| --- | --- |
| Hộp tại nhà | Raspberry Pi 5 hoặc mini PC; Python, OpenCV, MediaPipe, ONNX Runtime |
| Kết nối hộp và máy chủ | MQTT qua TLS cho sự kiện; HTTPS để tải mô hình |
| Máy chủ | FastAPI, Postgres, MinIO hoặc S3 |
| Gán nhãn | Label Studio, hoặc tự làm trang xem lại bộ xương |
| Huấn luyện và kho mô hình | scikit-learn, PyTorch, MLflow |
| Cảnh báo | Zalo ZNS và gọi điện tự động qua một nhà cung cấp tổng đài |
| App gia đình | Zalo Mini App hoặc web app |
