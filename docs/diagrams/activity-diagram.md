# GoodLib · Activity Diagrams

Các quy trình có initial/final node, quyết định có guard, swimlane và điểm giao dịch. Các nhánh lỗi kết thúc yêu cầu hiện tại; gửi biểu mẫu đã chỉnh là một yêu cầu mới.

## AD-01 · Lập phiếu mượn (US-01)

![Lập phiếu](uml/activity-checkout.svg)

[Nguồn](uml/activity-checkout.puml) · [loanService](../../src/services/loanService.js). operationId chỉ áp dụng cho form chọn đầu sách/độc giả. Các đường mượn bằng mã bản kiểm tra khóa bản rảnh. Số giữ hiệu lực được đếm theo expires_at.

## AD-02 · Đặt giữ và xử lý (US-10, US-15)

![Đặt giữ](uml/activity-reservation.svg)

[Nguồn](uml/activity-reservation.puml) · [reservationService](../../src/services/reservationService.js). Việc hết hạn được cập nhật khi hệ thống xử lý dữ liệu; không có tiến trình scheduler riêng. Giữ tồn theo đầu sách, chỉ gán bản cụ thể lúc xác nhận.

## AD-03 · Trả sách và chốt phạt (US-06)

![Trả sách](uml/activity-return.svg)

[Nguồn](uml/activity-return.puml) · [loanService](../../src/services/loanService.js).

## AD-04 · Gia hạn (US-07)

![Gia hạn](uml/activity-renew.svg)

[Nguồn](uml/activity-renew.puml) · [loanService](../../src/services/loanService.js).
