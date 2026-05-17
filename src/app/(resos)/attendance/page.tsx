"use client";

import { useEffect, useState } from "react";
import { supabase } from "../../../lib/supabase";

export default function AttendancePage() {
  const [records, setRecords] = useState<any[]>([]);

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");

  async function loadAttendance() {
    const { data } = await supabase
      .from("attendance")
      .select("*")
      .order("created_at", { ascending: false });

    if (data) setRecords(data);
  }

  useEffect(() => {
    loadAttendance();
  }, []);

  async function checkIn() {
    const time = new Date().toLocaleTimeString();

    const { error } = await supabase.from("attendance").insert([
      {
        employee_name: name,
        company_email: email,
        check_in: time,
        attendance_status: "Present",
      },
    ]);

    if (error) {
      alert(error.message);
    } else {
      alert("Check-In Successful");
      loadAttendance();
    }
  }

  return (
    <div className="min-h-screen bg-[#0b1120] text-white p-10">
      <h1 className="text-5xl font-bold text-green-400 mb-8">
        Attendance Engine
      </h1>

      <div className="bg-[#111827] p-8 rounded-3xl border border-gray-700 mb-10">
        <h2 className="text-3xl font-bold mb-6">
          Employee Check-In
        </h2>

        <div className="grid grid-cols-2 gap-4">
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
        </div>

        <button
          onClick={checkIn}
          className="mt-6 bg-green-500 hover:bg-green-400 px-8 py-4 rounded-xl font-bold"
        >
          Check In
        </button>
      </div>

      <div className="bg-[#111827] p-8 rounded-3xl border border-gray-700">
        <h2 className="text-3xl font-bold mb-6 text-cyan-400">
          Attendance Records
        </h2>

        <table className="w-full">
          <thead>
            <tr className="border-b border-gray-700 text-gray-400 text-left">
              <th className="p-4">Employee</th>
              <th className="p-4">Email</th>
              <th className="p-4">Check In</th>
              <th className="p-4">Status</th>
            </tr>
          </thead>

          <tbody>
            {records.map((record) => (
              <tr
                key={record.id}
                className="border-b border-gray-800 hover:bg-[#1e293b]"
              >
                <td className="p-4">{record.employee_name}</td>
                <td className="p-4">{record.company_email}</td>
                <td className="p-4">{record.check_in}</td>
                <td className="p-4 text-green-400">
                  {record.attendance_status}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}