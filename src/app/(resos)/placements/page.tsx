"use client";

import { useEffect, useState } from "react";
import { supabase } from "../../../lib/supabase";

export default function PlacementsPage() {
  const [placements, setPlacements] = useState<any[]>([]);

  const [candidateName, setCandidateName] = useState("");
  const [companyName, setCompanyName] = useState("");
  const [position, setPosition] = useState("");
  const [technology, setTechnology] = useState("");
  const [salary, setSalary] = useState("");

  async function fetchPlacements() {
    const { data } = await supabase
      .from("placements")
      .select("*")
      .order("created_at", { ascending: false });

    if (data) {
      setPlacements(data);
    }
  }

  useEffect(() => {
    fetchPlacements();
  }, []);

  async function savePlacement() {
    const { error } = await supabase
      .from("placements")
      .insert([
        {
          candidate_name: candidateName,
          company_name: companyName,
          position_offered: position,
          technology: technology,
          salary: salary,
          placement_status: "Placed",
        },
      ]);

    if (error) {
      alert(error.message);
    } else {
      setCandidateName("");
      setCompanyName("");
      setPosition("");
      setTechnology("");
      setSalary("");

      fetchPlacements();
    }
  }

  return (
    <div className="min-h-screen bg-[#0f172a] text-white p-10">
      <h1 className="text-5xl font-bold text-green-400 mb-10">
        Placements Engine
      </h1>

      <div className="bg-black/30 border border-white/10 rounded-3xl p-8 mb-10">
        <h2 className="text-3xl font-bold mb-6">
          Add Placement
        </h2>

        <div className="grid grid-cols-5 gap-4">
          <input
            className="bg-white/10 rounded-xl p-4"
            placeholder="Candidate"
            value={candidateName}
            onChange={(e) => setCandidateName(e.target.value)}
          />

          <input
            className="bg-white/10 rounded-xl p-4"
            placeholder="Company"
            value={companyName}
            onChange={(e) => setCompanyName(e.target.value)}
          />

          <input
            className="bg-white/10 rounded-xl p-4"
            placeholder="Position"
            value={position}
            onChange={(e) => setPosition(e.target.value)}
          />

          <input
            className="bg-white/10 rounded-xl p-4"
            placeholder="Technology"
            value={technology}
            onChange={(e) => setTechnology(e.target.value)}
          />

          <input
            className="bg-white/10 rounded-xl p-4"
            placeholder="Salary"
            value={salary}
            onChange={(e) => setSalary(e.target.value)}
          />
        </div>

        <button
          onClick={savePlacement}
          className="mt-6 bg-green-500 hover:bg-green-400 px-8 py-4 rounded-xl font-bold"
        >
          Save Placement
        </button>
      </div>

      <div className="bg-black/30 border border-white/10 rounded-3xl p-8">
        <h2 className="text-3xl font-bold mb-6">
          Placements Database
        </h2>

        <div className="overflow-auto">
          <table className="w-full">
            <thead>
              <tr className="text-left text-zinc-400 border-b border-white/10">
                <th className="pb-4">Candidate</th>
                <th className="pb-4">Company</th>
                <th className="pb-4">Position</th>
                <th className="pb-4">Technology</th>
                <th className="pb-4">Salary</th>
                <th className="pb-4">Status</th>
              </tr>
            </thead>

            <tbody>
              {placements.map((placement) => (
                <tr
                  key={placement.id}
                  className="border-b border-white/5"
                >
                  <td className="py-4">
                    {placement.candidate_name}
                  </td>

                  <td className="py-4">
                    {placement.company_name}
                  </td>

                  <td className="py-4">
                    {placement.position_offered}
                  </td>

                  <td className="py-4 text-cyan-400">
                    {placement.technology}
                  </td>

                  <td className="py-4">
                    {placement.salary}
                  </td>

                  <td className="py-4 text-green-400">
                    {placement.placement_status}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}