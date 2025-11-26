import { prisma } from '../../../../lib/prisma';

export async function GET( // GET BY ID
  req: Request,
  context: { params: Promise<{ id: string }> }
) {
  const { id } = await context.params;
  const user = await prisma.user.findUnique({
    where: { id: parseInt(id) }
  })
  if (!user) {
    return Response.json({ error: "User not found!" }, { status: 404 })
  }

  return Response.json(user);
}

export async function PUT( // UPDATE DATA DI DB
  req: Request,
  context: { params: Promise<{ id: string }> }
) {
  const { id } = await context.params;
  const body = await req.json();

  const updatedUser = await prisma.user.update({
    where: { id: Number(id) },
    data: {
      name: body.name,
      email: body.email
    }
  });

  if (!updatedUser) {
    return Response.json({ error: "User not found!" }, { status: 404 })
  }
  return Response.json(updatedUser);
}

export async function DELETE(
  req: Request,
  context: { params: Promise<{ id: string }> },
) {
  const { id } = await context.params;
  try {
    const deletedUser = await prisma.user.delete({
      where: {id: parseInt(id)}
    })
    return Response.json({ message: "User deleted successfully", deleted: deletedUser },);
    
  } catch (error: unknown) {
    if (error instanceof Error) {
      return Response.json({ error: error.message }, { status: 500 });
    }
    return Response.json({ error: "Unexpected server error" }, { status: 500 });
  }

}