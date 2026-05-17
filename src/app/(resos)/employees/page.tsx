"use client";

import { useEffect, useState } from "react";
import { supabase } from "../../../lib/supabase";

export default function EmployeesPage() {
  const [employees, setEmployees] = useState<any[]>([]);

  const [fullName, setFullName] = useState("");
  const [companyEmail, setCompanyEmail] = useState("");
  const [position, setPosition] = useState("");

  async function fetchEmployees() {
    const { data } = await supabase
      .from("employees")
      .select("*")
      .order("created_at", { ascending: false });

    if (data) {
      setEmployees(data);
    }
  }

  useEffect(() => {
    fetchEmployees();
  }, []);

  async function saveEmployee() {
    const { error } = await supabase.from("employees").insert([
      {
        full_name: fullName,
        company_email: companyEmail,
        position: position,
        status: "Active",
      },
    ]);

    if (error) {
      alert(error.message);
    } else {
      setFullName("");
      setCompanyEmail("");
      setPosition("");

      fetchEmployees();
    }
  }

  return (
    <div className="min-h-screen bg-[#0f172a] text-white p-10">
      <h1 className="text-5xl font-bold text-pink-400 mb-10">
        Employees Management
      </h1>

      <div className="bg-black/30 border border-white/10 rounded-3xl p-8 mb-10">
        <h2 className="text-3xl font-bold mb-6">
          Add Employee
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
            placeholder="Company Email"
            value={companyEmail}
            onChange={(e) => setCompanyEmail(e.target.value)}
          />

          <input
            className="bg-white/10 rounded-xl p-4"
            placeholder="Position"
            value={position}
            onChange={(e) => setPosition(e.target.value)}
          />
        </div>

        <button
          onClick={saveEmployee}
          className="mt-6 bg-pink-500 hover:bg-pink-400 px-8 py-4 rounded-xl font-bold"
        >
          Save Employee
        </button>
      </div>

      <div className="bg-black/30 border border-white/10 rounded-3xl p-8">
        <h2 className="text-3xl font-bold mb-6">
          Employees Database
        </h2>

        <table className="w-full">
          <thead>
            <tr className="text-left text-zinc-400 border-b border-white/10">
              <th className="pb-4">Name</th>
              <th className="pb-4">Company Email</th>
              <th className="pb-4">Position</th>
              <th className="pb-4">Status</th>
            </tr>
          </thead>

          <tbody>
            {employees.map((employee) => (
              <tr
                key={employee.id}
                className="border-b border-white/5"
              >
                <td className="py-4">
                  {employee.full_name}
                </td>

                <td className="py-4">
                  {employee.company_email}
                </td>

                <td className="py-4">
                  {employee.position}
                </td>

                <td className="py-4 text-green-400">
                  {employee.status}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}