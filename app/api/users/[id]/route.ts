import { prisma } from '@/lib/prisma';


export async function GET(req: Request, { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  const userId = Number(id);

  if (isNaN(userId)) {
    return Response.json(
      { message: "Invalid user id" },
      { status: 400 }
    )
  }
  const user = await prisma.user.findUnique({
    where: { id: userId },
    select: {
      id: true,
      name: true,
      email: true,
      createdAt: true,
    }
  })

  if (!user) {
    return Response.json(
      { message: "User not found" },
      { status: 404 }
    )
  }

  return Response.json(user);
}

export async function PUT(
  req: Request,
  { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const userId = Number(id);

  if (isNaN(userId)) {
    return Response.json(
      { message: "Invalid user id" },
      { status: 404 }
    )
  }//

  const body = await req.json();
  const { name, email } = body;

  if (!name || !email) {
    return Response.json(
      { message: 'Name and email are required!' },
      { status: 400 }
    )
  }

  const existingUser = await prisma.user.findUnique({//
    where: { id: userId }
  })

  if (!existingUser) {//
    return Response.json(
      { message: "User not found!" },
      { status: 404 }
    )
  }

  const updatedUser = await prisma.user.update({
    where: { id: userId },
    data: {
      name,
      email,
    },
    select: {
      id: true,
      name: true,
      email: true,
      createdAt: true
    }
  })

  return Response.json({
    message: "User updated successfilly.",
    user: updatedUser
  })
}

export async function DELETE(
  req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  const userId = Number(id);

  if (isNaN(userId)) {
    return Response.json(
      { message: 'Invalid user id' },
      { status: 400 })
  }

  const existingUser = await prisma.user.findUnique({ where: { id: userId } });
  if (!existingUser) {
    return Response.json(
      { message: 'User not found!' },
      { status: 400 }
    )
  }

  await prisma.user.delete({
    where: { id: userId }
  });

  return Response.json(
    { message: 'User deleted successfully' },
    { status: 200 }
  )
}