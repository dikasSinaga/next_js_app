app
  (auth)
    login
      page.tsx          = A0
    register
      page.tsx          = A1
  api
    auth
      login / route.ts   = A
      logout / route.ts  = B
    users
      [id] / route.ts.   = C
      route.ts           = D

  components
    Auth
      LoginForm.tsx     = E
      RegisterForm.tsx. = F
    ui
      input.tsx         = G
    Users / UserForm.tsx = H

  dashboard /
      logoutButton.tsx   = I
      page.tsx           = J
      DashboardClient.tsx = J1

  users
    page.tsx            = K
    [id] 
      edit / page.tsx   = L
          / editUserClient.tsx = M
    create / page.tsx   = N

  layout.tsx            = O
  page.tsx              = P

  lib
    auth-edge.ts        = Q
    auth.ts             = R
    get_current_user.ts = S
    prisma.ts           = T

  middleware.ts         = U

  prisma
    migrations
    schema.prisma       = V


=============================

A0

import LoginForm from "../../components/Auth/LoginForm";

export default function LoginPage() {
  return (
    <div
      className="min-h-screen flex items-center justify-center
      bg-gradient-to-b from-gray-900 via-gray-950 to-black
      px-4 py-6"
    >
      {/* Glow Background */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/3 left-1/2 -translate-x-1/2 
        w-96 h-96 bg-purple-500/10 blur-3xl rounded-full"></div>

        <div className="absolute bottom-10 right-10 
        w-72 h-72 bg-indigo-500/10 blur-3xl rounded-full"></div>
      </div>

      <div className="w-full max-w-md relative z-10">
        <LoginForm />
      </div>
    </div>
  );
}

====
A1
import RegisterForm from "../../components/Auth/RegisterForm";

export default function RegisterPage() {
  return (
    <div
      className="min-h-screen flex items-center justify-center 
    bg-gradient-to-b from-gray-900 via-gray-950 to-black px-4 py-6"
    >
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/3 left-1/2 -translate-x-1/2 
        w-96 h-96 bg-purple-500/10 blur-3xl rounded-full">
          <div className="absolute bottom-10 right-10 w-72 h-72 
          bg-indigo-500/10 blur-3xl rounded-full">
          </div>
        </div>
      </div>
      <div className="w-full max-w-md relative z-10">
        <RegisterForm />
      </div>
    </div>
  )
}

=====
A

import bcrypt from "bcryptjs";
import { prisma } from '@/lib/prisma';
import { signToken } from '@/lib/auth';
import { NextResponse } from 'next/server';

export async function POST(req: Request) {
  const body = await req.json();

  const user = await prisma.user.findUnique({
    where: { email: body.email }
  });

  if (!user) {
    return NextResponse.json({ message: "User not found!" }, { status: 404 })
  }

  const valid = await bcrypt.compare(body.password, user.password);
  if (!valid) {
    return NextResponse.json({ message: "Invalid credentials!" }, { status: 401 })
  }

  // JWT Token
  const token = signToken(
    { id: user.id, email: user.email },
  )
  const res = NextResponse.json({ message: 'Login Success' });
  res.cookies.set("token", token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    maxAge: 60 * 60 * 24, // 1 day
    path: "/"
  })

  return res;
}

===
B

import { NextResponse } from "next/server"

export async function POST() {
  const res = NextResponse.json({ message: "Logout Success" });

  res.cookies.set("token", "", {
    httpOnly: true,// cookie dikirim via vrowser otomatis
    expires: new Date(0),
    path: '/'
  });

  return res;
}

===
C

import { prisma } from '@/lib/prisma';


export async function GET(req: Request, { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  const userId = Number(id);

  if (isNaN(userId)) {
    return Response.json(
      { message: "Invalid user id" },
      { status: 400 }
    )
  }
  const user = await prisma.user.findUnique({
    where: { id: userId },
    select: {
      id: true,
      name: true,
      email: true,
      createdAt: true,
    }
  })

  if (!user) {
    return Response.json(
      { message: "User not found" },
      { status: 404 }
    )
  }

  return Response.json(user);
}

export async function PUT(
  req: Request,
  { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const userId = Number(id);

  if (isNaN(userId)) {
    return Response.json(
      { message: "Invalid user id" },
      { status: 404 }
    )
  }//

  const body = await req.json();
  const { name, email } = body;

  if (!name || !email) {
    return Response.json(
      { message: 'Name and email are required!' },
      { status: 400 }
    )
  }

  const existingUser = await prisma.user.findUnique({//
    where: { id: userId }
  })

  if (!existingUser) {//
    return Response.json(
      { message: "User not found!" },
      { status: 404 }
    )
  }

  const updatedUser = await prisma.user.update({
    where: { id: userId },
    data: {
      name,
      email,
    },
    select: {
      id: true,
      name: true,
      email: true,
      createdAt: true
    }
  })

  return Response.json({
    message: "User updated successfilly.",
    user: updatedUser
  })
}

export async function DELETE(
  req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  const userId = Number(id);

  if (isNaN(userId)) {
    return Response.json(
      { message: 'Invalid user id' },
      { status: 400 })
  }

  const existingUser = await prisma.user.findUnique({ where: { id: userId } });
  if (!existingUser) {
    return Response.json(
      { message: 'User not found!' },
      { status: 400 }
    )
  }

  await prisma.user.delete({
    where: { id: userId }
  });

  return Response.json(
    { message: 'User deleted successfully' },
    { status: 200 }
  )
}

===
D

import bcrypt from "bcryptjs";
import { prisma } from "../../../lib/prisma";
import { getCurrentUser } from "@/lib/get_current_user";

export async function GET() {
  const user = await getCurrentUser();
  if (!user) {
    return Response.json({ message: "Unauthorized" }, { status: 401 });
  }
  return Response.json(await prisma.user.findMany());
}

export async function POST(req: Request) {
  const body = await req.json();
  const hashedPassword = await bcrypt.hash(body.password, 10);

  const newUser = await prisma.user.create({
    data: {
      name: body.name,
      email: body.email,
      password: hashedPassword,
    }
  })

  return Response.json({
    id: newUser.id,
    name: newUser.name,
    email: newUser.email,
    createdAt: newUser.createdAt,
    message: "Register Success"
  });
}


===
E

"use client"
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Input } from '../ui/input';

export default function LoginForm() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const handleLogin = async () => {
    setLoading(true);

    const res = await fetch("/api/auth/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      credentials: "include",
      body: JSON.stringify({ email, password }),
    });

    setLoading(false);
    if (res.ok) {
      router.push("/dashboard");
    } else {
      const err = await res.json();
      alert(err.message);
    }
  };

  return (
    <div className="w-full max-w-sm p-8 rounded-2xl 
      backdrop-blur-2xl bg-white/5 border border-white/10
      shadow-[0_0_40px_rgba(255,255,255,0.05)] relative">

      {/* Glow top */}
      <div className="absolute -top-10 left-1/2 -translate-x-1/2 
        w-40 h-40 bg-purple-500/20 blur-2xl rounded-full"></div>

      <h2 className="text-3xl font-bold text-center mb-8 
        text-white drop-shadow-md">
        Sign In
      </h2>

      <div className="space-y-6">

        {/* Input Group */}
        <div className="space-y-2">
          <Input
            label={'Email'}
            type='text'
            placeholder='you@mail.com'
            onChange={(e) =>

              setEmail(e.target.value)}
          />
        </div>

        {/* Password */}
        <div className="space-y-2">
          <Input
            label={'Password'}
            type='password'
            placeholder='*****'
            onChange={(e) => setPassword(e.target.value)}
          />
        </div>

        {/* Button */}
        <button
          onClick={handleLogin}
          disabled={loading}
          className="mt-2 w-full py-3 rounded-xl font-semibold text-white 
            bg-gradient-to-r from-fuchsia-600 to-pink-500
            hover:from-fuchsia-700 hover:to-pink-600 
            transition-all shadow-lg hover:shadow-xl disabled:opacity-50"
        >
          {loading ? "Signing in..." : "Sign In"}
        </button>

        {/* Register */}
        <p className="text-center text-sm text-white/70">
          Don't have an account?{" "}
          <a
            href="/register"
            className="text-pink-400 hover:text-pink-300 underline underline-offset-2"
          >
            Register
          </a>
        </p>
      </div>
    </div>
  );
}


==
F

'use client'
import { useRouter } from "next/navigation";
import UserForm from "../Users/UserForm";


export default function RegisterForm() {
  const router = useRouter();

  return (
    <UserForm
      mode='register'
      onSuccess={() => router.push("/login")}
    />
  )
} 

==

G

import React from 'react';

export function Input({label, ...props}) {
  return (
    <div className="space-y-1">
      <label htmlFor="" className="text-sm font-medium text-white/80">{label}</label>
      <input
        {...props}
        className="w-full bg-white/10 border border-white/20
        rounded-xl px-4 py-3 text-white
        placeholder-white/50
        focus:ring-4 focus:ring-pink-500/40
        focus:border-pink-400 outline-none transition"
      />
    </div>
  )
}

==
H
'use client';

import { useState } from "react";
import { Input } from "../ui/input";

type Props = {
  mode: "register" | 'create' | "edit";
  initialValues?: {
    id?: string;
    name?: string;
    email?: string;
  };
  onSuccess?: () => void;
}

export default function UserForm({
  mode,
  initialValues,
  onSuccess
}: Props) {
  const [name, setName] = useState(initialValues?.name ?? '');
  const [email, setEmail] = useState(initialValues?.email ?? '');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSave = async () => {
    try {
      setLoading(true)
      let url = '/api/users';
      let method: "POST" | "PUT" = 'POST';

      const payload: any = {
        name,
        email,
      }

      if (mode == 'edit' && initialValues?.id) {
        url = `/api/users/${initialValues.id}`;
        method = 'PUT';
      } else {
        payload.password = password;
      }

      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      })

      if (!res.ok) {
        const err = await res.json();
        throw new Error(err.message || "Failed to save user!");
      }

      if (onSuccess) onSuccess();
    } catch (e) {
      console.log(`Error Create User, ${e}`);
      alert(e.message);
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="space-y-4">
      <Input
        label={'Name'}
        defaultValue={name}
        onChange={(e) => setName(e.target.value)}
      />
      <Input
        label={'Email'}
        defaultValue={email}
        onChange={(e) => setEmail(e.target.value)}
      />
      {mode !== 'edit' && (
        <Input
          label={'Password'}
          defaultValue={password}
          onChange={(e) => setPassword(e.target.value)}
        />
      )}
      <button
        onClick={handleSave}
        disabled={loading}
        className="mt-2 px-4 py-2 bg-green-500 text-white rounded-lg"
      >{loading ? 'Saving...' : 'Save'}</button>
    </div>
  )
}

===
I

'use client';

import { useRouter } from "next/navigation";


export default function LogoutButton() {
  const router = useRouter();
  const handleLogout = async () => {
    const res = await fetch('/api/auth/logout', {
      method: 'POST'
    })

    if (res.ok) {
      router.push('/login')
    }
  }

  return <button onClick={handleLogout} className="bg-red-400 text-white p-4 rounded">Logout</button>
}


==
J

import { getCurrentUser } from '@/lib/get_current_user';
import { redirect } from 'next/navigation'; import DashboardClient from './DashboardClient';
;

export default async function DashboardPage() {
  const user = await getCurrentUser();
  if (!user) redirect('/login');

  return <DashboardClient />

}

===
J1

'use client'

import Link from 'next/link'
import { useEffect, useState } from 'react'
import LogoutButton from './logoutButton'

async function getUsers() {
  const res = await fetch('/api/users', { cache: 'no-store' })
  if (!res.ok) throw new Error('Failed to fetch users')
  return res.json()
}

export default function DashboardClient() {
  const [users, setUsers] = useState<any[]>([])
  const [showAlert, setShowAlert] = useState(false)
  const [id, setId] = useState<number | null>(null)

  useEffect(() => {
    getUsers().then(setUsers).catch(console.error)
  }, [])

  async function deleteUserById(id: number) {
    const res = await fetch(`/api/users/${id}`, {
      method: 'DELETE',
    })

    if (res.ok) {
      alert('User deleted successfully!')
      setUsers(prev => prev.filter(u => u.id !== id))
    }
  }

  const handleDelete = () => {
    if (id !== null) deleteUserById(id)
    setShowAlert(false)
  }

  return (
    <main style={{ padding: 40 }}>
      <h2 className="text-xl font-bold mb-4">Dashboard</h2>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
        <div className="p-4 bg-gray-800 rounded-xl">
          <p className="text-sm text-gray-400">Total Users</p>
          <h3 className="text-2xl font-bold">{users.length}</h3>
        </div>
      </div>

      <div className="bg-gray-900 p-4 rounded-xl">
        <h3 className="mb-3 font-semibold">Users Terbaru</h3>

        <table className="w-full text-sm">
          <thead className="border-b border-gray-700 text-gray-400">
            <tr>
              <th>ID</th>
              <th>Name</th>
              <th>Email</th>
              <th>Created</th>
              <th />
              <th />
            </tr>
          </thead>

          <tbody>
            {users.map(u => (
              <tr key={u.id} className="border-b border-gray-800">
                <td>{u.id}</td>
                <td>{u.name}</td>
                <td>{u.email}</td>
                <td>{new Date(u.createdAt).toLocaleDateString()}</td>

                <td className="text-center">
                  <Link
                    href={`/users/${u.id}/edit`}
                    className="text-blue-400 hover:text-blue-300"
                  >
                    ✏️
                  </Link>
                </td>

                <td className="text-center">
                  <button
                    className="text-red-500 hover:text-red-700"
                    onClick={() => {
                      setId(u.id)
                      setShowAlert(true)
                    }}
                  >
                    🗑️
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {showAlert && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center">
          <div className="bg-white p-6 rounded shadow w-80">
            <p className="mb-4 font-semibold text-black">
              Are you sure want to delete this user?
            </p>
            <div className="flex justify-end gap-2">
              <button
                onClick={() => setShowAlert(false)}
                className="px-3 py-1 border rounded text-black"
              >
                Cancel
              </button>
              <button
                onClick={handleDelete}
                className="px-3 py-1 bg-red-500 text-white rounded"
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      )}

      <LogoutButton />
    </main>
  )
}

===
K
"use client";

import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";

type User = {
  id: string;
  name: string;
  email: string;
  createdAt: string;
};

export default function UsersPage() {
  const router = useRouter();
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);

  const getUsers = async () => {
    try {
      const res = await fetch("/api/users");
      const data = await res.json();
      setUsers(data);
    } finally {
      setLoading(false);
    }
  };

  const handleAddUser = () => {
    router.push("/users/create");
  };

  const handleEdit = (user: User) => {
    router.push(`/users/${user.id}/edit`);
  };

  useEffect(() => {
    getUsers();
  }, []);

  return (
    <main style={{ padding: 40 }}>
      <h3 className="mb-4">User List</h3>

      {loading ? (
        <div className="border border-gray-700 rounded-lg p-4 space-y-3">
          {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((i) => (
            <div key={i} className="h-6 bg-gray-700/60 rounded animate-pulse" />
          ))}
        </div>
      ) : (
        <table className="w-full border-gray-700 rounded-lg overflow-hidden">
          <thead className="bg-gray-800">
            <tr>
              <th className="px-4 py-2 text-left">ID</th>
              <th className="px-4 py-2 text-left">Name</th>
              <th className="px-4 py-2 text-left">Email</th>
              <th className="px-4 py-2 text-left">Created At</th>
              <th />
            </tr>
          </thead>

          <tbody>
            {users.map((u) => (
              <tr key={u.id} className="border-t border-gray-700">
                <td className="px-4 py-2">{u.id}</td>
                <td className="px-4 py-2">{u.name}</td>
                <td className="px-4 py-2">{u.email}</td>
                <td className="px-4 py-2">
                  {new Date(u.createdAt).toLocaleDateString()}
                </td>

                <td className="px-4 py-2 text-right">
                  <button
                    onClick={() => handleEdit(u)}
                    className="p-2 rounded-lg hover:bg-gray-700 transition"
                  >
                    ✏️
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}

      <button
        onClick={handleAddUser}
        className="mt-4 px-4 py-2 bg-green-600 text-white rounded-lg"
      >
        Add User
      </button>
    </main>
  );
}


===
L
import EditUserClient from "./EditUserClient";

interface PageProps {
  params: {
    id: string
  }
}
async function getUserById(id: string) {
  const res = await fetch(`http://localhost:3000/api/users/${id}`, { cache: "no-store" })
  return res.json();
}

export default async function EditUserPage({ params }: PageProps) {
  const { id } = await params;

  const userData = await getUserById(id);

  return (
    <main className="p-6 max-w-xl mx-auto">
      <h2 className="text-xl font-bold mb-4">Edit User</h2>
      <div className="bg-gray-900 p-4 rounded-xl">
        <EditUserClient user={userData} />
      </div>
    </main>
  )
}


===
M

'use client'
import UserForm from "@/app/components/Users/UserForm";
import { useRouter } from "next/navigation";

export default function EditUserClient({ user }: any) {
  const router = useRouter();
  return (
    <UserForm
      mode="edit"
      initialValues={user}
      onSuccess={() => router.push('/dashboard')}
    />
  )
} 

===
N

import UserForm from "@/app/components/Users/UserForm";
import { useRouter } from "next/router";

export default function CreateUserPage() {
  const router = useRouter();
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-b
    from-gray-900 via-gray-950 to-black px-4 py-6">
      <div className="w-full max-w-md relative z-10">
        <h2 className="text-xl text-white mb-4 font-semobold">
          Create New User (Admin)
        </h2>
        <UserForm
          mode='create'
          onSuccess={() => router.push("/users")}
        />
      </div>
    </div>
  )
}

===
O

import "./globals.css";

export const metadata = {
  title: "My Next App",
  description: "Belajar Next.js",
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="dark">
      <body className="min-h-screen flex flex-col bg-gray-900 text-white">

        {/* HEADER FIXED */}
        <header
          className="fixed top-0 left-0 w-full z-50
          backdrop-blur-xl bg-gray-900/80 border-b border-white/10
          px-6 py-4 shadow-lg"
        >
          <h2 className="text-xl font-bold">Header Global</h2>
        </header>

        {/* SPACER AGAR CONTENT TIDAK TERTUTUP HEADER */}
        <div className="h-20"></div>

        {/* CONTENT */}
        <main className="flex-1 px-4 py-6">
          {children}
        </main>

        {/* FOOTER FIXED */}
        <footer
          className="fixed bottom-0 left-0 w-full z-50
          backdrop-blur-xl bg-gray-900/80 border-t border-white/10
          px-6 py-3 text-center text-sm shadow-lg"
        >
          © 2025 — Global Footer
        </footer>

        {/* SPACER UNTUK FOOTER */}
        <div className="h-16"></div>

      </body>
    </html>
  );
}


=====
P

// http://localhost:3000/
export default function Home() {
  return (
    <main>
      <h1>Halaman Home</h1>
      <p>Welcome!</p>
    </main>
  )
}


=====
Q

import { jwtVerify } from 'jose';

const secret = new TextEncoder().encode(process.env.JWT_SECRET!);

export async function verifyTokenEdge(token: string): Promise<{
  id: number,
  email: string
}> {
  const { payload } = await jwtVerify(token, secret);
  console.log('payload = ', payload);

  return {
    id: payload.id as number,
    email: payload.email as string
  }

}

====
R

import jwt from "jsonwebtoken";

const JWT_SECRET = process.env.JWT_SECRET!;

export function signToken(payload: { id: number; email: string }) {
  return jwt.sign(payload, JWT_SECRET, { expiresIn: '1d' });
}

export function verifyToken(token: string): { id: number; email: string } {
  return jwt.verify(token, JWT_SECRET) as {
    id: number
    email: string
  }
}

/*
PENGGUNAAN: 
api routes
middleware
server actions
server components
*/

===
S

'use server'

import { cookies } from "next/headers";
import { prisma } from "./prisma";
import { verifyToken } from "./auth";

export async function getCurrentUser() {
  const token = (await cookies()).get('token')?.value;
  console.log(token);

  if (!token) return null;

  try {
    const payload = await verifyToken(token);
    console.log(payload);

    return prisma.user.findUnique({
      where: { id: payload.id },
      select: {
        id: true,
        name: true,
        email: true,
      }
    })
  } catch (error) {
    return null;
  }
}

====
T

import { PrismaClient } from "../src/generated/prisma";
import { PrismaPg } from "@prisma/adapter-pg";

// create global function prisma
const connectionString = `${process.env.DATABASE_URL}`;
const adapter = new PrismaPg({ connectionString });

const globalForPrisma = globalThis as unknown as {
  prisma: PrismaClient | undefined;
}

export const prisma = globalForPrisma.prisma ?? new PrismaClient({ adapter });

if (process.env.NODE_ENV !== "production") globalForPrisma.prisma = prisma;

====
U

import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'
import { verifyTokenEdge } from './lib/auth-edge'

export async function middleware(req: NextRequest) {
  const { pathname } = req.nextUrl;
  const token = req.cookies.get('token')?.value;

  const protectedPaths = ['/dashboard', '/users'];
  const authPaths = ['/login', '/register'];

  const isProtected = protectedPaths.some(p => pathname.startsWith(p))
  const isAuthPage = authPaths.includes(pathname);

  let isTokenValid = false;

  if (token) {
    try {
      await verifyTokenEdge(token)
      isTokenValid = true;
    } catch { }
  }

  if (isProtected && !isTokenValid) {
    return NextResponse.redirect(
      new URL('/login', req.url)
    )
  }

  if (isAuthPage && isTokenValid) {
    return NextResponse.redirect(
      new URL('/dashboard', req.url)
    )
  }

  return NextResponse.next()
}

// protect halaman tertentu
export const config = {
  matcher: ["/dashboard/:path*", "/users/:path*", '/login', '/register'],
}

====
V

// This is your Prisma schema file,
// learn more about it in the docs: https://pris.ly/d/prisma-schema

// Looking for ways to speed up your queries, or scale easily with your serverless or edge functions?
// Try Prisma Accelerate: https://pris.ly/cli/accelerate-init

datasource db {
  provider = "postgresql"
}

generator client {
  provider = "prisma-client-js"
  output   = "../src/generated/prisma"
}

enum Role {
  ADMIN
  USER
}

model User {
  id Int @id @default(autoincrement())
  name String
  email String @unique
  password String
  role Role @default(USER) // update baru
  createdAt DateTime @default(now()) 
}

// tiap ada perubahan, run: (dengan --name ..... sesuai perubahan)
// npx prisma migrate dev --name init

// bila issue ==> P3006 / P1014
// The underlying table for model `User` does not exist

// npx prisma db push
// tujuan agar schema.prisma sync ke PostgreSQL DB
// npx prisma generate 
// generate ulang client
// kolom role berhasil di tambahkan

// npx prisma migrate dev --name add_user_role
// case nambahkan kolom role pada table User
// tuk update schema di db
