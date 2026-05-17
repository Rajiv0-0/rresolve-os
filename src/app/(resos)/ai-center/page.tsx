"use client";

const aiCandidates = [
  {
    name: "Rahul Sharma",
    score: 92,
    recommendation: "Strong AI/ML Placement Match",
    status: "High Potential",
  },
  {
    name: "Emma Rodriguez",
    score: 85,
    recommendation: "Cybersecurity Placement Ready",
    status: "Placement Ready",
  },
  {
    name: "David Kim",
    score: 74,
    recommendation: "Needs Additional Interview Prep",
    status: "Moderate Potential",
  },
];

export default function AICenterPage() {
  return (
    <div className="min-h-screen bg-[#0f172a] text-white p-10">
      {/* HEADER */}

      <div className="flex justify-between items-center mb-10">
        <div>
          <h1 className="text-5xl font-bold text-purple-400">
            AI Center
          </h1>

          <p className="text-zinc-400 mt-3 text-lg">
            Intelligent workforce automation & candidate analysis
          </p>
        </div>

        <button className="bg-gradient-to-r from-cyan-500 to-purple-500 px-8 py-4 rounded-2xl font-bold">
          Run AI Analysis
        </button>
      </div>

      {/* TOP AI METRICS */}

      <div className="grid grid-cols-4 gap-6 mb-10">
        <div className="bg-black/30 border border-white/10 rounded-3xl p-6">
          <h2 className="text-zinc-400 text-lg">
            AI Resume Scans
          </h2>

          <p className="text-5xl font-bold text-cyan-400 mt-4">
            1,284
          </p>
        </div>

        <div className="bg-black/30 border border-white/10 rounded-3xl p-6">
          <h2 className="text-zinc-400 text-lg">
            Placement Predictions
          </h2>

          <p className="text-5xl font-bold text-green-400 mt-4">
            324
          </p>
        </div>

        <div className="bg-black/30 border border-white/10 rounded-3xl p-6">
          <h2 className="text-zinc-400 text-lg">
            AI Matching Accuracy
          </h2>

          <p className="text-5xl font-bold text-pink-400 mt-4">
            94%
          </p>
        </div>

        <div className="bg-black/30 border border-white/10 rounded-3xl p-6">
          <h2 className="text-zinc-400 text-lg">
            Recruiter Automation
          </h2>

          <p className="text-5xl font-bold text-orange-400 mt-4">
            Active
          </p>
        </div>
      </div>

      {/* AI SEARCH */}

      <div className="bg-black/30 border border-white/10 rounded-3xl p-8 mb-10">
        <h2 className="text-3xl font-bold mb-6">
          AI Recruiter Assistant
        </h2>

        <div className="flex gap-4">
          <input
            placeholder="Search resumes, placements, technologies..."
            className="flex-1 bg-white/10 rounded-2xl p-5 outline-none border border-white/10"
          />

          <button className="bg-purple-500 hover:bg-purple-400 transition px-8 rounded-2xl font-bold">
            Analyze
          </button>
        </div>
      </div>

      {/* AI FEATURES */}

      <div className="grid grid-cols-3 gap-6 mb-10">
        <div className="bg-gradient-to-br from-cyan-500/20 to-cyan-900/20 border border-cyan-500/20 rounded-3xl p-8">
          <h2 className="text-2xl font-bold text-cyan-400 mb-4">
            Resume Intelligence
          </h2>

          <p className="text-zinc-300 leading-relaxed">
            AI analyzes resumes, extracts technologies,
            predicts placement readiness, and ranks candidates.
          </p>
        </div>

        <div className="bg-gradient-to-br from-purple-500/20 to-purple-900/20 border border-purple-500/20 rounded-3xl p-8">
          <h2 className="text-2xl font-bold text-purple-400 mb-4">
            Recruiter Copilot
          </h2>

          <p className="text-zinc-300 leading-relaxed">
            AI assists recruiters with candidate matching,
            interview preparation, and company recommendations.
          </p>
        </div>

        <div className="bg-gradient-to-br from-green-500/20 to-green-900/20 border border-green-500/20 rounded-3xl p-8">
          <h2 className="text-2xl font-bold text-green-400 mb-4">
            Placement Prediction
          </h2>

          <p className="text-zinc-300 leading-relaxed">
            Predicts candidate placement probability using
            training progress, resume quality, and interview readiness.
          </p>
        </div>
      </div>

      {/* AI CANDIDATE SCORING */}

      <div className="bg-black/30 border border-white/10 rounded-3xl p-8">
        <h2 className="text-3xl font-bold mb-8">
          AI Candidate Scoring
        </h2>

        <div className="space-y-6">
          {aiCandidates.map((candidate, index) => (
            <div
              key={index}
              className="bg-white/5 border border-white/10 rounded-3xl p-6"
            >
              <div className="flex justify-between items-center">
                <div>
                  <h3 className="text-2xl font-bold">
                    {candidate.name}
                  </h3>

                  <p className="text-zinc-400 mt-2">
                    {candidate.recommendation}
                  </p>
                </div>

                <div className="text-right">
                  <p className="text-5xl font-bold text-cyan-400">
                    {candidate.score}
                  </p>

                  <p className="text-green-400 mt-2">
                    {candidate.status}
                  </p>
                </div>
              </div>

              <div className="w-full bg-white/10 rounded-full h-4 mt-6">
                <div
                  className="bg-gradient-to-r from-cyan-400 to-purple-500 h-4 rounded-full"
                  style={{ width: `${candidate.score}%` }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}