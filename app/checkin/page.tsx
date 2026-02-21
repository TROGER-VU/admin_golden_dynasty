"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FaSearch, FaUserCheck, FaIdCard, FaClock, FaCircle, FaFilter } from "react-icons/fa";

// Sample Data

interface Player {
  id: string;
  name: string;
  rank: "Diamond" | "Platinum" | "Gold";
  status: "Active" | "Inactive" | "Banned";
  lastVisit: string;
  balance: string;
}

const PLAYERS: Player[] = [
  { id: "GD-1001", name: "Vikram Singh", rank: "Diamond", status: "Active", lastVisit: "2 days ago", balance: "₹12,40,000" },
  { id: "GD-1082", name: "Sarah Connor", rank: "Platinum", status: "Inactive", lastVisit: "1 week ago", balance: "₹5,00,000" },
  { id: "GD-1105", name: "Rajesh Malhotra", rank: "Gold", status: "Banned", lastVisit: "1 month ago", balance: "₹0" },
  { id: "GD-1200", name: "Elena Rodriguez", rank: "Diamond", status: "Active", lastVisit: "Today", balance: "₹45,20,000" },
];

export default function CheckInPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedPlayer, setSelectedPlayer] = useState<Player | null>(null);


  return (
    <div className="max-w-[1600px] mx-auto space-y-6">
      
      {/* HEADER */}
      <div className="flex justify-between items-end border-b border-white/5 pb-6">
        <div>
          <h1 className="text-3xl font-serif text-white">Player Check-In</h1>
          <p className="text-gray-500 text-sm mt-1">Verify membership and authorize floor entry.</p>
        </div>
        <div className="flex gap-4">
            <div className="flex flex-col items-end">
                <span className="text-[10px] text-green-500 font-bold uppercase tracking-widest">Floor Status</span>
                <span className="text-white text-sm font-medium">42 Players Inside</span>
            </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* LEFT: PLAYER SEARCH (Requirement #2) */}
        <div className="lg:col-span-7 space-y-6">
          <div className="relative">
            <FaSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500" />
            <input 
              type="text"
              placeholder="Search by Name, ID, or RFID Tag..."
              className="w-full bg-[#111111] border border-white/10 rounded-xl py-4 pl-12 pr-4 text-white focus:outline-none focus:border-[#BF953F] transition-all"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>

          <div className="bg-[#111111]/50 border border-white/5 rounded-2xl overflow-hidden">
            <table className="w-full">
              <thead className="bg-white/[0.02] text-left">
                <tr>
                  <th className="px-6 py-4 text-[10px] text-gray-500 uppercase tracking-widest">Player Details</th>
                  <th className="px-6 py-4 text-[10px] text-gray-500 uppercase tracking-widest">Membership</th>
                  <th className="px-6 py-4 text-[10px] text-gray-500 uppercase tracking-widest">Status</th>
                  <th className="px-6 py-4 text-right"></th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5">
                {PLAYERS.map((player) => (
                  <tr 
                    key={player.id} 
                    onClick={() => setSelectedPlayer(player)}
                    className={`hover:bg-[#BF953F]/5 cursor-pointer transition-colors ${selectedPlayer?.id === player.id ? 'bg-[#BF953F]/10' : ''}`}
                  >
                    <td className="px-6 py-4">
                      <div className="flex flex-col">
                        <span className="text-sm font-bold text-white">{player.name}</span>
                        <span className="text-[10px] text-gray-500">{player.id}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <span className={`text-[10px] font-black px-2 py-0.5 rounded border ${
                        player.rank === 'Diamond' ? 'text-blue-400 border-blue-400/30 bg-blue-400/10' :
                        player.rank === 'Platinum' ? 'text-purple-400 border-purple-400/30 bg-purple-400/10' :
                        'text-[#BF953F] border-[#BF953F]/30 bg-[#BF953F]/10'
                      }`}>
                        {player.rank}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-2">
                        <FaCircle size={6} className={player.status === 'Active' ? 'text-green-500' : 'text-red-500'} />
                        <span className="text-xs text-gray-400">{player.status}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-right">
                       <button className="text-[#BF953F] text-xs font-bold hover:underline">Select</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* RIGHT: CHECK-IN ACTION PANEL */}
        <div className="lg:col-span-5">
            <AnimatePresence mode="wait">
                {selectedPlayer ? (
                    <motion.div 
                        key={selectedPlayer.id}
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -20 }}
                        className="bg-gradient-to-b from-[#1a1a1a] to-[#0d0d0d] border border-white/10 rounded-2xl p-8 sticky top-24"
                    >
                        <div className="flex justify-between items-start mb-8">
                            <div>
                                <h3 className="text-2xl font-serif text-white">{selectedPlayer.name}</h3>
                                <p className="text-[#BF953F] text-xs font-bold uppercase tracking-widest">{selectedPlayer.id}</p>
                            </div>
                            <div className="w-16 h-16 bg-white/5 rounded-full flex items-center justify-center border border-white/10">
                                <FaIdCard className="text-gray-500" size={24} />
                            </div>
                        </div>

                        <div className="grid grid-cols-2 gap-4 mb-8 text-center">
                            <div className="bg-white/5 p-4 rounded-xl border border-white/5">
                                <p className="text-[10px] text-gray-500 uppercase mb-1">Vault Balance</p>
                                <p className="text-lg font-bold text-white">{selectedPlayer.balance}</p>
                            </div>
                            <div className="bg-white/5 p-4 rounded-xl border border-white/5">
                                <p className="text-[10px] text-gray-500 uppercase mb-1">Last Visit</p>
                                <p className="text-lg font-bold text-white">{selectedPlayer.lastVisit}</p>
                            </div>
                        </div>

                        {/* CHECK-IN FORM */}
                        <div className="space-y-4">
                            <div>
                                <label className="text-[10px] font-bold text-gray-500 uppercase tracking-widest mb-2 block">Assign Table</label>
                                <select className="w-full bg-black/40 border border-white/10 rounded-lg p-3 text-white text-sm focus:border-[#BF953F]">
                                    <option>Select Active Table...</option>
                                    <option>Table 01 - Texas Hold&apos;em (VIP)</option>
                                    <option>Table 04 - Roulette (Main Floor)</option>
                                    <option>Table 09 - Baccarat</option>
                                </select>
                            </div>

                            <div>
                                <label className="text-[10px] font-bold text-gray-500 uppercase tracking-widest mb-2 block">Initial Chip Issue</label>
                                <input type="number" placeholder="Enter Amount" className="w-full bg-black/40 border border-white/10 rounded-lg p-3 text-white text-sm focus:border-[#BF953F]" />
                            </div>

                            <button className="w-full py-4 bg-[#BF953F] text-black font-black uppercase tracking-[0.2em] text-xs rounded-lg hover:bg-[#FBF5B7] transition-all flex items-center justify-center gap-3">
                                <FaUserCheck /> Complete Check-In
                            </button>
                        </div>
                    </motion.div>
                ) : (
                    <div className="h-full min-h-[400px] border-2 border-dashed border-white/5 rounded-2xl flex flex-col items-center justify-center text-center p-8 text-gray-600">
                        <FaUserCheck size={48} className="mb-4 opacity-20" />
                        <p className="font-serif italic text-lg">Select a player from the directory <br/>to authorize entry.</p>
                    </div>
                )}
            </AnimatePresence>
        </div>

      </div>
    </div>
  );
}