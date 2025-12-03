"use client"
import { useState } from 'react';
import { useRouter } from 'next/navigation';

export default function LoginForm() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const handleLogin = async () => {
    setLoading(true);
    const res = await fetch("/api/auth/login", {
      method: 'POST',
      headers: { "Content-Type": "application/json" },
      credentials: "include",
      body: JSON.stringify({ email, password })
    });

    setLoading(false);
    if (res.ok) {
      router.push("/dashboard");
    } else {
      const err = await res.json();
      alert(err.message);
    }
  }

  return (
    <div className="w-full max-w-sm rounded-xl shadow-lg p-8">
      <h2 className="text-2xl font-semibold text-center mb-6">Sign In</h2>
      
      <div className="space-y-4"> {/* AUTO SPACING */}

        {/* Email */}
        
          <label className="text-sm font-medium block mb-1">Email</label>
          <input
            type="text"
            className="w-full border rounded-lg px-3 py-2 focus:outline-blue-600"
            placeholder="your@email.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />

        {/* Password */}
          <label className="text-sm font-medium block mb-1">Password</label>
          <input
            type="password"
            className="w-full border rounded-lg px-3 py-2 focus:outline-blue-600"
            placeholder="********"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />

        {/* Button */}
        <button
          onClick={handleLogin}
          disabled={loading}
          className="w-full py-2 bg-blue-600 hover:bg-blue-700 disabled:bg-blue-400 text-white
        rounded-lg font-semibold transition-all"
        >
          {loading ? "Signing in...." : "Sign In"}
        </button>

        {/* Register Link */}
        <p className="text-center text-sm text-gray-500 mt-2">
          Don't have an account?{" "}
          <a href="/register" className="text-blue-600 hover:underline">Register</a>
        </p>
      </div>
    </div>
  );

}
