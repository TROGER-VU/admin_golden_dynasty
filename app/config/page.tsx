"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { FaShieldAlt, FaUserTag, FaLock, FaCheckCircle, FaExclamationTriangle } from "react-icons/fa";

// Define the structure of our permissions
type Role = "Manager" | "Cashier" | "Security";

interface PermissionToggleProps {
  label: string;
  role: Role;
}

interface LogEntryProps {
  user: string;
  action: string;
  time: string;
}

const PERMISSION_CATEGORIES = [
  { id: "billing", label: "Billing & Vault", actions: ["Issue Credit", "Cash Out", "Void Transaction", "View Vault Total"] },
  { id: "players", label: "Player Management", actions: ["Check-In", "Register New Player", "Edit Player Rank", "Ban/Blacklist"] },
  { id: "admin", label: "System Control", actions: ["Manage Roles", "View Audit Logs", "Export Data", "System Shutdown"] },
];

export default function PermissionsPage() {
  const [selectedRole, setSelectedRole] = useState<Role>("Cashier");

  return (
    <div className="max-w-[1600px] mx-auto space-y-8">
      {/* HEADER */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 border-b border-white/5 pb-8">
        <div>
          <h1 className="text-3xl font-serif text-white tracking-tight">Security & Governance</h1>
          <p className="text-gray-500 text-sm mt-1">Configure role-based access levels and biometric overrides.</p>
        </div>
        <div className="flex bg-[#111111] p-1 rounded-xl border border-white/10">
          {["Manager", "Cashier", "Security"].map((role) => (
            <button
              key={role}
              onClick={() => setSelectedRole(role as Role)}
              className={`px-6 py-2 rounded-lg text-xs font-bold uppercase tracking-widest transition-all ${
                selectedRole === role ? "bg-[#BF953F] text-black shadow-lg" : "text-gray-500 hover:text-white"
              }`}
            >
              {role}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* LEFT & CENTER: PERMISSION MATRIX */}
        <div className="lg:col-span-2 space-y-6">
          {PERMISSION_CATEGORIES.map((category) => (
            <div key={category.id} className="bg-[#111111]/50 border border-white/5 rounded-2xl overflow-hidden">
              <div className="bg-white/[0.02] px-6 py-4 border-b border-white/5 flex items-center justify-between">
                <h3 className="text-[#FBF5B7] font-serif text-lg">{category.label}</h3>
                <span className="text-[10px] text-gray-500 uppercase font-black tracking-widest">Access Control</span>
              </div>
              <div className="p-6 grid grid-cols-1 md:grid-cols-2 gap-4">
                {category.actions.map((action) => (
                  <PermissionToggle key={action} label={action} role={selectedRole} />
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* RIGHT: ROLE SUMMARY & AUDIT */}
        <div className="space-y-6">
          <div className="bg-gradient-to-b from-[#1a1a1a] to-[#0a0a0a] p-8 border border-[#BF953F]/20 rounded-2xl relative overflow-hidden">
            <FaShieldAlt className="absolute -right-4 -bottom-4 text-white/5 text-9xl rotate-12" />
            <h4 className="text-white font-serif text-xl mb-4">Role Impact: {selectedRole}</h4>
            <p className="text-gray-400 text-sm leading-relaxed mb-6">
              Users with the <span className="text-[#BF953F] font-bold">{selectedRole}</span> role will have authority to perform transactions within their assigned limits. Secondary authentication is required for amounts exceeding ₹10,00,000.
            </p>
            
            <div className="space-y-3">
               <div className="flex items-center gap-3 text-xs text-green-500">
                  <FaCheckCircle /> Biometric Auth Required
               </div>
               <div className="flex items-center gap-3 text-xs text-yellow-500">
                  <FaExclamationTriangle /> Daily Limit Applicable
               </div>
            </div>

            <button className="w-full mt-8 py-4 bg-white/5 border border-white/10 text-white text-[10px] font-black uppercase tracking-widest hover:bg-white/10 transition-all">
              Save Role Configuration
            </button>
          </div>

          <div className="bg-[#111111] border border-white/5 rounded-2xl p-6">
             <h4 className="text-white text-xs font-bold uppercase tracking-widest mb-4">Recent Security Logs</h4>
             <div className="space-y-4">
                <LogEntry user="Admin" action="Updated Cashier Limits" time="14:02" />
                <LogEntry user="System" action="Role Verification Passed" time="12:00" />
                <LogEntry user="Manager" action="Issued Credit Override" time="09:15" />
             </div>
          </div>
        </div>

      </div>
    </div>
  );
}

/* --- UI COMPONENTS --- */
function PermissionToggle({ label, role }: PermissionToggleProps) {
  // Logic to simulate default states for roles
  const [enabled, setEnabled] = useState(role === "Manager" || (role === "Cashier" && !label.includes("Manage")));

  return (
    <div 
      onClick={() => setEnabled(!enabled)}
      className="flex items-center justify-between p-4 rounded-xl border border-white/5 bg-black/20 hover:border-white/10 cursor-pointer transition-all group"
    >
      <div className="flex items-center gap-3">
        <div className={`w-2 h-2 rounded-full ${enabled ? 'bg-green-500 shadow-[0_0_8px_rgba(34,197,94,0.5)]' : 'bg-gray-700'}`} />
        <span className={`text-sm ${enabled ? 'text-white' : 'text-gray-500'} transition-colors font-medium`}>{label}</span>
      </div>
      <div className={`w-10 h-5 rounded-full relative transition-colors ${enabled ? 'bg-[#BF953F]' : 'bg-white/10'}`}>
        <motion.div 
          animate={{ x: enabled ? 22 : 2 }}
          className="absolute top-1 w-3 h-3 bg-black rounded-full"
        />
      </div>
    </div>
  );
}

function LogEntry({ user, action, time }: LogEntryProps) {
    return (
        <div className="flex justify-between items-center text-[10px]">
            <div className="flex gap-2">
                <span className="text-[#BF953F] font-bold">{user}</span>
                <span className="text-gray-500">{action}</span>
            </div>
            <span className="text-gray-600 font-mono">{time}</span>
        </div>
    )
}