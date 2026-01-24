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
