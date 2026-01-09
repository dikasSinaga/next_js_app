"use client";

import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";

type User = {
  id: string;
  name: string;
  email: string;
  createdAt: string;
};

export default function UsersPage() {
  const router = useRouter();
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);

  const getUsers = async () => {
    try {
      const res = await fetch("/api/users");
      const data = await res.json();
      setUsers(data);
    } finally {
      setLoading(false);
    }
  };

  const handleAddUser = () => {
    router.push("/users/create");
  };

  const handleEdit = (user: User) => {
    router.push(`/users/${user.id}/edit`);
  };

  useEffect(() => {
    getUsers();
  }, []);

  return (
    <main style={{ padding: 40 }}>
      <h3 className="mb-4">User List</h3>

      {loading ? (
        <div className="border border-gray-700 rounded-lg p-4 space-y-3">
          {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((i) => (
            <div key={i} className="h-6 bg-gray-700/60 rounded animate-pulse" />
          ))}
        </div>
      ) : (
        <table className="w-full border-gray-700 rounded-lg overflow-hidden">
          <thead className="bg-gray-800">
            <tr>
              <th className="px-4 py-2 text-left">ID</th>
              <th className="px-4 py-2 text-left">Name</th>
              <th className="px-4 py-2 text-left">Email</th>
              <th className="px-4 py-2 text-left">Created At</th>
              <th />
            </tr>
          </thead>

          <tbody>
            {users.map((u) => (
              <tr key={u.id} className="border-t border-gray-700">
                <td className="px-4 py-2">{u.id}</td>
                <td className="px-4 py-2">{u.name}</td>
                <td className="px-4 py-2">{u.email}</td>
                <td className="px-4 py-2">
                  {new Date(u.createdAt).toLocaleDateString()}
                </td>

                <td className="px-4 py-2 text-right">
                  <button
                    onClick={() => handleEdit(u)}
                    className="p-2 rounded-lg hover:bg-gray-700 transition"
                  >
                    ✏️
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}

      <button
        onClick={handleAddUser}
        className="mt-4 px-4 py-2 bg-green-600 text-white rounded-lg"
      >
        Add User
      </button>
    </main>
  );
}
