# HƯỚNG DẪN CÀI ĐẶT CHI TIẾT

## Bước 1: Chuẩn bị môi trường

### Kiểm tra Python
Mở Terminal/Command Prompt và chạy:
```bash
python --version
```
hoặc
```bash
python3 --version
```

Cần Python 3.7 trở lên. Nếu chưa có, tải tại: https://www.python.org/downloads/

### Kiểm tra pip
```bash
pip --version
```
hoặc
```bash
pip3 --version
```

## Bước 2: Cài đặt Dependencies

### Windows
```bash
cd đường/dẫn/tới/thư/mục/portfolio
pip install -r requirements.txt
```

### macOS/Linux
```bash
cd đường/dẫn/tới/thư/mục/portfolio
pip3 install -r requirements.txt
```

### Nếu gặp lỗi quyền truy cập (Permission Denied)
```bash
pip install --user -r requirements.txt
```

## Bước 3: Chạy Backend Server

### Windows
```bash
python app.py
```

### macOS/Linux
```bash
python3 app.py
```

### Nếu thành công
Bạn sẽ thấy:
```
Database initialized
Starting Flask server on http://localhost:5000
Admin password: admin123
 * Running on http://0.0.0.0:5000
```

**QUAN TRỌNG:** Giữ Terminal/Command Prompt này mở. Đừng đóng nó!

## Bước 4: Mở Frontend

### Cách 1: Mở trực tiếp file HTML
1. Tìm file `index.html` trong thư mục
2. Click phải → Open with → Chọn trình duyệt (Chrome, Firefox, Edge...)

### Cách 2: Sử dụng Live Server (khuyên dùng)
Nếu dùng Visual Studio Code:
1. Cài extension "Live Server"
2. Click phải vào file `index.html`
3. Chọn "Open with Live Server"

### Cách 3: Sử dụng Python HTTP Server
Mở Terminal/Command Prompt mới:
```bash
cd đường/dẫn/tới/thư/mục/portfolio
python -m http.server 8000
```

Sau đó mở trình duyệt và vào: http://localhost:8000

## Bước 5: Truy cập và sử dụng

### Truy cập trang web
- Nếu dùng cách 1 hoặc 2: Trang sẽ tự động mở
- Nếu dùng cách 3: Mở http://localhost:8000

### Đăng nhập Admin
1. Scroll xuống dưới cùng, góc phải
2. Click vào icon 👑 (màu tím)
3. Nhập password: `admin123`
4. Click "Login"

### Chỉnh sửa nội dung
1. Click nút "Edit Mode: OFF" để bật thành "Edit Mode: ON"
2. Click vào bất kỳ văn bản nào để chỉnh sửa
3. Sau khi chỉnh sửa xong, click "Save Changes"

### Thêm Resume Item
1. Đăng nhập admin
2. Click tab "Resume"
3. Click "Add New Item"
4. Điền thông tin:
   - Title: Tiêu đề (VD: "Senior Developer at ABC Company")
   - Date: Thời gian (VD: "2020 - 2023")
   - Description: Mô tả chi tiết
   - Image: Chọn ảnh (không bắt buộc)
5. Click "Save"

### Thay đổi ảnh đại diện
1. Đăng nhập admin
2. Bật Edit Mode
3. Click vào ảnh đại diện (phần bên trái)
4. Chọn ảnh mới từ máy tính

## Bước 6: Cấu hình Email (Tùy chọn)

Nếu muốn form Contact gửi email thật:

1. Mở file `app.py`
2. Tìm hàm `send_email()` (khoảng dòng 220)
3. Thay đổi:
```python
smtp_username = 'your-email@gmail.com'  # Email Gmail của bạn
smtp_password = 'your-app-password'      # App password
```

### Lấy App Password Gmail:
1. Vào https://myaccount.google.com/
2. Security → 2-Step Verification (Bật nếu chưa có)
3. Cuộn xuống → App passwords
4. Select app: Mail
5. Select device: Other (Custom name)
6. Nhập tên: "Portfolio Website"
7. Copy password 16 ký tự
8. Paste vào `smtp_password` trong `app.py`

## Bước 7: Triển khai lên Server (Tùy chọn)

### Sử dụng PythonAnywhere (Miễn phí)
1. Đăng ký tại: https://www.pythonanywhere.com
2. Upload files
3. Cấu hình web app
4. Trỏ domain về web app

### Sử dụng Heroku
1. Tạo file `Procfile`:
```
web: python app.py
```
2. Deploy theo hướng dẫn Heroku

## Khắc phục sự cố

### Lỗi: "Module not found: Flask"
```bash
pip install Flask Flask-CORS
```

### Lỗi: "Address already in use"
Port 5000 đang được sử dụng. Thay đổi port trong `app.py`:
```python
app.run(debug=True, host='0.0.0.0', port=5001)  # Đổi 5000 thành 5001
```

Và trong `script.js`:
```javascript
const API_URL = 'http://localhost:5001/api';  // Đổi 5000 thành 5001
```

### Lỗi: "CORS policy"
Đảm bảo Flask-CORS đã được cài đặt:
```bash
pip install Flask-CORS
```

### Database không tạo
1. Xóa file `portfolio.db` nếu có
2. Chạy lại `python app.py`
3. Database sẽ tự động tạo mới

### Không kết nối được Backend
1. Kiểm tra Terminal xem backend có đang chạy không
2. Mở http://localhost:5000/api/profile trong trình duyệt
3. Nếu thấy JSON data → Backend hoạt động tốt
4. Nếu không → Khởi động lại backend

### Frontend không load
1. Kiểm tra Console trong browser (F12)
2. Xem có lỗi JavaScript không
3. Đảm bảo tất cả file (HTML, CSS, JS) ở cùng thư mục

## Cấu trúc thư mục đúng

```
portfolio/
├── index.html          ← File HTML chính
├── style.css           ← File CSS
├── script.js           ← File JavaScript
├── app.py              ← Backend Python
├── requirements.txt    ← Dependencies
├── README.md           ← Tài liệu chính
├── SETUP.md           ← File này
├── .gitignore          ← Git ignore
└── portfolio.db        ← Database (tự động tạo)
```

## Checklist

- [ ] Python đã cài đặt (3.7+)
- [ ] pip đã cài đặt
- [ ] Đã chạy `pip install -r requirements.txt`
- [ ] Backend đang chạy tại http://localhost:5000
- [ ] Frontend đã mở trong trình duyệt
- [ ] Có thể đăng nhập admin với password `admin123`
- [ ] Có thể chỉnh sửa và lưu nội dung
- [ ] Form contact hoạt động

## Liên hệ hỗ trợ

Nếu gặp vấn đề, gửi email tới: xthavan@gmail.com

Kèm theo:
- Screenshot lỗi
- Thông tin hệ điều hành
- Version Python
- Nội dung lỗi trong Terminal/Console

---

Chúc bạn thành công! 🚀
