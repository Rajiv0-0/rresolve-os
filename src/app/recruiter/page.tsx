export default function RecruiterPortal() {
  return (
    <div className="space-y-8">

      {/* HEADER */}

      <div>

        <h1 className="text-5xl font-black bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
          Recruiter Portal
        </h1>

        <p className="text-gray-400 mt-3 text-lg">
          AI-Powered Recruiting & Candidate Placement Engine
        </p>

      </div>

      {/* TOP STATS */}

      <div className="grid grid-cols-4 gap-6">

        <div className="bg-white/5 border border-cyan-500/10 rounded-3xl p-6">

          <p className="text-gray-400">
            Active Candidates
          </p>

          <h2 className="text-5xl font-black text-cyan-400 mt-4">
            284
          </h2>

        </div>

        <div className="bg-white/5 border border-green-500/10 rounded-3xl p-6">

          <p className="text-gray-400">
            Placements This Month
          </p>

          <h2 className="text-5xl font-black text-green-400 mt-4">
            32
          </h2>

        </div>

        <div className="bg-white/5 border border-pink-500/10 rounded-3xl p-6">

          <p className="text-gray-400">
            Recruiter Revenue
          </p>

          <h2 className="text-5xl font-black text-pink-400 mt-4">
            $82K
          </h2>

        </div>

        <div className="bg-white/5 border border-orange-500/10 rounded-3xl p-6">

          <p className="text-gray-400">
            AI Match Accuracy
          </p>

          <h2 className="text-5xl font-black text-orange-400 mt-4">
            94%
          </h2>

        </div>

      </div>

      {/* PIPELINE */}

      <div className="grid grid-cols-4 gap-6">

        <div className="bg-[#0B1220] border border-cyan-500/10 rounded-3xl p-6">

          <h2 className="text-2xl font-bold text-cyan-400 mb-6">
            Sourced
          </h2>

          <div className="space-y-4">

            <div className="bg-white/5 p-4 rounded-2xl">
              Sarah Johnson
            </div>

            <div className="bg-white/5 p-4 rounded-2xl">
              Michael Lee
            </div>

          </div>

        </div>

        <div className="bg-[#0B1220] border border-yellow-500/10 rounded-3xl p-6">

          <h2 className="text-2xl font-bold text-yellow-400 mb-6">
            Screening
          </h2>

          <div className="space-y-4">

            <div className="bg-white/5 p-4 rounded-2xl">
              David Chen
            </div>

            <div className="bg-white/5 p-4 rounded-2xl">
              Emily Watson
            </div>

          </div>

        </div>

        <div className="bg-[#0B1220] border border-pink-500/10 rounded-3xl p-6">

          <h2 className="text-2xl font-bold text-pink-400 mb-6">
            Interviews
          </h2>

          <div className="space-y-4">

            <div className="bg-white/5 p-4 rounded-2xl">
              Alex Brown
            </div>

            <div className="bg-white/5 p-4 rounded-2xl">
              Sophia Kim
            </div>

          </div>

        </div>

        <div className="bg-[#0B1220] border border-green-500/10 rounded-3xl p-6">

          <h2 className="text-2xl font-bold text-green-400 mb-6">
            Placed
          </h2>

          <div className="space-y-4">

            <div className="bg-white/5 p-4 rounded-2xl">
              John Smith
            </div>

            <div className="bg-white/5 p-4 rounded-2xl">
              Olivia Garcia
            </div>

          </div>

        </div>

      </div>

      {/* AI MATCHING */}

      <div className="grid grid-cols-2 gap-6">

        <div className="bg-gradient-to-r from-cyan-500/10 to-blue-500/10 border border-cyan-500/10 rounded-3xl p-8">

          <h2 className="text-3xl font-black text-cyan-400">
            AI Candidate Matching
          </h2>

          <p className="text-gray-400 mt-3">
            AI recommends the best-fit candidates for open employer roles.
          </p>

          <div className="mt-8 space-y-4">

            <div className="bg-white/5 p-5 rounded-2xl flex justify-between">

              <div>
                <p className="text-white font-semibold">
                  Sarah Johnson
                </p>

                <p className="text-gray-400 text-sm">
                  React • Node • AWS
                </p>
              </div>

              <div className="text-green-400 font-bold">
                96% Match
              </div>

            </div>

            <div className="bg-white/5 p-5 rounded-2xl flex justify-between">

              <div>
                <p className="text-white font-semibold">
                  David Chen
                </p>

                <p className="text-gray-400 text-sm">
                  Python • AI • SQL
                </p>
              </div>

              <div className="text-cyan-400 font-bold">
                92% Match
              </div>

            </div>

          </div>

        </div>

        {/* LEADERBOARD */}

        <div className="bg-gradient-to-r from-pink-500/10 to-orange-500/10 border border-pink-500/10 rounded-3xl p-8">

          <h2 className="text-3xl font-black text-pink-400">
            Recruiter Leaderboard
          </h2>

          <p className="text-gray-400 mt-3">
            Top performing recruiters this quarter.
          </p>

          <div className="mt-8 space-y-5">

            <div className="flex justify-between bg-white/5 p-5 rounded-2xl">

              <div>
                <p className="text-white font-semibold">
                  Jennifer Adams
                </p>

                <p className="text-gray-400 text-sm">
                  18 placements
                </p>
              </div>

              <div className="text-green-400 font-bold">
                $42K
              </div>

            </div>

            <div className="flex justify-between bg-white/5 p-5 rounded-2xl">

              <div>
                <p className="text-white font-semibold">
                  Ryan Mitchell
                </p>

                <p className="text-gray-400 text-sm">
                  14 placements
                </p>
              </div>

              <div className="text-cyan-400 font-bold">
                $35K
              </div>

            </div>

          </div>

        </div>

      </div>

    </div>
  );
}