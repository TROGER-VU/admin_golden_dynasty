"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FaQrcode, FaCheckCircle, FaTimesCircle, FaCamera, FaUserClock, FaHistory } from "react-icons/fa";

/* --- TYPES & DUMMY DATA --- */
type ScanStatus = "APPROVED" | "DENIED" | "EXPIRED";

interface Footfall {
  id: string;
  name: string;
  tier: string;
  time: string;
  status: ScanStatus;
  message: string;
}

const DUMMY_PLAYERS = [
  { name: "Rahul Sharma", tier: "Gold", status: "APPROVED", message: "Valid Access" },
  { name: "Priya Desai", tier: "Diamond", status: "APPROVED", message: "VIP Entry" },
  { name: "Amit Singh", tier: "Silver", status: "EXPIRED", message: "Membership Expired" },
  { name: "Unknown Scan", tier: "None", status: "DENIED", message: "Invalid QR Code" },
];

export default function FootfallsPage() {
  const [scans, setScans] = useState<Footfall[]>([]);
  const [isScanning, setIsScanning] = useState(false);
  const [lastScan, setLastScan] = useState<Footfall | null>(null);

  // Stats
  const totalToday = scans.filter(s => s.status === "APPROVED").length + 142; // Base dummy number
  const rejected = scans.filter(s => s.status !== "APPROVED").length + 3;

  const simulateScan = () => {
    setIsScanning(true);
    setTimeout(() => {
      const randomPlayer = DUMMY_PLAYERS[Math.floor(Math.random() * DUMMY_PLAYERS.length)];
      const newScan: Footfall = {
        id: `SCN-${Math.floor(1000 + Math.random() * 9000)}`,
        name: randomPlayer.name,
        tier: randomPlayer.tier,
        status: randomPlayer.status as ScanStatus,
        message: randomPlayer.message,
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' })
      };
      
      setLastScan(newScan);
      setScans(prev => [newScan, ...prev].slice(0, 10)); // Keep last 10
      setIsScanning(false);
    }, 800);
  };

  return (
    <div className="max-w-[1600px] mx-auto space-y-6">
      
      {/* HEADER SECTION */}
      <div className="flex justify-between items-end border-b border-white/5 pb-6">
        <div>
          <h1 className="text-3xl font-serif text-white tracking-tight">Access Gate Control</h1>
          <p className="text-gray-500 text-sm mt-1">Scan player QR codes to log footfalls and verify entry.</p>
        </div>
        <div className="flex gap-4">
          <StatBox label="Total Entries Today" value={totalToday} color="text-green-400" />
          <StatBox label="Denied Access" value={rejected} color="text-red-400" />
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* LEFT: SCANNER UI */}
        <div className="lg:col-span-5 space-y-6">
          <div className="bg-[#111111] border border-white/5 rounded-2xl p-6 relative overflow-hidden flex flex-col items-center justify-center min-h-[400px]">
            <h3 className="absolute top-6 left-6 text-[10px] text-gray-500 font-black uppercase tracking-widest flex items-center gap-2">
              <FaCamera className="text-[#BF953F]" /> Live Camera Feed
            </h3>
            
            {/* Camera Viewfinder Box */}
            <div className="relative w-64 h-64 border-2 border-dashed border-[#BF953F]/50 rounded-xl flex items-center justify-center bg-black/50 overflow-hidden">
              <FaQrcode className={`text-6xl ${isScanning ? "text-[#BF953F] animate-pulse" : "text-gray-700"}`} />
              
              {/* Animated Laser Line */}
              {isScanning && (
                <motion.div 
                  initial={{ top: 0 }}
                  animate={{ top: "100%" }}
                  transition={{ duration: 0.8, repeat: Infinity, ease: "linear" }}
                  className="absolute left-0 right-0 h-1 bg-[#BF953F] shadow-[0_0_15px_#BF953F]"
                />
              )}
            </div>

            <button 
              onClick={simulateScan}
              disabled={isScanning}
              className="mt-8 px-8 py-3 bg-[#BF953F] text-black text-xs font-black uppercase tracking-widest rounded-lg hover:bg-[#FBF5B7] transition-all disabled:opacity-50"
            >
              {isScanning ? "Scanning..." : "Simulate QR Scan"}
            </button>
          </div>

          {/* LAST SCAN RESULT ALERTS */}
          <AnimatePresence mode="popLayout">
            {lastScan && (
              <motion.div 
                initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
                className={`p-6 rounded-2xl border flex items-center gap-4 ${
                  lastScan.status === "APPROVED" ? "bg-green-500/10 border-green-500/20" : 
                  "bg-red-500/10 border-red-500/20"
                }`}
              >
                <div className="text-4xl">
                  {lastScan.status === "APPROVED" ? <FaCheckCircle className="text-green-500" /> : <FaTimesCircle className="text-red-500" />}
                </div>
                <div>
                  <h4 className={`text-xl font-bold ${lastScan.status === "APPROVED" ? "text-green-400" : "text-red-400"}`}>
                    {lastScan.status}
                  </h4>
                  <p className="text-white font-medium mt-1">{lastScan.name} <span className="text-gray-500 text-xs ml-2">({lastScan.tier})</span></p>
                  <p className="text-xs text-gray-400 mt-1">{lastScan.message}</p>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* RIGHT: LIVE FOOTFALL LOG */}
        <div className="lg:col-span-7 bg-[#111111] border border-white/5 rounded-2xl p-6 flex flex-col h-[600px]">
          <div className="flex justify-between items-center mb-6">
            <h3 className="text-white font-serif text-lg flex items-center gap-2">
              <FaHistory className="text-[#BF953F]" /> Live Footfall Log
            </h3>
            <span className="flex items-center gap-2 text-[10px] text-green-500 font-bold uppercase tracking-widest">
              <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span>
              Syncing
            </span>
          </div>

          <div className="flex-1 overflow-y-auto pr-2 custom-scrollbar">
            {scans.length === 0 ? (
              <div className="h-full flex flex-col items-center justify-center text-gray-600 opacity-50">
                <FaUserClock size={48} className="mb-4" />
                <p className="text-sm font-medium">Awaiting scans...</p>
              </div>
            ) : (
              <div className="space-y-3">
                {scans.map((scan, i) => (
                  <motion.div 
                    key={i}
                    initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }}
                    className="flex items-center justify-between p-4 bg-white/[0.02] border border-white/5 rounded-xl hover:bg-white/5 transition-colors"
                  >
                    <div className="flex flex-col">
                      <span className="text-white font-bold text-sm">{scan.name}</span>
                      <span className="text-gray-500 text-[10px] tracking-widest uppercase mt-1">{scan.id} • {scan.tier}</span>
                    </div>
                    
                    <div className="flex items-center gap-6">
                      <span className={`text-[10px] font-black px-2 py-1 rounded border ${
                        scan.status === "APPROVED" ? "bg-green-500/10 border-green-500/30 text-green-400" :
                        "bg-red-500/10 border-red-500/30 text-red-400"
                      }`}>
                        {scan.status}
                      </span>
                      <span className="text-gray-500 text-xs font-mono">{scan.time}</span>
                    </div>
                  </motion.div>
                ))}
              </div>
            )}
          </div>
        </div>

      </div>
    </div>
  );
}

function StatBox({ label, value, color }: { label: string; value: number; color: string }) {
  return (
    <div className="bg-[#111111] p-4 rounded-xl border border-white/5 min-w-[140px]">
      <p className="text-[10px] text-gray-500 uppercase tracking-widest mb-1 font-bold">{label}</p>
      <p className={`text-2xl font-bold ${color}`}>{value}</p>
    </div>
  );
}