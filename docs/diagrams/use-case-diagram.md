# GoodLib · Use Case Diagram

Bốn tác nhân nghiệp vụ Khách, Bạn đọc (READER), Thủ thư (LIBRARIAN), Quản trị viên (ADMIN). Người dùng đã đăng nhập là tác nhân tổng quát. Admin kế thừa quyền thủ thư. Đăng nhập và đăng xuất là hai mục tiêu khác nhau. Nhân viên và bạn đọc đều có thể tìm sách trong khu vực tương ứng.

![Use Case Diagram](uml/use-case.svg)

[Nguồn PlantUML](uml/use-case.puml) · [User Stories](../user-stories.md) · [Ma trận truy vết](../traceability-matrix.md)

Mỗi use case dùng tên nghiệp vụ; kiểm tra quyền, CSRF, tồn và tính phạt là hành vi bên trong được mô tả ở Activity/Sequence. Gia hạn theo quy định cấu hình hiện hành.
