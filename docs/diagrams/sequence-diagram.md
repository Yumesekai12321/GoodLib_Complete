# GoodLib · Sequence Diagrams

Các POST đi qua Express/security và controller; controller trả HTTP 303 sau thao tác thành công. Các service thực thi giao dịch, repository ghi SQL, Observer nhận sự kiện hậu commit.

## SD-01 · Đăng nhập (US-02)

![Đăng nhập](uml/sequence-login.svg)

[Nguồn](uml/sequence-login.puml) · [authController](../../src/controllers/authController.js) · [authService](../../src/services/authService.js).

## SD-02 · Mượn nhiều bản (US-01)

![Mượn nhiều bản](uml/sequence-batch.svg)

[Nguồn](uml/sequence-batch.puml) · [loanService](../../src/services/loanService.js). Không có operationId trong form batch; kiểm tra mã trùng diễn ra trước giao dịch. Lỗi mã trùng trả 422.

## SD-03 · Đặt giữ và xác nhận (US-10, US-15)

![Đặt giữ/xác nhận](uml/sequence-reservation.svg)

[Nguồn](uml/sequence-reservation.puml) · [reservationController](../../src/controllers/reservationController.js). Hai yêu cầu HTTP độc lập; bước xác nhận dùng slot đã giữ và chuyển hướng về danh sách đặt giữ.

## SD-04 · Trả và chốt phạt (US-06)

![Trả và chốt phạt](uml/sequence-return.svg)

[Nguồn](uml/sequence-return.puml) · [loanController](../../src/controllers/loanController.js).

## SD-05 · Gửi lại form mượn thủ công (US-01)

![Retry thủ công](uml/sequence-manual-retry.svg)

[Nguồn](uml/sequence-manual-retry.puml) · [loanService](../../src/services/loanService.js).
