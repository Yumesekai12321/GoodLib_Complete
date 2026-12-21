# GoodLib · Class Diagrams

## Mô hình lớp nghiệp vụ (khái niệm)

Các lớp mô hình hóa dữ liệu, trách nhiệm và multiplicity nghiệp vụ; tên thuộc tính camelCase và thao tác khái niệm giúp diễn đạt ngữ nghĩa. Dữ liệu bền vững ánh xạ sang trường snake_case trong [ERD](database-erd.md). Repository và service ESM triển khai các trách nhiệm.

![Domain Class Diagram](uml/class-domain.svg)

[Nguồn](uml/class-domain.puml). Mỗi lượt mới có sự kiện BORROW, lớp Reservation liên kết tối đa một Loan theo luồng nghiệp vụ. Quan hệ lịch sử nullable hoặc chưa ràng buộc duy nhất ở SQLite xem ERD.

## Lớp và đối tượng runtime

![Runtime Class Diagram](uml/class-runtime.svg)

[Nguồn](uml/class-runtime.puml). SqliteSessionStore kế thừa express-session.Store và DomainError kế thừa Error; các factory ESM được ghi stereotype và các method đúng theo đối tượng trả về. [Session store](../../src/services/sqliteSessionStore.js) · [DomainError](../../src/utils/errors.js) · [Event Bus](../../src/events/domainEventBus.js).
