1️⃣ Routing & Layouting
app/layout.tsx
app/page.tsx
Folder-based routing
Dynamic routing: [id]
Catch-all routing: [...slug]
Nested layout
======
app/
 ├─ layout.tsx              → Global layout
 ├─ page.tsx                → Homepage
 ├─ dashboard/
 │    ├─ layout.tsx         → Dashboard layout
 │    ├─ page.tsx           → Dashboard home
 │    ├─ settings/
 │    │     ├─ layout.tsx   → Settings layout // dashboard aside
 │    │     └─ page.tsx     → Settings page
    docs/[[...slugg]]
      page.tsx // dynamic slug
    posts
      page.tsx // fetch api
    product/[id]
      page.tsx // lempar dan get params
    users
      page.tsx // fetch api

======
2️⃣ Server Component & Client Component
Perbedaan use client
Kapan pakai server component (default)
Kapan butuh client component (useState, useEffect)
==
NextJS -> App Router menggunakan React Server Components (RSC)
semua file .tsx dalam app/ -> otomatis Server Component
kecuali ada penulisan "use client";

SERVER COMPONENT
di jalan kan di server, bukan di browser
tidak ada interaksi langsung dengan onClick, useState, useEffect, event handler
Bisa ambil data langsung dari database / API
lebih cepat karena tidak di bundle ke browser
SEO sangat bagus
=
export default async function HomePage() {
  const res = await fetch("https://api.example.com/data");
  const data = await res.json();

  return (
    <div>
      <h1>Server Component</h1>
      <p>Data: {data.title}</p>
    </div>
  );
}
=

CLIENT COMPONENT
di jalankan di browser
harus punya "use client" di baris pertama
digunakan untuk : 
useState, useEffect, onClick, input, form, dan komponen interaktif
animation, drag & drop, local state UI

=
"use client";
import { useState } from "react";

export default function Counter() {
  const [count, setCount] = useState(0);
  return (
    <button onClick={() => setCount(count + 1)}>
      Count: {count}
    </button>
  );
}
=
GABUNGKAN SERVER + CLIENT COMPONENT
Server Component (ambil data) -> Client Component (interaktif)
=
import Counter from "./Counter";

export default async function Page() {
  const res = await fetch("https://api.example.com/product");
  const product = await res.json();

  return (
    <div>
      <h1>{product.name}</h1>
      <Counter />
    </div>
  );
}

=
"use client";
export default function Counter() {
  const [qty, setQty] = useState(1);

  return (
    <div>
      <button onClick={() => setQty(qty - 1)}>-</button>
      <span>{qty}</span>
      <button onClick={() => setQty(qty + 1)}>+</button>
    </div>
  );
}
=
menggunakan Server Component ketika:
Fetch Data
Render Halaman Statis
Render layout
Query Database (Prisma, Mongo, Supabase)
Query Heavy API di server
=
export default async function ProductPage() {
  const products = await db.product.findMany();
  return (
    <ProductList products={products} />
  );
}
=
Next.js Modern
Server-first, Client if necessary
  Semua page/layout = Server Component
  UI Interaktif = Client Component

  app/
 ├─ dashboard/
 │    ├─ page.tsx        → server
 │    ├─ ChartClient.tsx → client
 │    ├─ Card.tsx        → server

========================================
🔥 ROADMAP MANTAP — NextJS Fullstack
✅ 1. Authentication & Authorization (Wajib)

Gunakan salah satu:

Level	Tech
Paling mudah	NextAuth v5
Lebih fleksibel	JWT (bcrypt + middleware)
Production ready	Clerk / Auth0 / Supabase Auth

Yang harus dikuasai:

login, register, logout

hash password

refresh token (kalau JWT)

protect API routes

protect pages/layout (user harus login untuk akses)

role-based access (admin, user)

⚡ Target kamu: bikin halaman login → redirect ke dashboard setelah sukses.

⚛ 2. State Management (Client)

Pilih salah satu:

Zustand (paling ringan & enak untuk NextJS)

Redux Toolkit (kalau aplikasi besar)

Jotai / Recoil juga OK

Kegunaan:
✔ Simpan user login
✔ Menyimpan temporary UI data tanpa re-fetch

🌐 3. Data Fetching Modern

NextJS 14 pakai:

Server Components

Server Actions

Route Handlers

React Query (optional tapi sangat powerfull)

Tujuan:
✔ Optimasi fetching
✔ Optimasi caching
✔ Tanpa useEffect untuk data utama

🧱 4. Folder Structure & Clean Code

Struktur real fullstack:

app/
 ├ (auth)/login
 ├ (protected)/dashboard
 ├ api/
 │   ├ users/
 │   ├ posts/
 ├ components/
 ├ lib/
 │   prisma.ts
 │   auth.ts
 ├ hooks/
 ├ types/


Kalau project makin besar → modular (feature-based folder).

🧾 5. Validasi & Security

Untuk input validation API:

Zod (sangat cocok kawan dekat NextJS)

Prisma + Zod + Superstruct = kokoh

Poin yang harus dipahami:

Sanitasi input

Hindari SQL Injection (Prisma sudah aman)

Rate Limiting untuk endpoint sensitif

📦 6. File Uploads

Feature wajib Fullstack:

Upload avatar/profile picture

Upload image/video (cloud)

Tech & Target:

Target	Tool
Local filesystem	Multer
Production siap	Upload ke Cloudinary / S3
Drag & drop + preview	Uploadthing
🔔 7. Realtime Update

Pilihan:

Pusher

WebSocket (sendiri)

Supabase Realtime

🧠 Latihan:

Notification realtime

Chat realtime

Dashboard realtime (counter/statistik)

🚀 8. Deployment

Platform terbaik untuk NextJS app:

Layer	Platform
NextJS	Vercel
Database	Supabase / Neon / Railway
Storage	Cloudinary / S3
💡 Urutan Latihan Project Tingkatkan Skill

Tingkatan kamu sekarang sudah bisa CRUD → lanjut project praktis berikut:

Level	Project	Skill yang diasah
🎯 1	Auth system + protected dashboard	JWT / NextAuth / Middleware
⚡ 2	Todo App dengan database per user	Prisma relations + Zustand
🚨 3	Admin Panel CRUD user & role	RBAC, pagination,