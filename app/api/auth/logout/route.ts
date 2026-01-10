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