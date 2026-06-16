# Docker quickstart

Build and run the stack with Docker Compose:

```bash
docker compose build
docker compose up -d
```

Backend: http://localhost:5000
Frontend: http://localhost:3000

Override environment variables by creating a `.env` file and setting `MONGO_URI` or other secrets. Example for backend in `backend/.env`:

```
PORT=5000
MONGO_URI=mongodb://mongo:27017/fitnessdb
JWT_SECRET=your_jwt_secret
```

To stop and remove containers:

```bash
docker compose down
```
