"use client";

import {
  Users,
  Briefcase,
  DollarSign,
  UserCheck,
} from "lucide-react";

export default function DashboardPage() {
  return (
    <div className="space-y-8">

      <div>
        <h1 className="text-5xl font-bold bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
          RES OS
        </h1>

        <p className="text-gray-400 mt-2 text-lg">
          Workforce Training & Placement Platform
        </p>
      </div>

      <div className="bg-gradient-to-r from-orange-500 to-red-500 p-6 rounded-3xl shadow-2xl">
        <div className="flex items-center gap-4">

          <div className="bg-white/20 p-3 rounded-2xl">
            <Briefcase size={32} />
          </div>

          <div>
            <h2 className="text-2xl font-bold">
              Internal Company Access Only
            </h2>

            <p className="text-white/90 mt-1">
              This platform is designed for internal operations,
              employee management, payroll tracking,
              candidate workflows & recruiter coordination.
            </p>
          </div>

        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">

        <div className="bg-[#111827] border border-cyan-500/20 rounded-3xl p-6 shadow-xl">
          <div className="flex items-center justify-between">

            <div>
              <p className="text-gray-400">
                Active Candidates
              </p>

              <h2 className="text-5xl font-bold mt-3 text-cyan-400">
                1,248
              </h2>
            </div>

            <div className="bg-cyan-500/20 p-4 rounded-2xl">
              <Users className="text-cyan-400" size={34} />
            </div>

          </div>
        </div>

        <div className="bg-[#111827] border border-pink-500/20 rounded-3xl p-6 shadow-xl">
          <div className="flex items-center justify-between">

            <div>
              <p className="text-gray-400">
                Employees
              </p>

              <h2 className="text-5xl font-bold mt-3 text-pink-400">
                42
              </h2>
            </div>

            <div className="bg-pink-500/20 p-4 rounded-2xl">
              <UserCheck className="text-pink-400" size={34} />
            </div>

          </div>
        </div>

        <div className="bg-[#111827] border border-green-500/20 rounded-3xl p-6 shadow-xl">
          <div className="flex items-center justify-between">

            <div>
              <p className="text-gray-400">
                Placements
              </p>

              <h2 className="text-5xl font-bold mt-3 text-green-400">
                318
              </h2>
            </div>

            <div className="bg-green-500/20 p-4 rounded-2xl">
              <Briefcase className="text-green-400" size={34} />
            </div>

          </div>
        </div>

        <div className="bg-[#111827] border border-orange-500/20 rounded-3xl p-6 shadow-xl">
          <div className="flex items-center justify-between">

            <div>
              <p className="text-gray-400">
                Revenue
              </p>

              <h2 className="text-5xl font-bold mt-3 text-orange-400">
                $184K
              </h2>
            </div>

            <div className="bg-orange-500/20 p-4 rounded-2xl">
              <DollarSign className="text-orange-400" size={34} />
            </div>

          </div>
        </div>

      </div>

    </div>
  );
}