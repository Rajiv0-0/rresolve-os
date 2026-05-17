"use client";

import { useState } from "react";

export default function DocumentsPage() {
  const [documents] = useState([
    {
      name: "Rahul Sharma Resume.pdf",
      type: "Candidate Resume",
      status: "Uploaded",
    },
    {
      name: "Emma Offer Letter.pdf",
      type: "Offer Letter",
      status: "Generated",
    },
    {
      name: "Payroll_Report_March.xlsx",
      type: "Payroll Report",
      status: "Secured",
    },
  ]);

  return (
    <div className="min-h-screen bg-[#0f172a] text-white p-10">
      <h1 className="text-5xl font-bold text-orange-400 mb-10">
        Document Center
      </h1>

      <div className="bg-black/30 border border-white/10 rounded-3xl p-8 mb-10">
        <h2 className="text-3xl font-bold mb-6">
          Upload Documents
        </h2>

        <div className="border-2 border-dashed border-orange-400/40 rounded-3xl p-16 text-center">
          <p className="text-2xl font-semibold text-orange-300">
            Drag & Drop Files Here
          </p>

          <p className="text-zinc-400 mt-4">
            Resumes, Contracts, Offer Letters, Payroll Reports
          </p>

          <button className="mt-8 bg-orange-500 hover:bg-orange-400 px-8 py-4 rounded-2xl font-bold">
            Choose Files
          </button>
        </div>
      </div>

      <div className="bg-black/30 border border-white/10 rounded-3xl p-8">
        <h2 className="text-3xl font-bold mb-6">
          Stored Documents
        </h2>

        <div className="space-y-4">
          {documents.map((doc, index) => (
            <div
              key={index}
              className="bg-white/5 border border-white/10 rounded-2xl p-6 flex justify-between items-center"
            >
              <div>
                <h3 className="text-xl font-semibold">
                  {doc.name}
                </h3>

                <p className="text-zinc-400 mt-2">
                  {doc.type}
                </p>
              </div>

              <span className="bg-green-500/20 text-green-400 px-4 py-2 rounded-xl">
                {doc.status}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}