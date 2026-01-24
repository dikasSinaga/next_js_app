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
