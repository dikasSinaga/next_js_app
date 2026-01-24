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