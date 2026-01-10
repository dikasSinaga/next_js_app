import jwt from "jsonwebtoken";
import { cookies } from "next/headers";
import { prisma } from "./prisma";

const JWT_SECRET = process.env.JWT_SECRET!;

export function signToken(payload: { id: number; email: string }) {
  return jwt.sign(payload, JWT_SECRET, { expiresIn: '1d' });
}

export function verifyToken(token: string) {
  return jwt.verify(token, JWT_SECRET) as {
    id: number;
    email: string;
  }
}

export async function getCurrentUser() {
  const token = (await cookies()).get('token')?.value;
  if (!token) return null;

  try {
    const payload = verifyToken(token);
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

/*
PENGGUNAAN: 
api routes
middleware
server actions
server components
*/