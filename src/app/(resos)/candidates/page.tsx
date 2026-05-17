"use client";

import { useEffect, useState } from "react";
import { supabase } from "../../../lib/supabase";

export default function CandidatesPage() {
  const [candidates, setCandidates] = useState<any[]>([]);

  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [course, setCourse] = useState("");

  async function fetchCandidates() {
    const { data } = await supabase
      .from("candidates")
      .select("*")
      .order("created_at", { ascending: false });

    if (data) {
      setCandidates(data);
    }
  }

  useEffect(() => {
    fetchCandidates();
  }, []);

  async function saveCandidate() {
    if (!fullName || !email || !course) {
      alert("Please fill all fields");
      return;
    }

    const { error } = await supabase.from("candidates").insert([
      {
        full_name: fullName,
        email: email,
        course: course,
        progress: 0,
        placement_status: "Training",
      },
    ]);

    if (error) {
      alert(error.message);
    } else {
      setFullName("");
      setEmail("");
      setCourse("");

      fetchCandidates();
    }
  }

  return (
    <div className="min-h-screen bg-[#0f172a] text-white p-10">
      <h1 className="text-5xl font-bold text-cyan-400 mb-10">
        Candidates Management
      </h1>

      <div className="bg-black/30 border border-white/10 rounded-3xl p-8 mb-10">
        <h2 className="text-3xl font-bold mb-6">
          Add Candidate
        </h2>

        <div className="grid grid-cols-3 gap-4">
          <input
            className="bg-white/10 rounded-xl p-4"
            placeholder="Full Name"
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
          />

          <input
            className="bg-white/10 rounded-xl p-4"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />

          <input
            className="bg-white/10 rounded-xl p-4"
            placeholder="Course"
            value={course}
            onChange={(e) => setCourse(e.target.value)}
          />
        </div>

        <button
          onClick={saveCandidate}
          className="mt-6 bg-cyan-500 hover:bg-cyan-400 px-8 py-4 rounded-xl font-bold"
        >
          Save Candidate
        </button>
      </div>

      <div className="bg-black/30 border border-white/10 rounded-3xl p-8">
        <h2 className="text-3xl font-bold mb-6">
          Candidates Database
        </h2>

        <table className="w-full">
          <thead>
            <tr className="text-left text-zinc-400 border-b border-white/10">
              <th className="pb-4">Name</th>
              <th className="pb-4">Email</th>
              <th className="pb-4">Course</th>
              <th className="pb-4">Progress</th>
              <th className="pb-4">Status</th>
            </tr>
          </thead>

          <tbody>
            {candidates.map((candidate) => (
              <tr
                key={candidate.id}
                className="border-b border-white/5"
              >
                <td className="py-4">
                  {candidate.full_name}
                </td>

                <td className="py-4">
                  {candidate.email}
                </td>

                <td className="py-4">
                  {candidate.course}
                </td>

                <td className="py-4">
                  {candidate.progress}%
                </td>

                <td className="py-4">
                  {candidate.placement_status}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}