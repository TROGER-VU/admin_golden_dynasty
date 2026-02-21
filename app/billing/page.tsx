"use client";

import React, { useState, useCallback } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import {
  FaMoneyBillWave,
  FaCoins,
  FaCreditCard,
  FaPrint,
} from "react-icons/fa";

/* --- TYPES --- */

type BillingMode = "CASH" | "CHIPS" | "CREDIT";

interface DetailItemProps {
  label: string;
  value: string;
}

interface ActionButtonProps {
  fKey: string;
  label: string;
  icon: React.ReactNode;
  onClick: () => void;
}

interface ModeIndicatorProps {
  label: BillingMode;
  active: boolean;
}

/* ========================= */

export default function BillingPage() {
  const searchParams = useSearchParams();
  const router = useRouter();

  const modeParam = searchParams.get("mode");

  // ✅ Derive mode directly from URL (NO useEffect)
  const activeMode: BillingMode =
    modeParam?.toUpperCase() === "CREDIT"
      ? "CREDIT"
      : modeParam?.toUpperCase() === "CHIPS"
      ? "CHIPS"
      : "CASH";

  const [amount, setAmount] = useState<string>("");

  /* --- MODE SWITCHER --- */
  const changeMode = (mode: BillingMode) => {
    router.push(`/billing?mode=${mode}`);
  };

  /* --- KEYPAD LOGIC --- */
  const handleKeypad = useCallback(
    (val: string) => {
      setAmount((prev) => {
        if (val === "CLR") return "";
        if (val === "DEL") return prev.slice(0, -1);
        if (val === "ENTER") {
          console.log(`Processing ₹${prev} for ${activeMode}`);
          return prev;
        }

        if (val === "." && prev.includes(".")) return prev;

        if (prev.length < 12) return prev + val;
        return prev;
      });
    },
    [activeMode]
  );

  const formattedAmount = Number(amount || 0).toLocaleString("en-IN", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });

  return (
    <div className="max-w-[1600px] mx-auto space-y-6 flex flex-col h-full">
      {/* HEADER */}
      <div className="flex justify-between items-center border-b border-white/5 pb-6">
        <div>
          <h1 className="text-2xl font-serif text-white tracking-tight">
            Terminal: <span className="text-[#BF953F]">{activeMode}</span>
          </h1>
          <p className="text-gray-500 text-[10px] uppercase tracking-widest font-black mt-1">
            Status: Secure / Hotkeys Active
          </p>
        </div>

        <div className="flex items-center gap-4 bg-white/5 p-2 rounded-lg border border-white/10">
          {(["CASH", "CHIPS", "CREDIT"] as BillingMode[]).map((mode) => (
            <ModeIndicator
              key={mode}
              label={mode}
              active={activeMode === mode}
            />
          ))}
        </div>
      </div>

      <div className="grid grid-cols-12 gap-8">
        {/* LEFT */}
        <div className="col-span-12 lg:col-span-8 space-y-6">
          <div className="bg-black border border-[#BF953F]/20 rounded-2xl p-12 text-center relative overflow-hidden">
            <p className="text-[10px] text-gray-500 uppercase tracking-[0.4em] mb-4">
              Total Transaction Value
            </p>

            <div className="text-7xl md:text-8xl font-serif text-white tracking-tighter">
              <span className="text-[#BF953F]/50 mr-2">₹</span>
              {formattedAmount}
            </div>

            <AnimatePresence>
              {activeMode === "CREDIT" && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="mt-6 inline-flex items-center gap-2 text-red-400 text-xs font-bold uppercase tracking-widest"
                >
                  <FaCreditCard /> Awaiting Manager Authorization
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* KEYPAD */}
          <div className="grid grid-cols-4 gap-4">
            {[
              "7",
              "8",
              "9",
              "DEL",
              "4",
              "5",
              "6",
              "CLR",
              "1",
              "2",
              "3",
              "00",
              "0",
              ".",
              "ENTER",
            ].map((btn) => (
              <button
                key={btn}
                onClick={() => handleKeypad(btn)}
                className={`h-20 rounded-xl text-xl font-bold transition-all ${
                  btn === "ENTER"
                    ? "col-span-2 bg-[#BF953F] text-black hover:bg-[#FBF5B7]"
                    : btn === "CLR"
                    ? "bg-red-600/20 text-red-400 border border-red-500/30"
                    : btn === "DEL"
                    ? "bg-yellow-600/20 text-yellow-400 border border-yellow-500/30"
                    : "bg-[#111111] text-white border border-white/5 hover:bg-white/10 active:scale-95"
                }`}
              >
                {btn}
              </button>
            ))}
          </div>
        </div>

        {/* RIGHT */}
        <div className="col-span-12 lg:col-span-4 space-y-6">
          <div className="bg-[#111111] border border-white/5 rounded-2xl p-6">
            <h3 className="text-white font-serif text-lg mb-4">
              Transaction Details
            </h3>

            <div className="space-y-4">
              <DetailItem label="Service Fee (0%)" value="₹ 0.00" />
              <DetailItem label="Tax / GST (N/A)" value="₹ 0.00" />

              <div className="pt-4 border-t border-white/5 flex justify-between font-bold">
                <span className="text-gray-400 uppercase text-xs">
                  Net Amount
                </span>
                <span className="text-[#FBF5B7]">
                  ₹ {formattedAmount}
                </span>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-3">
            <ActionButton
              fKey="F2"
              label="Switch to Cash"
              icon={<FaMoneyBillWave />}
              onClick={() => changeMode("CASH")}
            />
            <ActionButton
              fKey="F3"
              label="Switch to Chips"
              icon={<FaCoins />}
              onClick={() => changeMode("CHIPS")}
            />
            <ActionButton
              fKey="F6"
              label="Switch to Credit"
              icon={<FaCreditCard />}
              onClick={() => changeMode("CREDIT")}
            />
            <ActionButton
              fKey="F8"
              label="Print Invoice"
              icon={<FaPrint />}
              onClick={() => window.print()}
            />
          </div>
        </div>
      </div>
    </div>
  );
}

/* --- SUB COMPONENTS --- */

function ModeIndicator({ label, active }: ModeIndicatorProps) {
  return (
    <div
      className={`px-4 py-1.5 rounded text-[10px] font-black tracking-widest transition-all ${
        active
          ? "bg-[#BF953F] text-black shadow-[0_0_10px_rgba(191,149,63,0.3)]"
          : "text-gray-500"
      }`}
    >
      {label}
    </div>
  );
}

function DetailItem({ label, value }: DetailItemProps) {
  return (
    <div className="flex justify-between text-xs">
      <span className="text-gray-500">{label}</span>
      <span className="text-white font-mono">{value}</span>
    </div>
  );
}

function ActionButton({ fKey, label, icon, onClick }: ActionButtonProps) {
  return (
    <button
      onClick={onClick}
      className="flex items-center justify-between p-4 bg-[#111111] border border-white/5 rounded-xl hover:border-[#BF953F]/50 group transition-all active:bg-white/5"
    >
      <div className="flex items-center gap-3">
        <span className="text-[#BF953F] group-hover:scale-110 transition-transform">
          {icon}
        </span>
        <span className="text-xs text-gray-300 font-bold uppercase tracking-wide">
          {label}
        </span>
      </div>
      <span className="text-[10px] font-mono text-gray-600 group-hover:text-white px-2 py-0.5 bg-black/50 rounded border border-white/5">
        {fKey}
      </span>
    </button>
  );
}
