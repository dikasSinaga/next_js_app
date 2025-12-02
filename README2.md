AUTHORIZATION & AUTHENTICATION'

| Konsep             | Tujuan                                   | Contoh                                        |
| ------------------ | ---------------------------------------- | --------------------------------------------- |
| **Authentication** | Memastikan siapa user                    | Login dengan email + password, OAuth, JWT     |
| **Authorization**  | Menentukan apa yang boleh dilakukan user | Role: ADMIN bisa delete user, USER tidak bisa |


Next.js server component
↓
Route Handler (app/api/)
↓
Database
↓
Cookie HttpOnly / JWT / Session
↓
Middleware untuk proteksi

========================
1. ⚡ Authentication Flow (Login)

User submit email + password ke /api/auth/login
Server validasi user
Generate token / session
Simpan HttpOnly cookie
Redirect ke dashboard

HttpOnly cookie = paling aman karena tidak bisa dibaca JavaScript → mengurangi XSS.





=