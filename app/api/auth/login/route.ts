import { prisma } from '../../../../lib/prisma';
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

export async function POST(req: Request) {
  // {email, password} = body
  try {
    const body = await req.json();

    const user = await prisma.user.findUnique({
      where: { email: body.email }
    });

    if (!user) {
      return Response.json({ message: "Invalid email or password!" }, { status: 401 })
    }

    const passwordMatched = await bcrypt.compare(body.password, user.password);
    if (!passwordMatched) {
      return Response.json({ message: "Invalid email or password!" }, { status: 401 })
    }

    // JWT Token
    const token = jwt.sign(
      { id: user.id, emaail: user.email },
      process.env.JWT_SECRET!,
      { expiresIn: "1d" }
    )

    // Simpan toke ke HttpOnly Cookie
    return new Response(
      JSON.stringify({ message: "Login Success", token }),
      {
        status: 200,
        headers: {
          "Set-Cookie": `token=${token}; HttpOnly; Path=/; Max-Age=86400`,
          "Content-Type": "application/json"
        }
      }
    )
  } catch (error) {

  }
}