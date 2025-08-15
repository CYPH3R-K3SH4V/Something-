# NeonBet Casino (Demo)

- Server: Node.js + Express + MongoDB (with in-memory fallback)
- Client: React + Vite + TailwindCSS

## Dev

1. Server
```
cd server
cp .env.example .env  # optional
npm run start
```

2. Client
```
cd client
npm run dev
```

Open http://localhost:5173

Admin endpoints require a user with role `admin` (manually set in DB in this demo).