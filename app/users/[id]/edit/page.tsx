import EditUserClient from "./EditUserClient";

interface PageProps {
  params: {
    id: string
  }
}
async function getUserById(id: string) {
  const res = await fetch(`http://localhost:3000/api/users/${id}`, { cache: "no-store" })
  return res.json();
}

export default async function EditUserPage({ params }: PageProps) {
  const { id } = await params;

  const userData = await getUserById(id);

  return (
    <main className="p-6 max-w-xl mx-auto">
      <h2 className="text-xl font-bold mb-4">Edit User</h2>
      <div className="bg-gray-900 p-4 rounded-xl">
        <EditUserClient user={userData} />
      </div>
    </main>
  )
}