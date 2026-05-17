export default function EmployerPortal() {
  return (
    <div className="space-y-8 text-white">

      {/* HEADER */}

      <div>

        <h1 className="text-5xl font-black bg-gradient-to-r from-orange-400 to-red-500 bg-clip-text text-transparent">
          Employer Portal
        </h1>

        <p className="text-gray-400 mt-3 text-lg">
          Hiring, Interviews & Workforce Analytics
        </p>

      </div>

      {/* STATS */}

      <div className="grid grid-cols-4 gap-6">

        <div className="bg-[#111827] border border-orange-500/10 rounded-3xl p-6">

          <p className="text-gray-400">
            Open Positions
          </p>

          <h2 className="text-5xl font-black text-orange-400 mt-4">
            48
          </h2>

        </div>

        <div className="bg-[#111827] border border-green-500/10 rounded-3xl p-6">

          <p className="text-gray-400">
            Active Interviews
          </p>

          <h2 className="text-5xl font-black text-green-400 mt-4">
            22
          </h2>

        </div>

        <div className="bg-[#111827] border border-cyan-500/10 rounded-3xl p-6">

          <p className="text-gray-400">
            AI Hiring Score
          </p>

          <h2 className="text-5xl font-black text-cyan-400 mt-4">
            91%
          </h2>

        </div>

        <div className="bg-[#111827] border border-pink-500/10 rounded-3xl p-6">

          <p className="text-gray-400">
            Monthly Hiring Spend
          </p>

          <h2 className="text-5xl font-black text-pink-400 mt-4">
            $124K
          </h2>

        </div>

      </div>

      {/* AI SECTION */}

      <div className="bg-gradient-to-r from-orange-500/10 to-red-500/10 border border-orange-500/10 rounded-3xl p-8">

        <h2 className="text-3xl font-black text-orange-400">
          AI Hiring Recommendations
        </h2>

        <p className="text-gray-400 mt-4">
          AI-generated hiring insights, candidate recommendations,
          workforce planning & hiring optimization.
        </p>

      </div>

      {/* JOBS TABLE */}

      <div className="bg-[#111827] border border-white/5 rounded-3xl p-8">

        <h2 className="text-3xl font-black text-cyan-400 mb-8">
          Open Job Positions
        </h2>

        <div className="space-y-4">

          <div className="grid grid-cols-4 bg-white/5 p-5 rounded-2xl">

            <div>
              <p className="text-white font-semibold">
                Senior React Developer
              </p>
            </div>

            <div className="text-gray-400">
              Austin, TX
            </div>

            <div className="text-cyan-400">
              18 Applicants
            </div>

            <div className="text-green-400 font-bold">
              ACTIVE
            </div>

          </div>

          <div className="grid grid-cols-4 bg-white/5 p-5 rounded-2xl">

            <div>
              <p className="text-white font-semibold">
                AI Engineer
              </p>
            </div>

            <div className="text-gray-400">
              Remote
            </div>

            <div className="text-cyan-400">
              24 Applicants
            </div>

            <div className="text-green-400 font-bold">
              ACTIVE
            </div>

          </div>

        </div>

      </div>

    </div>
  );
}