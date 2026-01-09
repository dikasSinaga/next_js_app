
async function getUsers() {
  const res = await fetch("http://localhost:3000/api/users", { cache: "no-store" })
  return res.json();
}

export default async function DashboardPage() {
  const users = await getUsers();

  return (
    <main style={{ padding: 40 }}>
      <h2 className="text-xl font-bold mb-4">Dashboard</h2>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="p-4 bg-gray-800 rounded-xl">
          <p className="text-sm text-gray-400">Total Users</p>
          <h3 className="text-2xl font-bold">{users.length}</h3>
        </div>
      </div>

      <div className="bg-gray-900 p-4 rounded-xl">
        <h3 className="mb-3 font-semibold">Users Terbaru</h3>
        <table className="w-full text-sm">
          <thead className="border-b border-gray-700 text-gray-400">
            <tr>
              <th className="py-2 text-left">Name</th>
              <th className="py-2 text-left">Email</th>
              <th className="py-2 text-left">Created</th>
            </tr>
          </thead>

          <tbody>
            {users.map((u: any) => (
              <tr key={u.id} className="border-b border-gray-800">
                <td className="py-2">{u.name}</td>
                <td>{u.email}</td>
                <td>{new Date(u.createdAt).toLocaleDateString()}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </main>
  );
}
