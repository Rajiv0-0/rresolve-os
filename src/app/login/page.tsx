"use client";

import { useState } from "react";
import { authClient } from "../../lib/auth";
import { useRouter } from "next/navigation";

export default function LoginPage() {
  const router = useRouter();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  async function handleLogin() {
    const { error } = await authClient.auth.signInWithPassword({
      email,
      password,
    });

    if (error) {
      alert(error.message);
    } else {
      router.push("/dashboard");
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#050816]">

      <div className="w-full max-w-md bg-[#111827] p-10 rounded-3xl border border-cyan-500/10 shadow-2xl">

        <h1 className="text-5xl font-black bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent mb-3">
          RES OS
        </h1>

        <p className="text-gray-400 mb-8">
          Secure Workforce Platform Login
        </p>

        <div className="space-y-5">

          <input
            type="email"
            placeholder="Email"
            className="w-full p-4 rounded-2xl bg-white/5 border border-cyan-500/10 text-white outline-none"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />

          <input
            type="password"
            placeholder="Password"
            className="w-full p-4 rounded-2xl bg-white/5 border border-cyan-500/10 text-white outline-none"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />

          <button
            onClick={handleLogin}
            className="w-full p-4 rounded-2xl bg-gradient-to-r from-cyan-500 to-blue-600 text-white font-bold hover:scale-[1.02] transition-all"
          >
            Login
          </button>

        </div>

      </div>

    </div>
  );
}