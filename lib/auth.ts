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
