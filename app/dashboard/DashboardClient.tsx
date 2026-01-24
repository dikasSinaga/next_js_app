'use client'

import Link from 'next/link'
import { useEffect, useState } from 'react'
import LogoutButton from './logoutButton'

async function getUsers() {
  const res = await fetch('/api/users', { cache: 'no-store' })
  if (!res.ok) throw new Error('Failed to fetch users')
  return res.json()
}

export default function DashboardClient() {
  const [users, setUsers] = useState<any[]>([])
  const [showAlert, setShowAlert] = useState(false)
  const [id, setId] = useState<number | null>(null)

  useEffect(() => {
    getUsers().then(setUsers).catch(console.error)
  }, [])

  async function deleteUserById(id: number) {
    const res = await fetch(`/api/users/${id}`, {
      method: 'DELETE',
    })

    if (res.ok) {
      alert('User deleted successfully!')
      setUsers(prev => prev.filter(u => u.id !== id))
    }
  }

  const handleDelete = () => {
    if (id !== null) deleteUserById(id)
    setShowAlert(false)
  }

  return (
    <main style={{ padding: 40 }}>
      <h2 className="text-xl font-bold mb-4">Dashboard</h2>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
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
              <th>ID</th>
              <th>Name</th>
              <th>Email</th>
              <th>Created</th>
              <th />
              <th />
            </tr>
          </thead>

          <tbody>
            {users.map(u => (
              <tr key={u.id} className="border-b border-gray-800">
                <td>{u.id}</td>
                <td>{u.name}</td>
                <td>{u.email}</td>
                <td>{new Date(u.createdAt).toLocaleDateString()}</td>

                <td className="text-center">
                  <Link
                    href={`/users/${u.id}/edit`}
                    className="text-blue-400 hover:text-blue-300"
                  >
                    ✏️
                  </Link>
                </td>

                <td className="text-center">
                  <button
                    className="text-red-500 hover:text-red-700"
                    onClick={() => {
                      setId(u.id)
                      setShowAlert(true)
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
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center">
          <div className="bg-white p-6 rounded shadow w-80">
            <p className="mb-4 font-semibold text-black">
              Are you sure want to delete this user?
            </p>
            <div className="flex justify-end gap-2">
              <button
                onClick={() => setShowAlert(false)}
                className="px-3 py-1 border rounded text-black"
              >
                Cancel
              </button>
              <button
                onClick={handleDelete}
                className="px-3 py-1 bg-red-500 text-white rounded"
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      )}

      <LogoutButton />
    </main>
  )
}
