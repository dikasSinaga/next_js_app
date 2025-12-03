http://localhost:3000/dashboard
"use client"

export default function DashboardPage() {

  const handleLogout = async () => {
    await fetch("api/auth/logout", { method: 'POST' });
    window.location.href = "/login";
  }
  return (
    <main style={{ padding: 40 }}>
      <h1>Dashboard</h1>
      <p>Selamat datang di halaman dashboard</p>
      <button onClick={handleLogout}>Logout</button>
    </main>
  )
}

