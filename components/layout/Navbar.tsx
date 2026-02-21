"use client";

import React from "react";
import { FaBars } from "react-icons/fa";

interface NavbarProps {
  onOpenMenu: () => void;
  userRole: string;
}

export default function Navbar({ onOpenMenu, userRole }: NavbarProps) {
  return (
    <header className="h-16 bg-[#111111] border-b border-white/5 flex items-center justify-between px-4 md:px-8 sticky top-0 z-30">
      <div className="flex items-center gap-4">
        <button 
          className="md:hidden text-gray-400 hover:text-white transition-colors" 
          onClick={onOpenMenu}
        >
          <FaBars size={20} />
        </button>
        <h1 className="text-lg font-bold text-white hidden md:block tracking-tight">
          Golden Dynasty Workspace
        </h1>
      </div>

      <div className="flex items-center gap-3">
        <div className="text-right hidden sm:block">
          <p className="text-sm font-bold text-white leading-none mb-1">Akash Swarnkar</p>
          <p className="text-[10px] text-[#BF953F] uppercase tracking-widest font-black">
            {userRole}
          </p>
        </div>
        <div className="w-9 h-9 rounded-full bg-gradient-to-tr from-[#BF953F] to-[#FBF5B7] flex items-center justify-center text-black font-black shadow-lg shadow-[#BF953F]/20">
          AS
        </div>
      </div>
    </header>
  );
}