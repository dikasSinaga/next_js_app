'use client'
import Link from 'next/link';
import { useRouter } from 'next/router';
import { useState, useEffect } from 'react';
import LogoutButton from './logoutButton';

async function getUsers() {
  const res = await fetch("http://localhost:3000/api/users", { cache: "no-store" })
  return res.json();
}


export default function DashboardPage() {
  const [users, setUsers] = useState<any[]>([]);
  const [showAlert, setShowAlert] = useState<boolean>(false);
  const [id, setId] = useState<number>(0);

  async function deleteUserById(id: number) {
    const res = await fetch(`http://localhost:3000/api/users/${id}`, {
      method: 'DELETE',
      headers: { 'Content-Type': "application/json" }
    });

    if (res.status == 200) {
      alert("User deleted successfully!")
      setUsers(prev => prev.filter(u => u.id !== id));
    }

  }

  const handleDelete = () => {
    deleteUserById(id);
    setShowAlert(false);
  };

  useEffect(() => {
    getUsers().then(setUsers)
  }, []);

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
              <th className="py-2 text-left">ID</th>
              <th className="py-2 text-left">Name</th>
              <th className="py-2 text-left">Email</th>
              <th className="py-2 text-left">Created</th>
            </tr>
          </thead>

          <tbody>
            {users.length > 0 && users.map((u: any) => (
              <tr key={u.id} className="border-b border-gray-800">
                <td className="py-2">{u.id}</td>
                <td className="py-2">{u.name}</td>
                <td>{u.email}</td>
                <td>{new Date(u.createdAt).toLocaleDateString()}</td>
                <td className='text-center'>
                  <Link
                    href={`/users/${u.id}/edit`}
                    title='Edit User'
                    className='inline-flex items-center justify-center p-2 rounded-lg
                  hover:bg-gray-800 text-blue-400 hover:text-blue-300
                  '
                  >✏️
                  </Link>
                </td>
                <td className="text-center">
                  <button className="text-red-500 hover:text-red-700"
                    onClick={() => {
                      setShowAlert(true)
                      setId(u.id)
                    }}
                  >
                    🗑️
                  </button>
                </td>
              </tr>
            ))}

          </tbody>
        </table>
      </div>
      {showAlert && (
        <div className='fixed inset-0 bg-black/40 flex items-center justify-center'>
          <div className='bg-white p-6 rounded shadow w-80'>
            <p className='mb-4 font-semibold text-black'>
              Are you sure want to delete this user?
            </p>
            <div className='flex justify-end gap-2'>
              <button onClick={() => setShowAlert(false)} className='px-3 py-1 border rounded text-black'>
                Cancel
              </button>
              <button onClick={handleDelete} className='px-3 py-1 bg-red-500 text-white rounded'>
                Delete
              </button>
            </div>
          </div>
        </div>
      )}
      <LogoutButton />
    </main>
  );
}
