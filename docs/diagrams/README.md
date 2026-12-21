# GoodLib · Bộ sơ đồ UML và ERD

Bộ sơ đồ bàn giao dùng PlantUML theo ký pháp UML 2.5.1 và Crow's Foot cho ERD. Mỗi tài liệu chứa SVG có thể xem trực tiếp trên GitHub cùng nguồn .puml có thể chỉnh sửa. [Chuẩn UML](https://www.omg.org/spec/UML/2.5.1) · [PlantUML](https://plantuml.com/).

| Loại                                | Nội dung                                                        |
| ----------------------------------- | --------------------------------------------------------------- |
| [Use Case](use-case-diagram.md)     | Tác nhân, ranh giới hệ thống, 19 ca sử dụng, phân quyền         |
| [Activity](activity-diagram.md)     | 4 quy trình mượn, đặt giữ, trả/phạt, gia hạn, guard và rollback |
| [Class](class-diagram.md)           | Lớp nghiệp vụ và quan hệ; lớp/runtime factory thực tế           |
| [Sequence](sequence-diagram.md)     | 5 luồng tương tác có nhánh lỗi, giao dịch và phản hồi           |
| [Component](component-diagram.md)   | Thành phần, dependency, interface, session và DB                |
| [Deployment](deployment-diagram.md) | Thiết bị, môi trường thực thi, artifact và HTTP; CI riêng       |
| [Database ERD](database-erd.md)     | 12 bảng và cardinality vật lý, ràng buộc                        |

Đối chiếu [User Stories](../user-stories.md) và [ma trận truy vết](../traceability-matrix.md). Để tái tạo SVG, cài Java và lấy PlantUML jar từ bản phát hành chính thức, chạy java -jar plantuml.jar -charset UTF-8 -tsvg docs/diagrams/uml/*.puml từ thư mục repo. Phiên bản render 1.2026.10.
