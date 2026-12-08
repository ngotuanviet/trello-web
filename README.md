# 📋 Trello Web Application (React.js + Vite)

<p align="center">
  <img src="https://img.shields.io/badge/React-18.2.0-61DAFB?style=for-the-badge&logo=react&logoColor=black" alt="React" />
  <img src="https://img.shields.io/badge/Vite-4.3.2-646CFF?style=for-the-badge&logo=vite&logoColor=white" alt="Vite" />
  <img src="https://img.shields.io/badge/MUI-Material--UI-007FFF?style=for-the-badge&logo=mui&logoColor=white" alt="Material UI" />
  <img src="https://img.shields.io/badge/Redux--Toolkit-2.0.1-764ABC?style=for-the-badge&logo=redux&logoColor=white" alt="Redux Toolkit" />
  <img src="https://img.shields.io/badge/Socket.io-4.8.3-010101?style=for-the-badge&logo=socketdotio&logoColor=white" alt="Socket.io" />
  <img src="https://img.shields.io/badge/Node-%3E%3D18.x-339933?style=for-the-badge&logo=node.js&logoColor=white" alt="Node" />
</p>

Ứng dụng quản lý dự án theo mô hình Kanban, được xây dựng với **React 18**, **Vite** và **Material UI**. Giao diện hỗ trợ sắp xếp công việc bằng kéo thả, chia sẻ board, đăng nhập Google và sử dụng AI Gemini để khởi tạo board hoặc hỗ trợ viết nội dung thẻ. API backend được duy trì riêng trong thư mục `../trello-api`.

---

## 🚀 Tính năng nổi bật

### 1. 🗂️ Quản lý Bảng (Board), Cột (Column) & Thẻ (Card)
- **Kéo thả (@dnd-kit)**: sắp xếp Column và Card, hoặc di chuyển Card giữa các Column; thứ tự được lưu qua API.
- Tạo board thủ công hoặc để AI khởi tạo board cùng Column và Card; chọn board công khai hoặc riêng tư.
- Tạo, đổi tên và xóa Column; thêm Card vào Column.
- Tìm, lọc Card theo từ khóa hoặc thành viên; lưu board yêu thích và xem các board vừa truy cập.

### 2. 📝 Chi tiết Thẻ (Active Card Modal)
- Chỉnh sửa tiêu đề và mô tả Card bằng Markdown (`@uiw/react-md-editor`).
- Tải ảnh bìa lên Card, thêm thành viên hoặc tự tham gia Card.
- Viết bình luận và xem hoạt động của Card.
- Xem trước kết quả AI tạo, rồi chọn thay thế hoặc bổ sung vào mô tả Card.

### 3. ⚡ Real-time Collaboration (Socket.io)
- Nhận thông báo lời mời vào Board qua **Socket.io**; chấp nhận hoặc từ chối lời mời trong ứng dụng.

### 4. 🔐 Xác thực & Phân quyền (Authentication & Authorization)
- Đăng ký, xác thực email, đăng nhập bằng tài khoản hoặc Google.
- Quản lý phiên đăng nhập bằng cookie HttpOnly; tự làm mới access token qua Axios interceptor.
- Điều hướng bảo vệ trang: `ProtectedRoute` và `PublicRoute`.

### 5. 👥 Quản lý người dùng & Cài đặt (User & Settings)
- Cập nhật ảnh đại diện và tên hiển thị.
- Đổi mật khẩu và cài đặt bảo mật tài khoản.
- Mời người dùng đã đăng ký vào Board qua email.

### 6. 🎨 Giao diện & Trải nghiệm (UI/UX)
- Giao diện **Material UI**, chế độ Sáng / Tối / Tự động theo hệ thống.
- Thông báo Toast với **React-Toastify** và hộp thoại xác nhận với **material-ui-confirm**.

> **Lưu ý:** Một số mục trong thanh công cụ thẻ (Labels, Checklist, Dates và Power-Ups) hiện chỉ hiển thị trong giao diện, chưa phải tính năng đã triển khai.

---

## 🛠️ Công nghệ sử dụng

| Công nghệ / Thư viện | Phiên bản | Mục đích sử dụng |
| :--- | :--- | :--- |
| **React** | `^18.2.0` | Thư viện xây dựng giao diện người dùng |
| **Vite** | `^4.3.2` | Build tool và Development Server tốc độ cao |
| **Material UI (MUI)** | `^7.3.1` | Thư viện UI Components & Theme Styling |
| **@dnd-kit** | `^6.0.8` | Bộ công cụ Drag & Drop hiệu năng cao cho React |
| **Redux Toolkit & Persist** | `^2.0.1` | Quản lý state tập trung (User, ActiveBoard, Notifications,...) |
| **React Router DOM** | `^6.21.3` | Quản lý định tuyến và phân quyền Route |
| **Axios** | `^1.18.1` | HTTP Client xử lý gọi API & Interceptors |
| **Socket.io-client** | `^4.8.3` | Kết nối WebSocket nhận & gửi sự kiện Real-time |
| **Google OAuth** | `^0.13.5` | Đăng nhập bằng Google |
| **React Hook Form** | `^7.49.3` | Xử lý Form và validation hiệu quả |
| **@uiw/react-md-editor** | `^4.0.3` | Trình soạn thảo Markdown cho mô tả Card |
| **React Toastify** | `^11.1.0` | Hiển thị thông báo trạng thái ứng dụng |
| **Jest, Testing Library, Playwright** | — | Kiểm thử unit, component và end-to-end |

---

## 📁 Cấu trúc thư mục (Project Structure)

```text
trello-web/
├── public/                 # Static assets (favicons, logos, ...)
├── src/
│   ├── apis/               # Cấu hình Axios instance, interceptors và các hàm gọi API
│   │   ├── config.js       # Axios instance, Interceptor logic, Refresh token handler
│   │   ├── index.js        # API endpoints (Boards, Columns, Cards, Users, ...)
│   │   └── mock-data.js    # Dữ liệu mẫu phục vụ phát triển / testing
│   ├── assets/             # Hình ảnh, icons, SVGs
│   ├── components/         # Các React Components dùng chung
│   │   ├── AppBar/         # Thanh điều hướng trên cùng (Search, Notifications, Profile,...)
│   │   ├── Form/           # FieldErrorAlert, Form inputs
│   │   ├── Loading/        # Loading Spinner / Page Loading
│   │   ├── Modal/          # ActiveCard Modal (Chi tiết thẻ, bình luận, markdown,...)
│   │   └── ModeSelect/     # Component chọn chế độ Light/Dark Theme
│   ├── customHooks/        # Custom React Hooks
│   ├── pages/              # Các trang chính của ứng dụng
│   │   ├── 404/            # Trang 404 Not Found
│   │   ├── Auth/           # Trang Login, Register, Account Verification
│   │   ├── Boards/         # Danh sách Boards & Chi tiết Board (/boards/:boardId)
│   │   │   ├── BoardBar/   # Thanh thông tin & hành động của Board
│   │   │   └── BoardContent/ # Khu vực kéo thả Column và Card (dnd-kit)
│   │   ├── Settings/       # Trang cài đặt tài khoản & bảo mật
│   │   └── Users/          # Quản lý người dùng
│   ├── redux/              # Redux Toolkit Slices & Store configuration
│   │   ├── activeBoard/    # State & Reducers của Board hiện tại
│   │   ├── activeCard/     # State & Reducers của Card đang mở Modal
│   │   ├── notifications/  # Quản lý thông báo người dùng
│   │   ├── user/           # Quản lý thông tin & phiên đăng nhập của User
│   │   └── store.js        # Cấu hình Redux Store kết hợp Redux Persist
│   ├── utils/              # Utilities, formatters, validators, constants
│   ├── App.jsx             # Định tuyến và bảo vệ các trang
│   ├── main.jsx            # Entry point; Redux, Router và Google OAuth
│   ├── socketClient.js     # Kết nối Socket.io Client
│   └── theme.js            # Cấu hình Material UI theme
├── e2e/                    # Kiểm thử end-to-end với Playwright
├── .env                    # Biến môi trường (tự tạo, không commit)
├── Dockerfile              # Đóng gói bản build frontend bằng Nginx
├── nginx.conf              # Cấu hình Nginx
├── package.json            # Dependencies và scripts
├── playwright.config.js    # Cấu hình Playwright
└── vite.config.js          # Cấu hình Vite và alias ~ → src/
```

---

## ⚙️ Yêu cầu môi trường

- **Node.js**: `>= 18.x`
- **npm** hoặc **yarn**
- Backend API đang chạy; xem hướng dẫn tại `../trello-api/README.md`.

---

## 🔧 Hướng dẫn cài đặt & Chạy ứng dụng

### 1. Clone dự án và truy cập thư mục

```bash
git clone <repository-url>
cd trello-web
```

### 2. Cài đặt các thư viện (Dependencies)

Sử dụng `npm`:
```bash
npm install
```
Hoặc sử dụng `yarn`:
```bash
yarn install
```

### 3. Cấu hình biến môi trường (`.env`)

Tạo file `.env` tại thư mục gốc của dự án và cấu hình địa chỉ API Backend:

```env
# API backend khi chạy development (mặc định: http://localhost:3000)
VITE_API_DEV=http://localhost:3000

# OAuth client ID của Google (cùng ID với cấu hình backend)
VITE_GOOGLE_CLIENT_ID=your-google-oauth-client-id

# URL API được nhúng vào bản production khi build (đổi thành API của bạn)
VITE_URL_PRODUC=https://your-api-domain.example
```

> `VITE_API_DEV` mặc định là `http://localhost:3000`. `VITE_URL_PRODUC` giữ nguyên tên biến được dùng trong mã nguồn; nếu bỏ trống, ứng dụng dùng URL API production mặc định trong `src/utils/constants.js`. Hãy thay bằng URL API của bạn trước khi chạy lệnh build. Đăng nhập Google yêu cầu `VITE_GOOGLE_CLIENT_ID` khớp với `GOOGLE_CLIENT_ID` ở backend.

### 4. Khởi chạy Development Server

```bash
npm run dev
```
Ứng dụng sẽ chạy tại địa chỉ: `http://localhost:5173` (hoặc địa chỉ hiển thị trên terminal).

---

## 📜 Các lệnh Scripts có sẵn

| Lệnh | Mô tả |
| :--- | :--- |
| `npm run dev` | Khởi chạy môi trường phát triển (Development Mode) với Hot Module Replacement |
| `npm run build` | Đóng gói ứng dụng cho môi trường Production vào thư mục `dist/` |
| `npm run preview` | Chạy thử bản build Production ở môi trường local |
| `npm run lint` | Kiểm tra mã nguồn bằng ESLint |
| `npm test -- --runInBand` | Chạy unit và component tests với Jest |
| `yarn test:e2e` | Chạy kiểm thử end-to-end với Playwright và Chromium |

Lần đầu chạy end-to-end tests, cài Chromium bằng `npx playwright install chromium`. Playwright tự khởi chạy Vite bằng lệnh `yarn dev`.

---

## 🌟 Điểm nổi bật về Kiến trúc & Kỹ thuật

- **Store Injection**: Kỹ thuật đưa Redux Store vào file cấu hình Axios (`config.js`) để dispatch các actions (như logout, refresh token) ngoài phạm vi React Components mà không gây circular dependency.
- **Kéo thả**: dnd-kit xử lý thao tác sắp xếp; Redux cập nhật state giao diện và API lưu các thay đổi.
- **Duy trì phiên đăng nhập**: Axios gửi cookie và tự thử lại request sau khi backend cấp access token mới.
- **AI Gemini**: Tạo board từ mô tả dự án, cải thiện mô tả thẻ, gợi ý checklist và tóm tắt bình luận.

---

## 👨‍💻 Tác giả

- **Tác giả**: [Ngô Tuấn Việt](https://github.com/ngotuanviet)
- **Dự án**: Trello Clone MERN Stack (Frontend Client)
