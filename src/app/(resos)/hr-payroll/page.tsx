"use client";

import { useEffect, useState } from "react";
import { supabase } from "../../../lib/supabase";

export default function HRPayrollPage() {
  const [employees, setEmployees] = useState<any[]>([]);

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [role, setRole] = useState("");
  const [salary, setSalary] = useState("");

  async function loadEmployees() {
    const { data } = await supabase
      .from("payroll_records")
      .select("*")
      .order("created_at", { ascending: false });

    if (data) setEmployees(data);
  }

  useEffect(() => {
    loadEmployees();
  }, []);

  async function saveEmployee() {
    const { error } = await supabase.from("payroll_records").insert([
      {
        employee_name: name,
        company_email: email,
        role: role,
        base_salary: salary,
        payroll_month: "May 2026",
        payment_status: "Pending",
        bonus: 0,
        recruiter_commission: 0,
        deductions: 0,
      },
    ]);

    if (error) {
      alert(error.message);
    } else {
      alert("Payroll Record Saved");

      setName("");
      setEmail("");
      setRole("");
      setSalary("");

      loadEmployees();
    }
  }

  return (
    <div className="min-h-screen bg-[#0b1120] text-white p-10">
      <h1 className="text-5xl font-bold text-pink-400 mb-8">
        HR & Payroll Engine
      </h1>

      <div className="grid grid-cols-4 gap-6 mb-10">
        <div className="bg-[#111827] p-6 rounded-3xl border border-gray-700">
          <h3 className="text-gray-400">Monthly Payroll</h3>
          <p className="text-5xl font-bold text-cyan-400 mt-4">$82K</p>
        </div>

        <div className="bg-[#111827] p-6 rounded-3xl border border-gray-700">
          <h3 className="text-gray-400">Recruiter Incentives</h3>
          <p className="text-5xl font-bold text-green-400 mt-4">$14K</p>
        </div>

        <div className="bg-[#111827] p-6 rounded-3xl border border-gray-700">
          <h3 className="text-gray-400">Active Employees</h3>
          <p className="text-5xl font-bold text-yellow-400 mt-4">42</p>
        </div>

        <div className="bg-[#111827] p-6 rounded-3xl border border-gray-700">
          <h3 className="text-gray-400">Attendance Rate</h3>
          <p className="text-5xl font-bold text-pink-400 mt-4">96%</p>
        </div>
      </div>

      <div className="bg-[#111827] border border-gray-700 rounded-3xl p-8 mb-10">
        <h2 className="text-3xl font-bold mb-6">
          Add Payroll Employee
        </h2>

        <div className="grid grid-cols-4 gap-4">
          <input
            className="bg-[#1f2937] p-4 rounded-xl"
            placeholder="Employee Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />

          <input
            className="bg-[#1f2937] p-4 rounded-xl"
            placeholder="Company Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />

          <input
            className="bg-[#1f2937] p-4 rounded-xl"
            placeholder="Role"
            value={role}
            onChange={(e) => setRole(e.target.value)}
          />

          <input
            className="bg-[#1f2937] p-4 rounded-xl"
            placeholder="Salary"
            value={salary}
            onChange={(e) => setSalary(e.target.value)}
          />
        </div>

        <button
          onClick={saveEmployee}
          className="mt-6 bg-pink-500 hover:bg-pink-400 px-8 py-4 rounded-xl font-bold"
        >
          Save Payroll Record
        </button>
      </div>

      <div className="bg-[#111827] border border-gray-700 rounded-3xl p-8">
        <h2 className="text-3xl font-bold mb-6 text-cyan-400">
          Payroll Database
        </h2>

        <div className="overflow-auto">
          <table className="w-full">
            <thead>
              <tr className="text-left border-b border-gray-700 text-gray-400">
                <th className="p-4">Employee</th>
                <th className="p-4">Email</th>
                <th className="p-4">Role</th>
                <th className="p-4">Salary</th>
                <th className="p-4">Month</th>
                <th className="p-4">Status</th>
              </tr>
            </thead>

            <tbody>
              {employees.map((emp) => (
                <tr
                  key={emp.id}
                  className="border-b border-gray-800 hover:bg-[#1e293b]"
                >
                  <td className="p-4">{emp.employee_name}</td>
                  <td className="p-4">{emp.company_email}</td>
                  <td className="p-4">{emp.role}</td>
                  <td className="p-4">${emp.base_salary}</td>
                  <td className="p-4">{emp.payroll_month}</td>
                  <td className="p-4 text-yellow-400">
                    {emp.payment_status}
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