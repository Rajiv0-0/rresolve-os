"use client";

import Link from "next/link";

import {
  LayoutDashboard,
  Users,
  UserCheck,
  Briefcase,
  Building2,
  GraduationCap,
  Wallet,
  CalendarCheck,
  ClipboardList,
  BarChart3,
  Brain,
  FileText,
  ShieldCheck,
  Settings,
  UserRoundSearch,
} from "lucide-react";

import { useEffect, useState } from "react";

import { authClient } from "../src/lib/auth";
import { getUserRole } from "../src/lib/roles";

export default function Sidebar() {
  const [role, setRole] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadRole() {
      const {
        data: { user },
      } = await authClient.auth.getUser();

      if (user?.email) {
        const userRole = await getUserRole(user.email);
        setRole(userRole || "");
      }

      setLoading(false);
    }

    loadRole();
  }, []);

  if (loading) {
    return (
      <div className="w-72 min-h-screen bg-gradient-to-b from-[#071120] to-[#050816]" />
    );
  }

  return (
    <div className="w-72 min-h-screen bg-gradient-to-b from-[#071120] to-[#050816] border-r border-cyan-500/10 p-6 flex flex-col overflow-y-auto">

      {/* HEADER */}
      <div className="mb-10">

        <h1 className="text-5xl font-black bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
          RES OS
        </h1>

        <p className="text-gray-400 mt-2 text-sm">
          Workforce Training & Placement Platform
        </p>

      </div>

      {/* MENU */}
      <div className="space-y-3 flex-1">

        <Link href="/dashboard">
          <div className="flex items-center gap-4 px-5 py-4 rounded-2xl bg-white/5 hover:bg-cyan-500/10 border border-cyan-500/10 transition-all cursor-pointer">

            <LayoutDashboard className="text-cyan-400" size={22} />

            <span className="text-white font-medium">
              Dashboard
            </span>

          </div>
        </Link>

        <Link href="/candidates">
          <div className="flex items-center gap-4 px-5 py-4 rounded-2xl bg-white/5 hover:bg-cyan-500/10 border border-cyan-500/10 transition-all cursor-pointer">

            <Users className="text-cyan-400" size={22} />

            <span className="text-white font-medium">
              Candidates
            </span>

          </div>
        </Link>

        <Link href="/employees">
          <div className="flex items-center gap-4 px-5 py-4 rounded-2xl bg-white/5 hover:bg-pink-500/10 border border-pink-500/10 transition-all cursor-pointer">

            <UserCheck className="text-pink-400" size={22} />

            <span className="text-white font-medium">
              Employees
            </span>

          </div>
        </Link>

        <Link href="/placements">
          <div className="flex items-center gap-4 px-5 py-4 rounded-2xl bg-white/5 hover:bg-green-500/10 border border-green-500/10 transition-all cursor-pointer">

            <Briefcase className="text-green-400" size={22} />

            <span className="text-white font-medium">
              Placements
            </span>

          </div>
        </Link>

        {/* RECRUITER PORTAL */}

        <Link href="/recruiter">
          <div className="flex items-center gap-4 px-5 py-4 rounded-2xl bg-white/5 hover:bg-cyan-500/10 border border-cyan-500/10 transition-all cursor-pointer">

            <UserRoundSearch className="text-cyan-400" size={22} />

            <span className="text-white font-medium">
              Recruiter Portal
            </span>

          </div>
        </Link>

        {/* EMPLOYER PORTAL */}

        <Link href="/employer">
          <div className="flex items-center gap-4 px-5 py-4 rounded-2xl bg-white/5 hover:bg-orange-500/10 border border-orange-500/10 transition-all cursor-pointer">

            <Building2 className="text-orange-400" size={22} />

            <span className="text-white font-medium">
              Employer Portal
            </span>

          </div>
        </Link>

        <Link href="/courses">
          <div className="flex items-center gap-4 px-5 py-4 rounded-2xl bg-white/5 hover:bg-violet-500/10 border border-violet-500/10 transition-all cursor-pointer">

            <GraduationCap className="text-violet-400" size={22} />

            <span className="text-white font-medium">
              Courses
            </span>

          </div>
        </Link>

        {(role === "admin" || role === "hr") && (
          <Link href="/hr-payroll">
            <div className="flex items-center gap-4 px-5 py-4 rounded-2xl bg-white/5 hover:bg-emerald-500/10 border border-emerald-500/10 transition-all cursor-pointer">

              <Wallet className="text-emerald-400" size={22} />

              <span className="text-white font-medium">
                HR & Payroll
              </span>

            </div>
          </Link>
        )}

        {(role === "admin" || role === "hr") && (
          <Link href="/attendance">
            <div className="flex items-center gap-4 px-5 py-4 rounded-2xl bg-white/5 hover:bg-yellow-500/10 border border-yellow-500/10 transition-all cursor-pointer">

              <CalendarCheck className="text-yellow-400" size={22} />

              <span className="text-white font-medium">
                Attendance
              </span>

            </div>
          </Link>
        )}

        {(role === "admin" || role === "hr") && (
          <Link href="/leave-management">
            <div className="flex items-center gap-4 px-5 py-4 rounded-2xl bg-white/5 hover:bg-red-500/10 border border-red-500/10 transition-all cursor-pointer">

              <ClipboardList className="text-red-400" size={22} />

              <span className="text-white font-medium">
                Leave Management
              </span>

            </div>
          </Link>
        )}

        <Link href="/analytics">
          <div className="flex items-center gap-4 px-5 py-4 rounded-2xl bg-white/5 hover:bg-sky-500/10 border border-sky-500/10 transition-all cursor-pointer">

            <BarChart3 className="text-sky-400" size={22} />

            <span className="text-white font-medium">
              Analytics
            </span>

          </div>
        </Link>

        <Link href="/ai-center">
          <div className="flex items-center gap-4 px-5 py-4 rounded-2xl bg-white/5 hover:bg-fuchsia-500/10 border border-fuchsia-500/10 transition-all cursor-pointer">

            <Brain className="text-fuchsia-400" size={22} />

            <span className="text-white font-medium">
              AI Center
            </span>

          </div>
        </Link>

        <Link href="/documents">
          <div className="flex items-center gap-4 px-5 py-4 rounded-2xl bg-white/5 hover:bg-cyan-500/10 border border-cyan-500/10 transition-all cursor-pointer">

            <FileText className="text-cyan-300" size={22} />

            <span className="text-white font-medium">
              Documents
            </span>

          </div>
        </Link>

        {role === "admin" && (
          <Link href="/security">
            <div className="flex items-center gap-4 px-5 py-4 rounded-2xl bg-white/5 hover:bg-red-500/10 border border-red-500/10 transition-all cursor-pointer">

              <ShieldCheck className="text-red-400" size={22} />

              <span className="text-white font-medium">
                Security
              </span>

            </div>
          </Link>
        )}

        {role === "admin" && (
          <Link href="/settings">
            <div className="flex items-center gap-4 px-5 py-4 rounded-2xl bg-white/5 hover:bg-gray-500/10 border border-gray-500/10 transition-all cursor-pointer">

              <Settings className="text-gray-300" size={22} />

              <span className="text-white font-medium">
                Settings
              </span>

            </div>
          </Link>
        )}

      </div>

      {/* FOOTER */}
      <div className="mt-8 p-5 rounded-3xl bg-gradient-to-r from-cyan-500/20 to-blue-500/20 border border-cyan-500/10">

        <p className="text-cyan-300 font-semibold">
          Enterprise Security Enabled
        </p>

        <p className="text-gray-400 text-sm mt-2">
          Role-Based Access Control Active
        </p>

      </div>

    </div>
  );
}