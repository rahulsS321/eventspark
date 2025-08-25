Simple Auth + Admin Patch (NestJS)
==================================

Adds:
- POST /api/auth/login   -> { username, password } (admin/admin, user/user)
- Admin-only endpoints (Bearer JWT required):
  - POST /api/admin/venues
  - POST /api/admin/events
  - POST /api/admin/events/:id/tickets

Setup:
1) Install dependency:
   cd server && npm i jsonwebtoken

2) Ensure API listens and has global prefix 'api' (your main.ts already does).

3) (Optional) Set a secret (recommended):
   set JWT_SECRET=your-strong-secret
   # or put in .env and load via your process manager

Example:
curl -X POST http://localhost:3000/api/auth/login -H "Content-Type: application/json" -d "{"username":"admin","password":"admin"}"

Use the returned token:
curl -X POST http://localhost:3000/api/admin/venues -H "Authorization: Bearer <TOKEN>" -H "Content-Type: application/json" -d "{"name":"Indie Hall","capacity":500}"
