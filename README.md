# Khởi nghiệp sáng tạo

Kho tổng hợp mọi thứ của dự án khởi nghiệp của **Ngọc**: ý tưởng đã khảo sát, kế hoạch kinh doanh, quyết định đã chốt và code sản phẩm chính (**Rikkei Edu** – phần mềm quản trị cho doanh nghiệp đào tạo).

Mục đích của repo: bất kỳ ai (người hay AI agent) mở repo này ra đều hiểu được dự án đang làm gì, đã quyết định gì và vì sao, mà không cần đọc lại các cuộc hội thoại cũ.

> **AI agent:** đọc [`AGENTS.md`](AGENTS.md) trước khi làm bất cứ việc gì.

## Trạng thái nhanh (cập nhật 2026-12-20)

| Hướng | Trạng thái | Tài liệu |
| --- | --- | --- |
| **Rikkei Edu** – phần mềm vận hành + tài chính cho doanh nghiệp đào tạo | 🟢 **Hướng chính.** Prototype v0.10.0 chạy được, 34/34 test đạt | [`rikkei-edu/`](rikkei-edu/), [PRD](docs/rikkei-edu/PRD-quan-tri-noi-bo-rikkei-education.md), [kế hoạch kinh doanh](docs/y-tuong/02-ke-hoach-kinh-doanh-phan-mem-quan-ly-dao-tao.md) |
| Dịch vụ tự động hóa cho doanh nghiệp nhỏ | 🟡 Làm song song để có dòng tiền, chỉ nhận khách ngành đào tạo | [kế hoạch kinh doanh](docs/y-tuong/02-ke-hoach-kinh-doanh-phan-mem-quan-ly-dao-tao.md) (mục "Hướng 2") |
| Thiết bị / camera AI báo té ngã cho người già | 🟡 Đã có thiết kế kiến trúc, chưa code | [khảo sát](docs/y-tuong/03a-bao-te-nga-khao-sat-thi-truong.md), [thiết kế](docs/y-tuong/03b-thiet-ke-ai-phat-hien-te-nga.md) |
| Cảnh báo ngập tầng hầm | ⏸️ **Gác lại** – Ngọc đánh giá chưa đủ khả thi thương mại | [khảo sát](docs/y-tuong/04-canh-bao-ngap-khao-sat-thi-truong.md) |
| Hướng kiếm tiền mới (2026-12-21): phần mềm cho công ty phái cử lao động / du học Nhật, gói tuân thủ dữ liệu cá nhân, triển khai Lark, EUDR, khóa AI nội bộ | 🔵 Mới khảo sát, chờ Ngọc chọn. Đề xuất ưu tiên phái cử Nhật | [khảo sát](docs/y-tuong/05-tim-them-huong-kiem-tien.md) |
| Nền tảng quản lý trung tâm gia sư / lớp học thêm | ⏸️ Không ưu tiên – thị trường đông, giá thấp | [kế hoạch kinh doanh](docs/y-tuong/02-ke-hoach-kinh-doanh-phan-mem-quan-ly-dao-tao.md) |

## Cấu trúc repo

```
README.md                  ← bạn đang đọc
AGENTS.md                  ← hướng dẫn cho AI agent (CLAUDE.md trỏ về đây)
docs/
  yeu-cau-va-quyet-dinh.md ← các yêu cầu, sở thích và quyết định Ngọc đã chốt (quan trọng nhất)
  lich-su-du-an.md         ← diễn biến dự án theo thời gian
  y-tuong/                 ← các ý tưởng đã khảo sát (36 ý tưởng, kế hoạch KD, báo té ngã, cảnh báo ngập, hướng kiếm tiền mới)
  rikkei-edu/              ← PRD của Rikkei Edu
rikkei-edu/                ← code prototype (Node.js thuần, không cần npm install)
luu-tru/                   ← bản cũ, chỉ để tham khảo
```

## Chạy thử Rikkei Edu

Cần Node.js 20 trở lên.

```bash
cd rikkei-edu
npm start          # mở http://localhost:3000, mật khẩu demo mọi tài khoản: Rikkei@2026
npm test
```

Bản xem thử chạy ngay trên trình duyệt (không cần cài): https://claude.ai/artifact/6bZs3uvnX4TGWv5cHuF9h1

## Nguồn gốc code

- `rikkei-edu/` chép từ repo [ThanhNgocTNg/RikkeiEduPrototype](https://github.com/ThanhNgocTNg/RikkeiEduPrototype), nhánh `v0.4.0-ke-toan-misa`, commit `df38646` (v0.10.0, 2026-12-20). Nhánh này **chưa merge** vào `main` của repo gốc.
- Từ nay có thể phát triển tiếp ngay trong thư mục `rikkei-edu/` của repo này (xem `AGENTS.md`).
