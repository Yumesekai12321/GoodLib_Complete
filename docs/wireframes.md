# Wireframes giao diện GoodLib

27 wireframe mức thấp được dựng hồi cứu từ template EJS của increment cuối để mô tả bố cục và tương tác. Form thêm/sửa dùng chung tính một template, sáu partial không tính màn hình. Kiểm tra giao diện hoạt động tại [Playwright E2E](../tests/e2e).

## Nhóm 1

![Wireframes 1–9](wireframes/wireframes-1.svg)

| ID    | Màn hình            | Template                                                      |
| ----- | ------------------- | ------------------------------------------------------------- |
| WF-01 | Đăng nhập           | [auth/login.ejs](../src/views/auth/login.ejs)                 |
| WF-02 | Danh mục nhân viên  | [books/index.ejs](../src/views/books/index.ejs)               |
| WF-03 | Thêm / sửa đầu sách | [books/form.ejs](../src/views/books/form.ejs)                 |
| WF-04 | Lưu trữ đầu sách    | [books/archive.ejs](../src/views/books/archive.ejs)           |
| WF-05 | Danh sách bản       | [books/copies.ejs](../src/views/books/copies.ejs)             |
| WF-06 | Thêm / sửa bản      | [books/copy-form.ejs](../src/views/books/copy-form.ejs)       |
| WF-07 | Lưu trữ bản         | [books/copy-archive.ejs](../src/views/books/copy-archive.ejs) |
| WF-08 | Danh sách độc giả   | [readers/index.ejs](../src/views/readers/index.ejs)           |
| WF-09 | Thêm / sửa độc giả  | [readers/form.ejs](../src/views/readers/form.ejs)             |

## Nhóm 2

![Wireframes 10–18](wireframes/wireframes-2.svg)

| ID    | Màn hình         | Template                                                      |
| ----- | ---------------- | ------------------------------------------------------------- |
| WF-10 | Lưu trữ độc giả  | [readers/archive.ejs](../src/views/readers/archive.ejs)       |
| WF-11 | Quản lý mượn trả | [loans/index.ejs](../src/views/loans/index.ejs)               |
| WF-12 | Mượn một bản     | [loans/form.ejs](../src/views/loans/form.ejs)                 |
| WF-13 | Mượn nhiều bản   | [loans/batch.ejs](../src/views/loans/batch.ejs)               |
| WF-14 | Chi tiết phiếu   | [loans/slip.ejs](../src/views/loans/slip.ejs)                 |
| WF-15 | Xác nhận trả     | [loans/return.ejs](../src/views/loans/return.ejs)             |
| WF-16 | Xác nhận gia hạn | [loans/renew.ejs](../src/views/loans/renew.ejs)               |
| WF-17 | Nhật ký          | [loans/events.ejs](../src/views/loans/events.ejs)             |
| WF-18 | Yêu cầu đặt giữ  | [reservations/index.ejs](../src/views/reservations/index.ejs) |

## Nhóm 3

![Wireframes 19–27](wireframes/wireframes-3.svg)

| ID    | Màn hình          | Template                                                          |
| ----- | ----------------- | ----------------------------------------------------------------- |
| WF-19 | Xác nhận đặt giữ  | [reservations/confirm.ejs](../src/views/reservations/confirm.ejs) |
| WF-20 | Danh mục bạn đọc  | [portal/catalog.ejs](../src/views/portal/catalog.ejs)             |
| WF-21 | Lịch sử cá nhân   | [portal/history.ejs](../src/views/portal/history.ejs)             |
| WF-22 | Đặt mượn của tôi  | [portal/reservations.ejs](../src/views/portal/reservations.ejs)   |
| WF-23 | Quy định          | [settings/index.ejs](../src/views/settings/index.ejs)             |
| WF-24 | Thống kê          | [statistics/index.ejs](../src/views/statistics/index.ejs)         |
| WF-25 | Quản lý tài khoản | [users/index.ejs](../src/views/users/index.ejs)                   |
| WF-26 | Tạo tài khoản     | [users/form.ejs](../src/views/users/form.ejs)                     |
| WF-27 | Thông báo lỗi     | [errors/error.ejs](../src/views/errors/error.ejs)                 |
