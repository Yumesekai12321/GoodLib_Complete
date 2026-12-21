# Tầm nhìn sản phẩm GoodLib

## Mục tiêu sản phẩm

GoodLib giúp một thư viện quản lý đầu sách, bản sách vật lý, độc giả và lưu thông trên một hệ thống duy nhất. Thủ thư giảm sai sót khi quét mã mượn/trả, bạn đọc tra cứu và đặt giữ sách còn khả dụng, quản trị viên kiểm soát quy định và tài khoản.

| Đối tượng     | Nhu cầu                                             | Giá trị                                          |
| ------------- | --------------------------------------------------- | ------------------------------------------------ |
| Thủ thư       | Quản lý danh mục, thẻ, mượn/trả, gia hạn và đặt giữ | Biết chính xác bản nào còn, đang mượn và quá hạn |
| Bạn đọc       | Tra cứu, xem lịch sử riêng, đặt giữ và hủy yêu cầu  | Chủ động chọn sách và theo dõi thời hạn          |
| Quản trị viên | Cấu hình quy định, quản lý tài khoản, xem thống kê  | Vận hành nhất quán, kiểm soát quyền truy cập     |

## Phạm vi increment cuối

Danh mục và bản vật lý, hồ sơ độc giả, xác thực ba vai trò, phiếu mượn một hoặc nhiều bản, trả từng bản, gia hạn, quá hạn, phạt được chốt khi trả, đặt giữ có thời hạn, quy định động, thống kê và quản trị tài khoản. Triển khai cục bộ với Node.js 24, Express/EJS và SQLite.

Thành công được xác định bằng [tiêu chí của từng User Story](user-stories.md), tồn kho nhất quán sau mỗi giao dịch, truy cập đúng vai trò và các bước nghiệm thu tái lập trên DB cô lập.

Phạm vi ngoài increment gồm thanh toán phạt trực tuyến, sách điện tử, đồng bộ đa chi nhánh và danh sách chờ cho đầu sách hết bản. Các quy tắc mặc định và khả năng cấu hình được ghi tại [README](../README.md#tính-năng-và-quy-tắc). Đặc tả triển khai ban đầu là hồ sơ lịch sử; tài liệu này phản ánh phiên bản cuối đã triển khai.
