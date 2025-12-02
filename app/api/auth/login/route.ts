import { prisma } from '../../../../lib/prisma';
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { NextResponse } from 'next/server';

export async function POST(req: Request) {
  // {email, password} = body
  try {
    const body = await req.json();

    const user = await prisma.user.findUnique({
      where: { email: body.email }
    });

    if (!user) {
      return Response.json({ message: "User not found!" }, { status: 404 })
    }

    const passwordMatched = await bcrypt.compare(body.password, user.password);
    if (!passwordMatched) {
      return Response.json({ message: "Invalid credentials!" }, { status: 401 })
    }

    // JWT Token
    const token = jwt.sign(
      { id: user.id, emaail: user.email },
      process.env.JWT_SECRET!,
      { expiresIn: "1d" }
    )

    const response = NextResponse.json({
      message: "Login Success"
    });

    response.cookies.set("token", token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      maxAge: 60 * 60 * 24, // 1 day
      path: "/"
    })

    return response;
  } catch (error) {
    console.log(error);

  }
}