"use client";

import {
  Users,
  Briefcase,
  FileText,
  ShieldCheck,
  Bell,
  DollarSign,
  Search,
  Upload,
  ClipboardList,
  UserCheck,
  BrainCircuit,
} from "lucide-react";

const jobs = [
  "Senior React Developer",
  "AI Engineer",
  "Cloud Architect",
  "DevOps Engineer",
  "Cybersecurity Analyst",
  "Data Engineer",
  "Java Full Stack Developer",
  "Business Analyst",
  "SAP Consultant",
  "Technical Recruiter",
];

export default function DashboardPage() {
  return (
    <div className="min-h-screen bg-[#071018] text-white">
      {/* TOPBAR */}
      <div className="flex items-center justify-between border-b border-[#1d2c3d] px-8 py-5">
        <div>
          <h1 className="text-3xl font-bold tracking-wide text-cyan-400">
            RES OS
          </h1>
          <p className="text-sm text-gray-400">
            Workforce Management & Recruitment Platform
          </p>
        </div>

        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2 rounded-xl bg-[#0f1b27] px-4 py-3 border border-[#203040]">
            <Search size={18} className="text-cyan-400" />
            <input
              placeholder="Search candidates, employees, documents..."
              className="bg-transparent outline-none text-sm w-[260px]"
            />
          </div>

          <Bell className="text-orange-400" />
        </div>
      </div>

      {/* MAIN */}
      <div className="p-8">
        {/* HERO */}
        <div className="rounded-3xl bg-gradient-to-r from-cyan-600 to-blue-700 p-8 shadow-2xl">
          <h2 className="text-4xl font-bold mb-3">
            Internal Operations Dashboard
          </h2>

          <p className="text-lg text-cyan-100 max-w-3xl">
            Unified platform for recruiter workflows, candidate management,
            payroll operations, compliance tracking, employer relations,
            onboarding, and enterprise document management.
          </p>
        </div>

        {/* KPI CARDS */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6 mt-8">
          <Card
            title="Active Candidates"
            value="1,248"
            icon={<Users />}
            color="cyan"
          />

          <Card
            title="Open Positions"
            value="42"
            icon={<Briefcase />}
            color="emerald"
          />

          <Card
            title="Documents Uploaded"
            value="3,918"
            icon={<FileText />}
            color="orange"
          />

          <Card
            title="Monthly Revenue"
            value="$184K"
            icon={<DollarSign />}
            color="violet"
          />
        </div>

        {/* GRID */}
        <div className="grid grid-cols-1 xl:grid-cols-3 gap-6 mt-8">
          {/* LEFT */}
          <div className="xl:col-span-2 space-y-6">
            {/* JOB OPENINGS */}
            <div className="rounded-3xl border border-[#1d2c3d] bg-[#0d1722] p-6">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-2xl font-semibold text-cyan-400">
                  Employer Job Openings
                </h3>

                <button className="rounded-xl bg-cyan-500 px-4 py-2 text-sm font-semibold hover:bg-cyan-400 transition">
                  + Add Opening
                </button>
              </div>

              <div className="space-y-4">
                {jobs.map((job, i) => (
                  <div
                    key={i}
                    className="rounded-2xl border border-[#203040] bg-[#111c28] p-5 hover:border-cyan-500 transition"
                  >
                    <div className="flex justify-between items-center">
                      <div>
                        <h4 className="text-lg font-semibold">{job}</h4>

                        <p className="text-gray-400 text-sm mt-1">
                          Austin, TX • Full Time • Remote Hybrid
                        </p>
                      </div>

                      <div className="text-right">
                        <div className="text-emerald-400 font-semibold">
                          AI Match: 91%
                        </div>

                        <div className="text-sm text-gray-400">
                          18 Applicants
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* DOCUMENT CENTER */}
            <div className="rounded-3xl border border-[#1d2c3d] bg-[#0d1722] p-6">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-2xl font-semibold text-orange-400">
                  Internal Document Vault
                </h3>

                <button className="rounded-xl bg-orange-500 px-4 py-2 text-sm font-semibold hover:bg-orange-400 transition flex items-center gap-2">
                  <Upload size={16} />
                  Upload
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <VaultCard
                  title="Employee Documents"
                  count="1,842 Files"
                />

                <VaultCard
                  title="Candidate Documents"
                  count="2,076 Files"
                />

                <VaultCard
                  title="Payroll Documents"
                  count="480 Files"
                />

                <VaultCard
                  title="Compliance Records"
                  count="236 Files"
                />
              </div>
            </div>
          </div>

          {/* RIGHT */}
          <div className="space-y-6">
            {/* TASKS */}
            <div className="rounded-3xl border border-[#1d2c3d] bg-[#0d1722] p-6">
              <div className="flex items-center gap-3 mb-5">
                <ClipboardList className="text-emerald-400" />

                <h3 className="text-2xl font-semibold text-emerald-400">
                  Operations Tasks
                </h3>
              </div>

              <div className="space-y-4">
                <Task
                  task="Verify onboarding documents"
                  status="Pending"
                />

                <Task
                  task="Payroll approval for contractors"
                  status="In Progress"
                />

                <Task
                  task="AI screening review"
                  status="Completed"
                />

                <Task
                  task="Employer compliance review"
                  status="Pending"
                />
              </div>
            </div>

            {/* AI CENTER */}
            <div className="rounded-3xl border border-[#1d2c3d] bg-[#0d1722] p-6">
              <div className="flex items-center gap-3 mb-5">
                <BrainCircuit className="text-violet-400" />

                <h3 className="text-2xl font-semibold text-violet-400">
                  AI Workflow Center
                </h3>
              </div>

              <div className="space-y-4">
                <AIBox title="Resume Scoring" />
                <AIBox title="Candidate Matching" />
                <AIBox title="Duplicate Detection" />
                <AIBox title="Recruiter Analytics" />
              </div>
            </div>

            {/* ALERTS */}
            <div className="rounded-3xl border border-[#1d2c3d] bg-[#0d1722] p-6">
              <div className="flex items-center gap-3 mb-5">
                <ShieldCheck className="text-red-400" />

                <h3 className="text-2xl font-semibold text-red-400">
                  Compliance Alerts
                </h3>
              </div>

              <div className="space-y-3 text-sm">
                <Alert text="12 passports expiring in 30 days" />
                <Alert text="8 missing payroll documents" />
                <Alert text="5 pending compliance reviews" />
                <Alert text="3 onboarding approvals pending" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function Card({ title, value, icon, color }: any) {
  const colors: any = {
    cyan: "from-cyan-500 to-cyan-700",
    emerald: "from-emerald-500 to-emerald-700",
    orange: "from-orange-500 to-orange-700",
    violet: "from-violet-500 to-violet-700",
  };

  return (
    <div
      className={`rounded-3xl bg-gradient-to-br ${colors[color]} p-6 shadow-xl`}
    >
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm opacity-90">{title}</p>

          <h2 className="text-4xl font-bold mt-2">{value}</h2>
        </div>

        <div className="opacity-90">{icon}</div>
      </div>
    </div>
  );
}

function VaultCard({ title, count }: any) {
  return (
    <div className="rounded-2xl border border-[#203040] bg-[#111c28] p-5">
      <div className="flex items-center gap-3 mb-3">
        <FileText className="text-orange-400" />

        <h4 className="font-semibold">{title}</h4>
      </div>

      <p className="text-gray-400">{count}</p>
    </div>
  );
}

function Task({ task, status }: any) {
  return (
    <div className="rounded-2xl bg-[#111c28] border border-[#203040] p-4">
      <div className="flex justify-between">
        <span>{task}</span>

        <span className="text-cyan-400 text-sm">{status}</span>
      </div>
    </div>
  );
}

function AIBox({ title }: any) {
  return (
    <div className="rounded-2xl border border-[#203040] bg-[#111c28] p-4 flex items-center justify-between">
      <div className="flex items-center gap-3">
        <UserCheck className="text-violet-400" />

        <span>{title}</span>
      </div>

      <button className="text-sm bg-violet-500 px-3 py-1 rounded-lg hover:bg-violet-400 transition">
        Run
      </button>
    </div>
  );
}

function Alert({ text }: any) {
  return (
    <div className="rounded-xl bg-[#111c28] border border-[#203040] p-3">
      {text}
    </div>
  );
}