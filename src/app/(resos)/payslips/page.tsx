"use client";

import jsPDF from "jspdf";
import { useState } from "react";

export default function PayslipPage() {
  const [name, setName] = useState("");
  const [role, setRole] = useState("");
  const [salary, setSalary] = useState("");
  const [bonus, setBonus] = useState("");
  const [deductions, setDeductions] = useState("");

  function generatePayslip() {
    const doc = new jsPDF();

    const total =
      Number(salary) +
      Number(bonus || 0) -
      Number(deductions || 0);

    doc.setFontSize(24);
    doc.text("RRESOLVE EXPERT SOLUTIONS", 20, 20);

    doc.setFontSize(18);
    doc.text("Official Payslip", 20, 40);

    doc.setFontSize(12);

    doc.text(`Employee: ${name}`, 20, 70);
    doc.text(`Role: ${role}`, 20, 85);

    doc.text(`Base Salary: $${salary}`, 20, 105);
    doc.text(`Bonus: $${bonus}`, 20, 120);
    doc.text(`Deductions: $${deductions}`, 20, 135);

    doc.setFontSize(18);
    doc.text(`Net Salary: $${total}`, 20, 165);

    doc.save(`${name}-payslip.pdf`);
  }

  return (
    <div className="space-y-8">

      <div>
        <h1 className="text-5xl font-bold text-green-400">
          Payslip Generator
        </h1>

        <p className="text-gray-400 mt-2">
          Generate downloadable employee payslips
        </p>
      </div>

      <div className="bg-[#111827] border border-green-500/20 rounded-3xl p-8 max-w-3xl">

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

          <input
            type="text"
            placeholder="Employee Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="bg-[#1f2937] border border-gray-700 rounded-xl p-4"
          />

          <input
            type="text"
            placeholder="Role"
            value={role}
            onChange={(e) => setRole(e.target.value)}
            className="bg-[#1f2937] border border-gray-700 rounded-xl p-4"
          />

          <input
            type="number"
            placeholder="Base Salary"
            value={salary}
            onChange={(e) => setSalary(e.target.value)}
            className="bg-[#1f2937] border border-gray-700 rounded-xl p-4"
          />

          <input
            type="number"
            placeholder="Bonus"
            value={bonus}
            onChange={(e) => setBonus(e.target.value)}
            className="bg-[#1f2937] border border-gray-700 rounded-xl p-4"
          />

        </div>

        <input
          type="number"
          placeholder="Deductions"
          value={deductions}
          onChange={(e) => setDeductions(e.target.value)}
          className="bg-[#1f2937] border border-gray-700 rounded-xl p-4 w-full mt-6"
        />

        <button
          onClick={generatePayslip}
          className="mt-8 bg-green-500 hover:bg-green-400 transition px-8 py-4 rounded-2xl text-lg font-bold"
        >
          Generate Payslip PDF
        </button>

      </div>

    </div>
  );
}