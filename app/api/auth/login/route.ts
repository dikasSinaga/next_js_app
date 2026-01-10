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