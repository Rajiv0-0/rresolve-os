"use client";

import { Bell, Search, LogOut } from "lucide-react";
import { authClient } from "../src/lib/auth";
import { useRouter } from "next/navigation";

export default function Topbar() {
  const router = useRouter();

  async function handleLogout() {
    await authClient.auth.signOut();
    router.push("/login");
  }

  return (
    <div className="h-24 bg-[#111827]/95 border-b border-cyan-500/10 flex items-center justify-between px-8 backdrop-blur-xl">

      <div>
        <h1 className="text-5xl font-black bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
          RES OS
        </h1>

        <p className="text-gray-400 mt-1">
          Workforce Training & Placement Platform
        </p>
      </div>

      <div className="flex items-center gap-6">

        <div className="relative">

          <Search
            className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500"
            size={18}
          />

          <input
            placeholder="Search..."
            className="bg-white/5 border border-cyan-500/10 rounded-2xl pl-12 pr-6 py-3 text-white outline-none w-72"
          />
        </div>

        <button className="w-12 h-12 rounded-2xl bg-white/5 border border-cyan-500/10 flex items-center justify-center text-gray-300">
          <Bell size={20} />
        </button>

        <button
          onClick={handleLogout}
          className="px-5 py-3 rounded-2xl bg-red-500 hover:bg-red-600 transition-all text-white font-semibold flex items-center gap-2"
        >
          <LogOut size={18} />
          Logout
        </button>

        <div className="w-12 h-12 rounded-full bg-gradient-to-r from-cyan-500 to-blue-600 flex items-center justify-center font-bold text-white">
          RG
        </div>

      </div>
    </div>
  );
}