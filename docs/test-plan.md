# Kế hoạch kiểm thử GoodLib

## Mục tiêu và phạm vi

Đảm bảo 15 [User Stories](user-stories.md) và các bất biến tồn kho, lịch sử, quyền truy cập, migration đạt trước khi phát hành. Phạm vi gồm danh mục, ba vai trò, bản sách, độc giả, phiếu mượn/trả/gia hạn, quá hạn/phạt, đặt giữ, cấu hình, thống kê, tài khoản và quick-start. Máy quét vật lý và triển khai Internet không nằm trong kiểm thử tự động này.

## Môi trường và dữ liệu

Node.js 24, SQLite riêng cho từng suite, Supertest và Chromium Playwright, Windows/Ubuntu trong GitHub Actions. Dùng fixtures DB tạm trong tests/fixtures, dữ liệu demo và clock cố định cho ngày quá hạn. Không chạy trên DB vận hành. Nguồn: [fixtures](../tests/fixtures), [seed](../db/seeds/demo.js), [CI](../.github/workflows/ci.yml).

| Mức / nhóm            | Phương pháp                        | Điều kiện đạt                                                            | Lệnh / minh chứng                              |
| --------------------- | ---------------------------------- | ------------------------------------------------------------------------ | ---------------------------------------------- |
| Lint và định dạng     | Phân tích tĩnh                     | Không lỗi, format nhất quán                                              | npm run lint; npm run format:check             |
| Chức năng và tích hợp | node:test, Supertest, SQLite       | 118 ca đạt, bao phủ thành công, lỗi, biên, rollback, tranh chấp bản cuối | npm test; [20 file test](../tests/integration) |
| UI                    | Playwright Chromium                | 16 kịch bản đạt, điều hướng, form, phân quyền, responsive                | npm run test:e2e; [6 file E2E](../tests/e2e)   |
| Smoke                 | Tiến trình thật và DB tạm          | Khởi động, CRUD, restart, dữ liệu còn                                    | npm run test:smoke                             |
| Nghiệm thu danh mục   | 12 bước có kết quả thực tế         | 12/12, gồm audit riêng                                                   | npm run test:acceptance                        |
| Hiệu năng tìm kiếm    | 10.000 đầu sách, p95 HTTP loopback | p95 dưới 2 giây mỗi truy vấn                                             | npm run test:search-performance                |

## Quy trình và trách nhiệm

1. Người triển khai và QA tái hiện lỗi/đưa ca kiểm thử vào suite phù hợp, ghi ID story/WBS theo [ma trận truy vết](traceability-matrix.md).
2. Chạy các cổng kiểm định trước PR, lưu kết quả và ảnh nếu có. Kiểm thử nghiệm thu dùng thư mục artifacts cục bộ.
3. CI Windows/Ubuntu chạy lint, format, integration, smoke, acceptance, E2E. Kiểm tra kết quả hai runner trước merge.
4. Lỗi ghi theo mẫu [Bug Report](bug-report.md); lỗi nghiêm trọng làm mất dữ liệu, sai tồn, sai quyền hoặc chặn chức năng chính phải được xử lý và kiểm thử lại.
5. Tiêu chí hoàn thành gồm đầy đủ ca bắt buộc, không lỗi chặn trong phạm vi, có bằng chứng đa nền tảng, tài liệu và script tái lập. Báo cáo thực chạy nằm tại [báo cáo hiệu chỉnh bàn giao](handoff-review.md) và CI.

## Ca nghiệm thu tiêu biểu

| ID               | Tiền điều kiện / bước                                                              | Mong đợi                                                             |
| ---------------- | ---------------------------------------------------------------------------------- | -------------------------------------------------------------------- |
| QA-01 · US-01    | Chọn phiếu có hai mã, mã thứ hai không hợp lệ; gửi                                 | 409/404/422 theo lỗi, không phiếu/lượt/event/tồn bị thay đổi         |
| QA-02 · US-06    | Trả bản quá hạn, đổi đơn giá giữa xem trước và POST                                | 409; xác nhận số mới rồi ghi phạt và hoàn kho đúng một lần           |
| QA-03 · US-10/15 | Giữ bản cuối, nhân viên khác mượn trực tiếp, sau đó xác nhận giữ                   | Mượn trực tiếp bị chặn; xác nhận tạo đúng một lượt và giải phóng giữ |
| QA-04 · US-02/13 | READER gửi POST quản lý tài khoản; ADMIN khóa phiên đang hoạt động                 | 403; phiên bị khóa không truy cập lại                                |
| QA-05 · US-07    | Mở 2 tab gia hạn, lưu tab đầu rồi gửi tab cũ                                       | Tab cũ bị từ chối, hạn và sự kiện không ghi thêm                     |
| QA-06 · US-11    | Hai quản trị viên mở quy định, người thứ nhất lưu rồi người thứ hai lưu dữ liệu cũ | 409; giá trị mới không bị ghi đè                                     |
