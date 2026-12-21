# User Stories của increment cuối

Danh sách này được tổng hợp từ đặc tả Sprint 2–3, báo cáo Sprint 1–4, phần mở rộng Sprint 4.5 và hành vi đã triển khai. Giữ ID lịch sử US-01–US-09, bổ sung US-05 và US-10–US-15 để định danh đầy đủ các chức năng. US-08 tập trung vào lịch sử cá nhân; nhật ký nghiệp vụ được tách thành US-14. Giá trị cấu hình bên dưới là mặc định.

## US-01 — Lập phiếu mượn

Là Thủ thư, tôi muốn lập phiếu cho một hoặc nhiều bản bằng mã thẻ và mã bản hoặc chọn đầu sách, để ghi chính xác sách giao cho độc giả.

- Với thẻ hoạt động, bản rảnh và hạn mức đủ, tạo một phiếu gồm đúng các chi tiết, ngày mượn địa phương và hạn trả theo quy định (mặc định 14 ngày).
- Tổng bản chưa trả + lượt giữ còn hiệu lực + bản yêu cầu không vượt hạn mức (mặc định 5). Từ chối nếu độc giả có lượt quá hạn.
- Mã bản sai, trùng trong phiếu, bản không hoạt động, hết bản hoặc số giữ khác chiếm hết khả dụng làm từ chối toàn phiếu. Tồn kho, phiếu và nhật ký cùng rollback nếu ghi lỗi.
- Nếu ngày/hạn dự kiến đổi, yêu cầu xác nhận lại. Gửi lại cùng operationId của biểu mẫu chọn đầu sách/độc giả mở phiếu đã lập nếu cùng người thực hiện và dữ liệu; mã quét và phiếu nhiều bản được bảo vệ khỏi mượn trùng bằng trạng thái bản và ràng buộc DB.
- Khi thành công ghi sự kiện BORROW và trừ số còn của từng bản trong cùng giao dịch.

## US-02 — Đăng nhập và đăng xuất

Là người có tài khoản thư viện, tôi muốn đăng nhập và đăng xuất an toàn để chỉ truy cập chức năng thuộc vai trò của mình.

- Tài khoản hoạt động và mật khẩu đúng tạo phiên mới, chuyển Bạn đọc đến danh mục, nhân viên đến quản lý sách.
- Mật khẩu sai trả 401, vượt giới hạn thử trả 429, CSRF sai trả 403.
- Đăng xuất hủy phiên; yêu cầu vượt quyền bị chặn ở server. Tài khoản bị khóa không tiếp tục dùng phiên cũ.

## US-03 — Quản lý bản sách

Là Thủ thư, tôi muốn quản lý mã vạch từng bản để tìm và lưu thông đúng bản vật lý.

- Thêm, sửa mã và lưu trữ bản thuộc đúng đầu sách; mã hợp lệ, duy nhất kể cả bản lưu trữ.
- Bản đang có lượt mở không được đổi mã hoặc lưu trữ; số bản khả dụng còn lại phải đủ cho lượt giữ.
- Tổng bản hoạt động và số còn luôn khớp với bản vật lý và lượt mượn chưa trả.

## US-04 — Quản lý thẻ độc giả

Là Thủ thư, tôi muốn tạo, chỉnh sửa, tìm kiếm và lưu trữ hồ sơ độc giả để quản lý người sử dụng thư viện.

- Mã thẻ và họ tên hợp lệ; mã thẻ trùng bị từ chối, kể cả thẻ đã lưu trữ.
- Tìm theo mã hoặc họ tên tiếng Việt không phân biệt hoa/thường, giữ dấu.
- Chặn lưu trữ thẻ còn lượt mượn mở hoặc giữ hiệu lực; lịch sử trước đó vẫn đọc được.

## US-05 — Quản lý đầu sách

Là Thủ thư, tôi muốn quản lý thông tin và số lượng đầu sách để danh mục phản ánh kho thực tế.

- Tạo đầu sách với mã/tên hợp lệ, mã duy nhất, tổng bản nguyên không âm; tạo bản tương ứng.
- Sửa thông tin và tổng trong giới hạn bản đang mượn/đang giữ; server không nhận available_quantity từ form.
- Lưu trữ mềm có xác nhận khi không còn lượt mở hoặc giữ hiệu lực; giữ mã và lịch sử sau khởi động lại.

## US-06 — Trả bản sách và chốt phạt

Là Thủ thư, tôi muốn tìm bản đang mượn bằng mã vạch và xác nhận trả để hoàn đúng bản và ghi khoản phạt nếu quá hạn.

- Hiển thị bản, hạn trả, ngày trễ và tiền phạt dự kiến theo quy định hiện hành.
- Nếu dự kiến thay đổi khi POST, trả 409 và hiển thị lại số mới; người dùng xác nhận lại.
- Ghi ngày trả, ngày trễ, tiền phạt, đơn giá áp dụng, sự kiện RETURN và tăng số còn đúng một lần; các chi tiết khác giữ nguyên.
- Lượt đã trả không được trả lần hai; sửa quy định sau đó không đổi tiền phạt đã chốt.

## US-07 — Gia hạn

Là Thủ thư, tôi muốn gia hạn lượt mượn đủ điều kiện để bạn đọc có thêm thời gian sử dụng sách.

- Chỉ gia hạn lượt chưa trả, chưa quá hạn và còn số lần theo quy định (mặc định một lần).
- Hạn mới bằng hạn cũ cộng số ngày gia hạn hiện hành (mặc định 14); hôm nay bằng hạn vẫn cho phép.
- Xác nhận lại khi dự kiến thay đổi; cập nhật hạn, số lần và sự kiện RENEW với hạn trước/sau nguyên tử, số còn giữ nguyên.

## US-08 — Xem lịch sử cá nhân

Là Bạn đọc, tôi muốn xem lịch sử và hạn trả của chính mình để biết sách nào cần trả.

- Chỉ hiển thị bản, phiếu, ngày mượn, hạn trả, ngày trả và trạng thái thuộc hồ sơ liên kết phiên.
- Lọc trạng thái và phân trang; thay đổi tham số readerId không đọc được hồ sơ của người khác.
- Sau khi nhân viên trả hoặc gia hạn, lần tải tiếp theo phản ánh dữ liệu mới.

## US-09 — Tra cứu danh mục

Là Bạn đọc, tôi muốn tìm theo mã, tên, tác giả hoặc ISBN để biết đầu sách nào phù hợp và còn bản.

- Chỉ hiển thị đầu sách hoạt động; tìm chứa theo mã, tên, tác giả hoặc ISBN, viết hoa/thường tiếng Việt và NFC/NFD tương đương, giữ dấu.
- Chuẩn hóa khoảng trắng/gạch nối ISBN; giữ ký tự wildcard như ký tự thường.
- Hiển thị số còn và số có thể mượn sau giữ hiệu lực. Nhân viên có cùng tiêu chí tìm trong khu vực quản lý; benchmark đo p95 HTTP loopback dưới 2 giây với 10.000 đầu sách.

## US-10 — Đặt giữ và hủy yêu cầu

Là Bạn đọc, tôi muốn giữ một đầu sách còn khả dụng và theo dõi/hủy yêu cầu của mình để chủ động đến mượn trước hạn giữ.

- Khi thẻ hoạt động, không quá hạn, dưới hạn mức và còn bản khả dụng, tạo PENDING với expires_at theo quy định (mặc định 24 giờ); không tạo lượt mượn ngay.
- Chặn một yêu cầu PENDING trùng đầu sách/độc giả; chặn vượt hạn mức hoặc hết khả dụng.
- Bạn đọc chỉ xem/hủy yêu cầu của mình còn PENDING và chưa hết hạn; hủy hoặc hết hạn giải phóng chỗ giữ, số còn vật lý không tăng.

## US-11 — Cấu hình quy định lưu thông

Là Quản trị viên, tôi muốn điều chỉnh hạn mức, thời hạn, gia hạn, tiền phạt và giờ giữ để áp dụng quy định của thư viện.

- Chỉ ADMIN truy cập và lưu quy định. Dữ liệu nguyên trong khoảng theo validator, mức trần 0 nghĩa không giới hạn; mức trần khác 0 không nhỏ hơn đơn giá dương.
- Thay đổi lưu bền vững cùng người cập nhật và thời điểm; lưu phiên bản cũ bị từ chối 409.
- Giao dịch mới dùng quy định hiện hành. Hạn trả đã cấp và khoản phạt đã chốt được giữ; giữ đang hiệu lực vẫn được chuyển thành một lượt mượn sau khi hạn mức giảm nếu đáp ứng điều kiện khác.

## US-12 — Xem thống kê

Là Thủ thư hoặc Quản trị viên, tôi muốn xem số liệu danh mục, lưu thông, giữ và phạt để ưu tiên xử lý công việc.

- Hiển thị tổng đầu sách, bản sách, độc giả, lượt mở/quá hạn, giữ đang chờ, phạt tạm tính và đã ghi nhận.
- Biểu diễn trạng thái lượt mượn, đầu sách mượn nhiều, thể loại và lượt quá hạn cần xử lý bằng số liệu/biểu đồ.
- Dữ liệu phản ánh giao dịch đã commit; Bạn đọc và Khách không truy cập được khu vực thống kê.

## US-13 — Quản lý tài khoản

Là Quản trị viên, tôi muốn tạo, khóa và mở khóa tài khoản để kiểm soát quyền sử dụng hệ thống.

- Tạo tài khoản ba vai trò, username duy nhất và mật khẩu băm bcrypt; READER gắn đúng một thẻ hoạt động có sẵn hoặc thẻ mới.
- Khóa tài khoản thu hồi phiên; mở khóa yêu cầu đăng nhập lại.
- Chặn tự khóa và khóa quản trị viên hoạt động cuối cùng; Thủ thư/Bạn đọc bị chặn tại server.

## US-14 — Theo dõi quá hạn và nhật ký

Là Thủ thư, tôi muốn xem lượt quá hạn, chi tiết phiếu và nhật ký lưu thông để theo dõi trách nhiệm và xử lý sách chưa trả.

- Chỉ lượt chưa trả có due_on trước ngày địa phương hiện tại là quá hạn; hiển thị số ngày trễ và phạt tạm tính.
- Mở lịch sử theo độc giả/phiếu và xem sự kiện BORROW, RETURN, RENEW với thời điểm, người thực hiện và hạn trước/sau khi thích hợp.
- Nhật ký gắn đúng lượt/bản, giữ được lịch sử khi bản hoặc thẻ đã lưu trữ; lỗi giao dịch không tạo sự kiện thành công.

## US-15 — Xử lý yêu cầu đặt giữ

Là Thủ thư, tôi muốn xác nhận hoặc từ chối yêu cầu giữ còn hiệu lực để giao đúng bản sách hoặc giải phóng chỗ giữ.

- Chỉ xử lý PENDING trước expires_at; tùy chọn quét bản thuộc đúng đầu sách hoặc chọn tự động một bản rảnh.
- Kiểm tra lại thẻ, quá hạn, đầu sách và tồn giữ. Chuyển một slot giữ thành một lượt mượn, kể cả sau giảm hạn mức, nếu các điều kiện khác thỏa mãn.
- Ghi phiếu, lượt mượn, tồn, BORROW và cập nhật CONFIRMED/loan_id nguyên tử; lỗi rollback. Từ chối chuyển REJECTED, giữ hết hạn chuyển EXPIRED khi hệ thống xử lý dữ liệu, khả dụng được tính theo thời gian.

Xem [Product Backlog](product-backlog.md), [ma trận truy vết](traceability-matrix.md) và [kế hoạch kiểm thử](test-plan.md).
