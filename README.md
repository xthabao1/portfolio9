# Dark Portfolio Website

Portfolio chuyên nghiệp với phong cách hắc ám, ma cà rồng sử dụng HTML, CSS, JavaScript và Python Flask backend.

## Tính năng

### Giao diện người dùng
- ✨ Bảng thông báo "Welcome" xuất hiện 2 giây khi truy cập
- 🎨 Thiết kế phong cách hắc ám với màu đen, tím và hiệu ứng ma cà rồng
- 📱 Responsive design hoạt động trên mọi thiết bị
- 🎭 Animations và micro-interactions độc đáo

### Phần bên trái (a) - Profile Section
- Ảnh đại diện (có thể thay đổi bởi admin)
- Tên
- Giới thiệu ngắn
- 4 ô thông tin: Email, Phone, Birthday, Address

### Phần bên phải (A) - Main Content
**Tab About:**
- Văn bản tự giới thiệu chi tiết
- Admin có thể chỉnh sửa

**Tab Resume:**
- Danh sách kinh nghiệm/học vấn
- Sắp xếp theo thời gian (mới → cũ)
- Có thể đính kèm ảnh
- Xem chi tiết khi click vào
- Admin có thể thêm/sửa/xóa

**Tab Contact:**
- Form liên hệ với 3 trường: Full Name, Email, Message
- Gửi email tới xthavan@gmail.com
- Admin có thể chỉnh sửa văn bản giới thiệu

### Chức năng Admin
- 🔐 Đăng nhập bảo mật
- ✏️ Chế độ chỉnh sửa (Edit Mode)
- 💾 Lưu tất cả thay đổi vào database
- 🎯 Có thể thay đổi mọi văn bản trên trang
- 🖼️ Upload và thay đổi ảnh

### Database
- SQLite database lưu trữ tất cả dữ liệu
- Dữ liệu được đồng bộ giữa các thiết bị
- Lưu trữ: profile, resume items, contact messages

## Cấu trúc File

```
portfolio/
├── index.html          # File HTML chính
├── style.css           # CSS với thiết kế hắc ám
├── script.js           # JavaScript frontend
├── app.py              # Python Flask backend
├── requirements.txt    # Python dependencies
├── portfolio.db        # SQLite database (tự động tạo)
└── README.md          # File này
```

## Cài đặt

### Bước 1: Cài đặt Python Dependencies
```bash
pip install -r requirements.txt
```

Hoặc cài đặt thủ công:
```bash
pip install Flask Flask-CORS
```

### Bước 2: Chạy Backend Server
```bash
python app.py
```

Server sẽ chạy tại: `http://localhost:5000`

Mật khẩu admin mặc định: `admin123`

### Bước 3: Mở Frontend
Mở file `index.html` trong trình duyệt hoặc sử dụng Live Server.

**Lưu ý:** Frontend cần kết nối với backend đang chạy tại port 5000.

## Cấu hình Email

Để gửi email từ form Contact, cần cấu hình SMTP trong file `app.py`:

```python
# Tìm hàm send_email() và cập nhật:
smtp_server = 'smtp.gmail.com'
smtp_port = 587
smtp_username = 'your-email@gmail.com'      # Email của bạn
smtp_password = 'your-app-password'          # App password của Gmail
```

### Hướng dẫn lấy App Password cho Gmail:
1. Vào Google Account Settings
2. Security → 2-Step Verification (bật nếu chưa có)
3. App passwords → Tạo password mới
4. Chọn "Mail" và "Other"
5. Copy password và paste vào `smtp_password`

## Sử dụng

### Truy cập Admin Panel
1. Click vào icon 👑 ở góc dưới bên phải
2. Nhập password: `admin123`
3. Click "Edit Mode: OFF" để bật chế độ chỉnh sửa
4. Chỉnh sửa bất kỳ văn bản nào bằng cách click vào
5. Click "Save Changes" để lưu

### Thay đổi ảnh đại diện
1. Đăng nhập admin
2. Bật Edit Mode
3. Click vào ảnh đại diện
4. Chọn ảnh mới

### Quản lý Resume Items
1. Đăng nhập admin
2. Vào tab Resume
3. Click "Add New Item" để thêm mới
4. Hover vào item để xem nút Edit/Delete

### Thay đổi mật khẩu Admin
Mở file `app.py` và thay đổi:
```python
ADMIN_PASSWORD = 'your-new-password'
```

## Công nghệ sử dụng

### Frontend
- HTML5
- CSS3 (Custom animations, gradients, shadows)
- JavaScript (ES6+)
- Font Awesome Icons
- Google Fonts (Roboto)

### Backend
- Python 3.x
- Flask (Web framework)
- Flask-CORS (Cross-origin requests)
- SQLite3 (Database)
- SMTP (Email sending)

## Tính năng nổi bật

### Thiết kế
- ✨ Welcome modal với animation độc đáo
- 🕷️ Hiệu ứng mạng nhện và blood drip
- 🎨 Màu gradient tím và đen
- 💫 Smooth transitions và hover effects
- 🌙 Box shadows với glow effect

### UX/UI
- 📱 Responsive trên mọi thiết bị
- ⚡ Loading animations
- 🎯 Intuitive navigation
- 💅 Professional and polished

### Bảo mật
- 🔐 Password-protected admin area
- 🛡️ CORS protection
- 🗄️ SQLite database với proper queries

## API Endpoints

```
POST   /api/login              - Đăng nhập admin
GET    /api/profile            - Lấy thông tin profile
POST   /api/profile            - Cập nhật profile
POST   /api/profile/image      - Cập nhật ảnh đại diện
GET    /api/resume             - Lấy danh sách resume items
POST   /api/resume             - Tạo resume item mới
GET    /api/resume/:id         - Lấy chi tiết resume item
PUT    /api/resume/:id         - Cập nhật resume item
DELETE /api/resume/:id         - Xóa resume item
POST   /api/contact            - Gửi tin nhắn liên hệ
GET    /api/messages           - Lấy danh sách tin nhắn
```

## Troubleshooting

### Lỗi CORS
Nếu gặp lỗi CORS, đảm bảo Flask server đang chạy và Flask-CORS đã được cài đặt.

### Database không tạo
Database sẽ tự động tạo khi chạy `python app.py` lần đầu.

### Email không gửi được
- Kiểm tra cấu hình SMTP
- Đảm bảo đã bật App Password cho Gmail
- Kiểm tra firewall/antivirus

### Frontend không kết nối backend
- Đảm bảo backend đang chạy tại port 5000
- Kiểm tra console log để xem lỗi chi tiết

## Tùy chỉnh

### Thay đổi màu sắc
Mở `style.css` và chỉnh sửa CSS variables:
```css
:root {
    --bg-dark: #0a0a0a;
    --primary-purple: #8b2fc9;
    --accent-purple: #b24cf5;
    --blood-red: #8b0000;
}
```

### Thay đổi font
Mở `index.html` và thay đổi Google Fonts link, sau đó cập nhật `font-family` trong CSS.

## License

MIT License - Tự do sử dụng và chỉnh sửa cho mục đích cá nhân và thương mại.

## Liên hệ

Email: xthavan@gmail.com

---

Developed with 💜 by Claude
