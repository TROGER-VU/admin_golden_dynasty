"use client";

import React from "react";
import { FaUserPlus, FaEllipsisV, FaShieldAlt } from "react-icons/fa";

export default function UsersPage() {
  const staff = [
    { name: "Akash Swarnkar", role: "Manager", status: "Online", email: "akash@goldendynasty.in" },
    { name: "Suresh Kumar", role: "Cashier", status: "Offline", email: "suresh@goldendynasty.in" },
  ];

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-serif text-white">Staff Management</h1>
        <button className="bg-[#BF953F] text-black px-4 py-2 rounded-lg text-xs font-bold uppercase tracking-widest">
          + Add New Staff
        </button>
      </div>

      <div className="bg-[#111111] border border-white/5 rounded-2xl overflow-hidden">
        <table className="w-full text-left">
          <thead className="bg-white/[0.02] text-gray-500 text-[10px] uppercase tracking-[0.2em]">
            <tr>
              <th className="px-6 py-4">Staff Member</th>
              <th className="px-6 py-4">Access Level</th>
              <th className="px-6 py-4">Status</th>
              <th className="px-6 py-4"></th>
            </tr>
          </thead>
          <tbody className="divide-y divide-white/5">
            {staff.map((member, i) => (
              <tr key={i} className="hover:bg-white/[0.01]">
                <td className="px-6 py-4">
                  <p className="text-white font-medium">{member.name}</p>
                  <p className="text-gray-500 text-xs">{member.email}</p>
                </td>
                <td className="px-6 py-4">
                  <span className="flex items-center gap-2 text-[#BF953F] text-xs">
                    <FaShieldAlt size={10} /> {member.role}
                  </span>
                </td>
                <td className="px-6 py-4">
                  <span className={`text-[10px] uppercase font-bold ${member.status === 'Online' ? 'text-green-500' : 'text-gray-600'}`}>
                    {member.status}
                  </span>
                </td>
                <td className="px-6 py-4 text-right text-gray-500">
                  <FaEllipsisV className="cursor-pointer hover:text-white" />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}