import bcrypt from "bcryptjs";
import { prisma } from "../../../lib/prisma";

export async function GET() {
  const users = await prisma.user.findMany();
  return Response.json(users);
}

export async function POST(req: Request) {
  const body = await req.json();
  const hashedPassword = await bcrypt.hash(body.password, 10);
  console.log(hashedPassword);
  
  const newUser = await prisma.user.create({ 
    // cek prisma = db user -> npx prisma generate --> untuk update db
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
