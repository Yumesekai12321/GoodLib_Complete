# Sprint Backlogs · tổng hợp bàn giao

Bốn Sprint được tổng hợp hồi cứu từ WBS và báo cáo đã lưu. Mỗi Sprint ghi mục tiêu, PBI chọn, kế hoạch việc và điều kiện nghiệm thu. Kết quả ngày/ước lượng chính thức theo tài liệu gốc của nhóm.

## Sprint 1 — Danh mục đầu sách

**Mục tiêu:** vận hành CRUD danh mục có tồn kho chính xác, lưu SQLite và tìm kiếm tiếng Việt.

**PBI:** US-05 (đầu sách), US-09 (mã/tên).

| WBS         | Kế hoạch thực hiện                                 | Kết quả |
| ----------- | -------------------------------------------------- | ------- |
| S1-01       | Chốt hợp đồng danh mục, tiêu chí                   | Đạt     |
| S1-02       | Khởi tạo Express/EJS, SQLite, migration và CI      | Đạt     |
| S1-03       | Giao diện danh sách, phân trang và form            | Đạt     |
| S1-04–S1-05 | CRUD, validate, tồn và lưu trữ mềm                 | Đạt     |
| S1-06       | Tìm kiếm NFC, hoa/thường                           | Đạt     |
| S1-07–S1-10 | Test, tích hợp, restart, kiểm tra máy khác, review | Đạt     |

Nghiệm thu và kết quả lịch sử tại [báo cáo Sprint 1](sprint-1-report.md).

## Sprint 2 — Độc giả, bản sách, xác thực

**Mục tiêu:** quản lý đúng bản vật lý và hồ sơ, giới hạn truy cập theo ba vai trò.

**PBI:** US-02, US-03, US-04 và mở rộng US-05/US-09.

| WBS     | Kế hoạch thực hiện                      | Kết quả |
| ------- | --------------------------------------- | ------- |
| 2.1     | Chốt đặc tả và backlog                  | Đạt     |
| 2.2     | Auth, phiên SQLite, RBAC, cổng đọc      | Đạt     |
| 2.3     | Quản lý bản/mã vạch và audit tồn        | Đạt     |
| 2.4     | CRUD và tìm thẻ độc giả                 | Đạt     |
| 2.5–2.7 | Tìm tác giả/ISBN, UI, hồi quy CRUD/RBAC | Đạt     |
| 2.8–2.9 | Tích hợp và xác minh increment          | Đạt     |

Nghiệm thu tại [báo cáo Sprint 2](sprint-2-report.md) và [tasks Sprint 2–3](../specs/001-circulation-and-access/tasks.md).

## Sprint 3 — Lưu thông

**Mục tiêu:** lập phiếu và trả từng bản đúng tồn, gia hạn và lịch sử.

**PBI:** US-01, US-06 (trả), US-07, US-08, US-14.

| WBS     | Kế hoạch thực hiện                   | Kết quả |
| ------- | ------------------------------------ | ------- |
| 3.1     | Chốt luồng mượn và ngoại lệ          | Đạt     |
| 3.2     | Phiếu một/nhiều bản, điều kiện mượn  | Đạt     |
| 3.3     | Trả đúng bản, hoàn kho một lần       | Đạt     |
| 3.4     | Gia hạn, lưu hạn trước/sau           | Đạt     |
| 3.5     | Lịch sử cá nhân và nhật ký nhân viên | Đạt     |
| 3.6–3.7 | Luồng quét mã, danh sách quá hạn     | Đạt     |
| 3.8–3.9 | Kiểm thử biên, tích hợp, hồi quy     | Đạt     |

Nghiệm thu tại [báo cáo Sprint 3](sprint-3-report.md). Thiết bị quét vật lý là mục thử nghiệm còn mở được ghi trong báo cáo.

## Sprint 4 — Hoàn thiện vận hành

**Mục tiêu:** đặt giữ, phạt, quy định động, thống kê và bàn giao.

**PBI:** US-10, US-11, US-12, US-15; mở rộng US-01/03/04/05/06/07/09/14.

Dùng mã WBS chính thức trong [báo cáo Sprint 4](sprint-4-report.md). Cột PR xác nhận công việc bằng số PR, tránh nhầm với mã thứ tự đã ghi ở các bảng tổng hợp commit khác.

| WBS   | Kế hoạch thực hiện                | PR triển khai | Kết quả |
| ----- | --------------------------------- | ------------- | ------- |
| S4-01 | Thống kê và biểu đồ               | #28           | Đạt     |
| S4-02 | Đặt giữ, xác nhận/hủy/từ chối, UI | #27           | Đạt     |
| S4-03 | Kiểm thử tích hợp và E2E          | #31           | Đạt     |
| S4-04 | Ràng buộc DB, audit, tích hợp     | #29           | Đạt     |
| S4-05 | Fixture, smoke, demo              | #30           | Đạt     |
| S4-06 | Điều phối và nghiệm thu           | #32           | Đạt     |
| S4-07 | Quy định động                     | #25           | Đạt     |
| S4-08 | Tính và chốt phạt                 | #26           | Đạt     |

### Mở rộng sau Sprint 4

US-13 quản lý tài khoản, cứng hóa auth/quy định, Observer, quick-start và tài liệu thiết kế được ghi riêng tại [báo cáo Sprint 4.5](contributions/sprint-4/02-son-sprint-4.5.md). PR #33–#35 mở rộng và đồng bộ tài liệu; PR #36 phát hành sang release. PR #37–#38 sửa định dạng dòng khi sinh SESSION_SECRET. Hồ sơ cập nhật hiện hành ở [báo cáo hiệu chỉnh bàn giao](handoff-review.md).

## Definition of Done kỹ thuật

Mỗi PBI đạt khi hành vi và ngoại lệ tương ứng hoạt động, kiểm thử có bằng chứng, mã/tài liệu đã tích hợp, tồn kho và lịch sử nhất quán. Xem [ma trận truy vết](traceability-matrix.md), [Test Plan](test-plan.md).
