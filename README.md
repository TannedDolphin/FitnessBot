# FitnessBot

FitnessBot là ứng dụng web full-stack giúp người dùng tạo kế hoạch tập luyện và dinh dưỡng cá nhân hóa bằng AI. Dự án gồm frontend React/Vite, backend Express, MongoDB để lưu người dùng/hồ sơ/kế hoạch, OTP email cho luồng xác thực, và Cohere để sinh phản hồi AI.

## Tính năng chính

- Đăng ký, đăng nhập 2 bước bằng OTP qua email.
- Quên mật khẩu và đổi mật khẩu.
- Tạo hồ sơ thể hình: tuổi, cân nặng, chiều cao, giới tính, mục tiêu, số buổi tập mỗi tuần và hạn chế cá nhân.
- Sinh kế hoạch tập luyện và dinh dưỡng bằng AI.
- Lưu kế hoạch mới nhất của người dùng vào MongoDB.
- Dashboard, trang workout, nutrition, profile và cập nhật tiến độ.
- Chat với AI fitness coach dựa trên hồ sơ, lịch tập và kế hoạch dinh dưỡng hiện có.
- Hỗ trợ chạy bằng Docker Compose.

## Công nghệ sử dụng

### Frontend

- React 19
- Vite 6
- TypeScript
- React Router
- Tailwind CSS
- Radix UI / shadcn-style components
- MUI icons, lucide-react, framer-motion, recharts

### Backend

- Node.js
- Express
- MongoDB + Mongoose
- Zod validation
- bcryptjs
- Nodemailer
- Cohere AI SDK

## Cấu trúc thư mục

```text
FitnessBot/
|-- backend/                 # API Express, MongoDB models, AI services
|   |-- src/
|   |   |-- config/          # Kết nối database
|   |   |-- controllers/     # Request handlers
|   |   |-- models/          # Mongoose models
|   |   |-- routes/          # API routes
|   |   |-- schemas/         # Zod schemas
|   |   |-- services/        # Business logic, Cohere, email, OTP
|   |   |-- app.js
|   |   `-- server.js
|   `-- Dockerfile
|-- frontend/                # Ứng dụng React/Vite
|   |-- src/
|   |   |-- app/
|   |   |   |-- components/
|   |   |   |-- context/
|   |   |   |-- lib/
|   |   |   |-- pages/
|   |   |   `-- routes.tsx
|   |   |-- imports/         # Hình ảnh/logo
|   |   `-- styles/
|   `-- Dockerfile
|-- docker-compose.yml
`-- DOCKER.md
```

## Yêu cầu

- Node.js 22 trở lên được khuyến nghị.
- pnpm hoặc npm.
- MongoDB local hoặc MongoDB Atlas.
- Cohere API key để dùng tính năng AI.
- Tài khoản SMTP/Gmail App Password nếu muốn gửi OTP thật qua email.

## Cài đặt local

Clone repository và cài dependency cho từng phần:

```bash
cd backend
pnpm install

cd ../frontend
pnpm install
```

Nếu không dùng pnpm, có thể dùng npm:

```bash
cd backend
npm install

cd ../frontend
npm install
```

## Biến môi trường

Tạo file `backend/.env`:

```env
PORT=5000
MONGO_URI=mongodb://localhost:27017/fitnessdb
JWT_SECRET=your_jwt_secret
CLIENT_ORIGIN=http://localhost:5173,http://localhost:3000

COHERE_API_KEY=your_cohere_api_key
COHERE_MODEL=command-a-plus-05-2026

# Tùy chọn SMTP
SMTP_HOST=smtp.example.com
SMTP_PORT=587
SMTP_SECURE=false
SMTP_USER=your_smtp_user
SMTP_PASS=your_smtp_password
EMAIL_FROM=FitAI <no-reply@example.com>

# Hoặc dùng Gmail
GMAIL_USER=your_email@gmail.com
GMAIL_APP_PASS=your_gmail_app_password
```

Tạo file `frontend/.env` nếu backend không chạy ở URL mặc định:

```env
VITE_API_BASE_URL=http://localhost:5000
```

Lưu ý: nếu không cấu hình SMTP hoặc Gmail, backend sẽ in OTP ra console trong môi trường dev thay vì gửi email thật.

## Chạy dự án

Chạy backend:

```bash
cd backend
pnpm run dev
```

Backend mặc định chạy tại:

```text
http://localhost:5000
```

Chạy frontend:

```bash
cd frontend
pnpm run dev
```

Frontend Vite thường chạy tại:

```text
http://localhost:5173
```

Kiểm tra backend:

```bash
curl http://localhost:5000/api/health
```

Kết quả mong đợi:

```json
{ "ok": true }
```

## Chạy bằng Docker

Từ thư mục gốc dự án:

```bash
docker compose build
docker compose up -d
```

Các service mặc định:

- Frontend: `http://localhost:3000`
- Backend: `http://localhost:5000`
- MongoDB: `localhost:27017`

Dừng containers:

```bash
docker compose down
```

## API chính

### Health check

```http
GET /api/health
```

### User và OTP

```http
POST /api/users/send-otp
POST /api/users/verify-otp
POST /api/users/register
POST /api/users/login
POST /api/users/login/verify
POST /api/users/forgot-password
POST /api/users/change-password
GET  /api/users/:userId/latest
```

### Plan

```http
POST /api/plans/generate
```

Endpoint này nhận fitness profile, gọi Cohere để sinh workout plan và nutrition plan, sau đó lưu kế hoạch nếu có thông tin user.

### Chat

```http
POST /api/chat
```

Endpoint này gửi message, lịch sử chat và dữ liệu fitness hiện có đến AI fitness coach.

## Scripts hữu ích

Backend:

```bash
pnpm run dev
pnpm run start
pnpm run migrate:username
```

Frontend:

```bash
pnpm run dev
pnpm run build
```

## Build production

Build frontend:

```bash
cd frontend
pnpm run build
```

Start backend production:

```bash
cd backend
pnpm run start
```

## Ghi chú phát triển

- Backend vẫn có thể khởi động khi thiếu `MONGO_URI`, nhưng các chức năng cần lưu dữ liệu như user, OTP và plan sẽ cần MongoDB.
- Các route frontend được khai báo trong `frontend/src/app/routes.tsx`.
- Frontend gọi API qua `frontend/src/app/lib/api.ts`, mặc định đến `http://localhost:5000`.
- Khi deploy frontend riêng, cần cấu hình `VITE_API_BASE_URL` trỏ đến backend public URL.
