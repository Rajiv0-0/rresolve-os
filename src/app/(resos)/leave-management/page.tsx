"use client";

import { useEffect, useState } from "react";
import { supabase } from "../../../lib/supabase";

export default function LeaveManagementPage() {
  const [records, setRecords] = useState<any[]>([]);

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [leaveType, setLeaveType] = useState("");
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");

  async function loadLeaves() {
    const { data } = await supabase
      .from("leave_requests")
      .select("*")
      .order("created_at", { ascending: false });

    if (data) setRecords(data);
  }

  useEffect(() => {
    loadLeaves();
  }, []);

  async function submitLeave() {
    const { error } = await supabase.from("leave_requests").insert([
      {
        employee_name: name,
        company_email: email,
        leave_type: leaveType,
        start_date: startDate,
        end_date: endDate,
        approval_status: "Pending",
      },
    ]);

    if (error) {
      alert(error.message);
    } else {
      alert("Leave Request Submitted");

      setName("");
      setEmail("");
      setLeaveType("");
      setStartDate("");
      setEndDate("");

      loadLeaves();
    }
  }

  return (
    <div className="min-h-screen bg-[#0b1120] text-white p-10">
      <h1 className="text-5xl font-bold text-cyan-400 mb-8">
        Leave Management System
      </h1>

      <div className="bg-[#111827] border border-gray-700 rounded-3xl p-8 mb-10">
        <h2 className="text-3xl font-bold mb-6">
          Submit Leave Request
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

          <input
            className="bg-[#1f2937] p-4 rounded-xl"
            placeholder="Leave Type (PTO / Sick)"
            value={leaveType}
            onChange={(e) => setLeaveType(e.target.value)}
          />

          <input
            type="date"
            className="bg-[#1f2937] p-4 rounded-xl"
            value={startDate}
            onChange={(e) => setStartDate(e.target.value)}
          />

          <input
            type="date"
            className="bg-[#1f2937] p-4 rounded-xl"
            value={endDate}
            onChange={(e) => setEndDate(e.target.value)}
          />
        </div>

        <button
          onClick={submitLeave}
          className="mt-6 bg-cyan-500 hover:bg-cyan-400 px-8 py-4 rounded-xl font-bold"
        >
          Submit Leave Request
        </button>
      </div>

      <div className="bg-[#111827] border border-gray-700 rounded-3xl p-8">
        <h2 className="text-3xl font-bold mb-6 text-pink-400">
          Leave Requests Database
        </h2>

        <table className="w-full">
          <thead>
            <tr className="border-b border-gray-700 text-gray-400 text-left">
              <th className="p-4">Employee</th>
              <th className="p-4">Type</th>
              <th className="p-4">Start</th>
              <th className="p-4">End</th>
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
                <td className="p-4">{record.leave_type}</td>
                <td className="p-4">{record.start_date}</td>
                <td className="p-4">{record.end_date}</td>
                <td className="p-4 text-yellow-400">
                  {record.approval_status}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}