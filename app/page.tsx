"use client";

import React from "react";
import { motion } from "framer-motion";
import { FaCoins, FaMoneyBillWave, FaUsers, FaArrowUp, FaShieldAlt } from "react-icons/fa";

import { ReactNode } from "react";

interface FinanceCardProps {
  label: string;
  amount: string;
  change: string;
  icon: ReactNode;
  color: string;
}

interface ActivityRowProps {
  name: string;
  action: string;
  val: string;
  auth: string;
  time: string;
  color: string;
}

interface ProgressItemProps {
  label: string;
  percent: number;
}


export default function DashboardPage() {
  return (
    <div className="max-w-[1600px] mx-auto space-y-8">
      
      {/* HEADER AREA */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
        <div>
          <h1 className="text-3xl font-serif text-white tracking-tight">Executive Dashboard</h1>
          <p className="text-gray-500 text-sm mt-1">Monitoring live floor activity and vault reserves.</p>
        </div>
        
        <div className="flex items-center gap-3">
          <div className="hidden sm:block text-right mr-2">
            <p className="text-[10px] text-gray-500 uppercase tracking-[0.2em]">System Status</p>
            <p className="text-green-500 text-xs font-bold uppercase">Encrypted & Live</p>
          </div>
          <button className="h-11 px-6 bg-white/5 border border-white/10 text-white text-xs font-bold uppercase tracking-widest hover:bg-white/10 transition-all">
            Audit Logs
          </button>
          <button className="h-11 px-6 bg-[#BF953F] text-black text-xs font-bold uppercase tracking-widest hover:bg-[#FBF5B7] transition-all shadow-lg shadow-[#BF953F]/20">
            Secure Check-In
          </button>
        </div>
      </div>

      {/* CORE FINANCIAL OVERVIEW (Requirement #5) */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <FinanceCard 
          label="Total Cash (Vault)" 
          amount="₹4,55,00,000" 
          change="+₹12L today" 
          icon={<FaMoneyBillWave />}
          color="#BF953F"
        />
        <FinanceCard 
          label="Total Chips (Floor)" 
          amount="85,400" 
          change="-2,100 units" 
          icon={<FaCoins />}
          color="#FBF5B7"
        />
        <FinanceCard 
          label="Active Players" 
          amount="128" 
          change="+14 new" 
          icon={<FaUsers />}
          color="#3b82f6"
        />
        <FinanceCard 
          label="Credit Exposure" 
          amount="₹18,50,000" 
          change="Within Limit" 
          icon={<FaShieldAlt />}
          color="#ef4444"
        />
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
        
        {/* RECENT ACTIVITY (Requirement #2 & #4 Preview) */}
        <div className="xl:col-span-2 bg-[#111111]/50 border border-white/5 rounded-2xl overflow-hidden backdrop-blur-md">
          <div className="p-6 border-b border-white/5 flex items-center justify-between">
            <h3 className="text-lg font-serif text-white">Live Operations</h3>
            <span className="text-[10px] bg-green-500/10 text-green-500 px-2 py-1 rounded border border-green-500/20 font-bold uppercase">Real-time</span>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-white/[0.02] text-left">
                <tr>
                  <th className="px-6 py-4 text-[10px] text-gray-500 uppercase tracking-widest">Player</th>
                  <th className="px-6 py-4 text-[10px] text-gray-500 uppercase tracking-widest">Action</th>
                  <th className="px-6 py-4 text-[10px] text-gray-500 uppercase tracking-widest">Amount/Chips</th>
                  <th className="px-6 py-4 text-[10px] text-gray-500 uppercase tracking-widest">Auth By</th>
                  <th className="px-6 py-4 text-[10px] text-gray-500 uppercase tracking-widest">Time</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5">
                <ActivityRow name="Reynold Xavier" action="Chip Purchase" val="₹2,00,000" auth="AS (Manager)" time="Just Now" color="text-[#BF953F]" />
                <ActivityRow name="Sarah Miller" action="Credit Issue" val="₹5,00,000" auth="System" time="12m ago" color="text-red-400" />
                <ActivityRow name="Vikram Singh" action="Check-In" val="Level 4 Table" auth="Security" time="45m ago" color="text-green-400" />
                <ActivityRow name="Alex D." action="Cash Out" val="₹1,50,000" auth="AS (Manager)" time="1h ago" color="text-gray-400" />
              </tbody>
            </table>
          </div>
        </div>

        {/* SUMMARY & DISTRIBUTION */}
        <div className="space-y-6">
          <div className="bg-gradient-to-br from-[#1a1a1a] to-[#0a0a0a] p-8 border border-white/5 rounded-2xl relative overflow-hidden group">
             <div className="relative z-10">
                <h4 className="text-[#BF953F] text-xs font-black uppercase tracking-widest mb-6">Vault Distribution</h4>
                <div className="space-y-4">
                    <ProgressItem label="Hard Cash" percent={75} />
                    <ProgressItem label="Digital Transfers" percent={20} />
                    <ProgressItem label="Outstanding Credit" percent={5} />
                </div>
             </div>
             <div className="absolute top-0 right-0 w-32 h-32 bg-[#BF953F]/5 blur-3xl rounded-full" />
          </div>

          <div className="bg-[#111111] p-6 border border-white/5 rounded-2xl">
            <h4 className="text-white text-sm font-bold mb-4">Quick Note / Protocol</h4>
            <p className="text-gray-500 text-xs leading-relaxed italic">
              All transactions exceeding ₹5,00,000 require secondary manager authentication. Ensure biometric logs match physical entry counts.
            </p>
          </div>
        </div>

      </div>
    </div>
  );
}

/* --- UI COMPONENTS --- */

function FinanceCard({ label, amount, change, icon, color }: FinanceCardProps) {
  return (
    <div className="bg-[#111111] border border-white/5 p-6 rounded-2xl hover:border-white/10 transition-all group">
      <div className="flex justify-between items-start mb-4">
        <div className="text-2xl" style={{ color }}>{icon}</div>
        <div className="text-[10px] font-bold text-green-500 flex items-center gap-1">
          <FaArrowUp size={8} /> {change}
        </div>
      </div>
      <p className="text-gray-500 text-[10px] uppercase tracking-widest font-bold mb-1">{label}</p>
      <h3 className="text-2xl font-serif text-white tracking-tight group-hover:text-[#FBF5B7] transition-colors">{amount}</h3>
    </div>
  );
}

function ActivityRow({ name, action, val, auth, time, color }: ActivityRowProps) {
  return (
    <tr className="hover:bg-white/[0.02] transition-colors group">
      <td className="px-6 py-4">
        <div className="flex items-center gap-3">
          <div className="w-2 h-2 rounded-full bg-[#BF953F] animate-pulse" />
          <span className="text-sm font-medium text-white">{name}</span>
        </div>
      </td>
      <td className="px-6 py-4 text-xs text-gray-400">{action}</td>
      <td className={`px-6 py-4 text-sm font-bold ${color}`}>{val}</td>
      <td className="px-6 py-4 text-[10px] text-gray-500 font-bold uppercase">{auth}</td>
      <td className="px-6 py-4 text-[10px] text-gray-400">{time}</td>
    </tr>
  );
}

function ProgressItem({ label, percent }: ProgressItemProps) {
    return (
        <div>
            <div className="flex justify-between text-[10px] uppercase font-bold tracking-tighter mb-2">
                <span className="text-gray-400">{label}</span>
                <span className="text-white">{percent}%</span>
            </div>
            <div className="h-1 w-full bg-white/5 rounded-full">
                <div className="h-full bg-[#BF953F] rounded-full" style={{ width: `${percent}%` }} />
            </div>
        </div>
    )
}