"use client";

import React, { useState, useEffect, useTransition } from "react";
import { usePathname } from "next/navigation";
import Sidebar, { UserRole } from "./Sidebar";
import Navbar from "./Navbar";

// Simulated Role - In production, fetch this from NextAuth or your context
const CURRENT_USER_ROLE: UserRole = "manager";

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [, startTransition] = useTransition();
  const pathname = usePathname();

  // Close mobile menu automatically when the route changes
  useEffect(() => {
    startTransition(() => {
      setIsMobileMenuOpen(false);
    });
  }, [pathname]);

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-gray-200 flex font-sans">
      
      {/* MODULAR SIDEBAR */}
      <Sidebar 
        isMobileOpen={isMobileMenuOpen} 
        onCloseMobile={() => setIsMobileMenuOpen(false)} 
        userRole={CURRENT_USER_ROLE}
      />

      <main className="flex-1 flex flex-col min-h-screen overflow-hidden">
        
        {/* MODULAR NAVBAR */}
        <Navbar 
          onOpenMenu={() => setIsMobileMenuOpen(true)} 
          userRole={CURRENT_USER_ROLE}
        />

        {/* PAGE CONTENT */}
        <div className="flex-1 overflow-y-auto p-4 md:p-8 custom-scrollbar">
          {children}
        </div>
        
      </main>
    </div>
  );
}