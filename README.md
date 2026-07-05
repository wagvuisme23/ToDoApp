# 📝 Ứng dụng Quản lý công việc (Todo List)
## Vũ Ngọc Quang - Fresher

Bài test vị trí Intern Developer - SRT Group. Dự án gồm 2 phần:

- **backend/**: REST API viết bằng Node.js + Express, lưu dữ liệu trong file JSON (không cần cài đặt database ngoài).
- **frontend/**: Giao diện người dùng viết bằng ReactJS (Vite), gọi API qua `fetch`.

## 1. Yêu cầu hệ thống

- Node.js >= 18
- npm >= 9

## 2. Cài đặt & chạy dự án

### Bước 1 — Chạy Backend (port 5000)

```bash
cd backend
npm install
npm run dev      # chạy với nodemon (tự reload khi sửa code)
# hoặc: npm start
```

Kiểm tra server đã chạy: mở `http://localhost:5000/api/health` sẽ trả về `{ "status": "ok" }`.

### Bước 2 — Chạy Frontend (port 5173)

Mở một terminal khác:

```bash
cd frontend
npm install
cp .env.example .env   # (Windows: copy .env.example .env)
npm run dev
```

Truy cập `http://localhost:5173` để sử dụng ứng dụng.

> Mặc định frontend gọi API tại `http://localhost:5000/api/todos`. Nếu backend chạy ở địa chỉ khác, chỉnh lại biến `VITE_API_URL` trong file `.env`.

### Chạy Unit Test (backend)

```bash
cd backend
npm test
```

## 4. Chức năng đã hoàn thành

| Chức năng | Trạng thái |
|---|---|
| Hiển thị danh sách công việc | ✅ |
| Thêm công việc mới | ✅ |
| Chỉnh sửa công việc (modal) | ✅ |
| Xóa công việc (có xác nhận) | ✅ |
| Đánh dấu hoàn thành / chưa hoàn thành | ✅ |
| Tìm kiếm theo tên/mô tả (debounce 300ms) | ✅ |
| Lọc theo trạng thái (tất cả/chưa xong/đã xong) | ✅ |
| Sắp xếp theo tên, ngày tạo, ngày cập nhật | ✅ |
| Phân trang | ✅ |
| Responsive giao diện | ✅ |
| Xử lý dữ liệu không hợp lệ (validate 2 lớp: FE + BE) | ✅ |
| Unit test cho hàm validate | ✅ |

## 5. API Endpoints

| Method | Endpoint | Mô tả |
|---|---|---|
| GET | `/api/todos?search=&status=&sortBy=&order=&page=&limit=` | Lấy danh sách (có filter/sort/paging) |
| GET | `/api/todos/:id` | Lấy 1 công việc |
| POST | `/api/todos` | Tạo công việc mới |
| PUT | `/api/todos/:id` | Cập nhật công việc |
| PATCH | `/api/todos/:id/toggle` | Đổi trạng thái hoàn thành |
| DELETE | `/api/todos/:id` | Xóa công việc |

## 6. Xử lý dữ liệu không hợp lệ

- **Frontend**: chặn submit khi tiêu đề rỗng/toàn khoảng trắng/quá dài, hiển thị lỗi ngay tại form.
- **Backend**: validate lại toàn bộ input (không tin tưởng dữ liệu từ client), trả về mã lỗi `400` kèm danh sách lỗi cụ thể; trả `404` khi thao tác với id không tồn tại; middleware bắt lỗi tập trung tránh sập server (`500`) khi có exception ngoài dự kiến; ghi file dữ liệu qua file tạm (`.tmp` + rename) để giảm rủi ro hỏng dữ liệu khi ghi đè.