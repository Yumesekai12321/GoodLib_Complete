# GoodLib · Database ERD

ERD vật lý gồm 12 bảng SQLite sau migration 001–009, dùng ký pháp Crow's Foot. PK là khóa chính, FK là khóa ngoại, UQ là duy nhất, dấu ? là trường nullable. Dấu * mô tả thuộc tính bắt buộc về ngữ nghĩa dựa trên schema.

![Database ERD](uml/database-erd.svg)

[Nguồn PlantUML](uml/database-erd.puml) · [SQL migrations](../../db/migrations) · [Migration ledger](../../src/db/migrate.js).

## Các ràng buộc quan trọng

- users.reader_id nullable và UNIQUE; CHECK yêu cầu đúng vai trò READER mới có liên kết thẻ. Actor trong phiếu, sự kiện và yêu cầu giữ có thể NULL; updated_by_user_id của quy định cũng nullable.
- book_copy_id và loan_slip_id được thêm bằng ALTER TABLE nên cột nullable ở schema. Loan mới phải có bản phù hợp theo service/audit; trigger 006 bắt buộc phiếu khớp độc giả và ngày mượn. Một phiếu có tối thiểu một chi tiết theo service/audit, FK tự thân không đảm bảo phiếu có con.
- loans.book_copy_id có UNIQUE index có điều kiện returned_on IS NULL, chặn hai lượt mở cho một bản.
- reservations có UNIQUE index (reader_id, book_id) khi PENDING. loan_id NULL nếu chưa CONFIRMED; FK không có UNIQUE index theo loan_id, nên ERD vật lý cho phép nhiều yêu cầu tham chiếu một loan; quy trình nghiệp vụ tạo đúng một loan mới cho mỗi xác nhận.
- loan_events có khóa duy nhất (loan_id,event_type) cho BORROW/RETURN. RENEW có thể lặp theo policy.
- loan_slips.operation_id UNIQUE khi không NULL; dùng retry cho mượn thủ công. circulation_policies CHECK id=1 nên có tối đa một bản ghi.
- Số còn = tổng bản hoạt động − số lượt chưa trả; số có thể mượn = số còn − lượt giữ còn hiệu lực. Ngày lưu thông là ngày địa phương, expires_at/timestamp là ISO thời gian.

Phiên và login_attempts là bảng runtime, session chứa dữ liệu JSON chứ không có FK users. schema_migrations dùng version làm PK.
