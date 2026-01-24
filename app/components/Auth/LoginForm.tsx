"use client"
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Input } from '../ui/input';

export default function LoginForm() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const handleLogin = async () => {
    setLoading(true);

    const res = await fetch("/api/auth/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      credentials: "include",
      body: JSON.stringify({ email, password }),
    });

    setLoading(false);
    if (res.ok) {
      router.push("/dashboard");
    } else {
      const err = await res.json();
      alert(err.message);
    }
  };

  return (
    <div className="w-full max-w-sm p-8 rounded-2xl 
      backdrop-blur-2xl bg-white/5 border border-white/10
      shadow-[0_0_40px_rgba(255,255,255,0.05)] relative">

      {/* Glow top */}
      <div className="absolute -top-10 left-1/2 -translate-x-1/2 
        w-40 h-40 bg-purple-500/20 blur-2xl rounded-full"></div>

      <h2 className="text-3xl font-bold text-center mb-8 
        text-white drop-shadow-md">
        Sign In
      </h2>

      <div className="space-y-6">

        {/* Input Group */}
        <div className="space-y-2">
          <Input
            label={'Email'}
            type='text'
            placeholder='you@mail.com'
            onChange={(e) =>

              setEmail(e.target.value)}
          />
        </div>

        {/* Password */}
        <div className="space-y-2">
          <Input
            label={'Password'}
            type='password'
            placeholder='*****'
            onChange={(e) => setPassword(e.target.value)}
          />
        </div>

        {/* Button */}
        <button
          onClick={handleLogin}
          disabled={loading}
          className="mt-2 w-full py-3 rounded-xl font-semibold text-white 
            bg-gradient-to-r from-fuchsia-600 to-pink-500
            hover:from-fuchsia-700 hover:to-pink-600 
            transition-all shadow-lg hover:shadow-xl disabled:opacity-50"
        >
          {loading ? "Signing in..." : "Sign In"}
        </button>

        {/* Register */}
        <p className="text-center text-sm text-white/70">
          Don't have an account?{" "}
          <a
            href="/register"
            className="text-pink-400 hover:text-pink-300 underline underline-offset-2"
          >
            Register
          </a>
        </p>
      </div>
    </div>
  );
}
