# GoodLib · Deployment Diagram

Triển khai cục bộ trên một thiết bị. Trình duyệt và Node.js là môi trường thực thi; Express/EJS, better-sqlite3, quick-start, migrations và file dữ liệu là artifact. HTTP mặc định loopback 127.0.0.1:3000. SQLite chạy nhúng, sử dụng file và WAL cục bộ; không cần máy chủ CSDL riêng.

![Deployment Diagram](uml/deployment.svg)

[Nguồn](uml/deployment.puml) · [Hướng dẫn chạy](../../README.md#cài-và-chạy)

## Quy trình CI

Sơ đồ hoạt động riêng minh họa CI kiểm tra hai runner, không biểu diễn như môi trường triển khai người dùng.

![CI workflow](uml/ci-workflow.svg)

[Nguồn](uml/ci-workflow.puml) · [Workflow](../../.github/workflows/ci.yml).
