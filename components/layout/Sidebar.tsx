"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { 
  FaTimes, FaHome, FaUsers, FaMoneyBillWave, 
  FaClipboardList, FaUserShield, FaChevronDown, 
  FaQrcode
} from "react-icons/fa";

/* --- TYPES & CONFIG --- */
export type UserRole = "manager" | "cashier" | "security";

interface SubMenuItem {
  title: string;
  href: string;
}

interface MenuItem {
  title: string;
  icon: React.ReactNode;
  href: string;
  roles: UserRole[];
  subItems?: SubMenuItem[];
}

const MENU_ITEMS: MenuItem[] = [
  { title: "Dashboard", icon: <FaHome />, href: "/", roles: ["manager", "cashier"] },
  { 
    title: "Billing & Transactions", 
    icon: <FaMoneyBillWave />, 
    href: "/billing", 
    roles: ["manager", "cashier"],
    subItems: [
      { title: "Transaction Terminal", href: "/billing" },
      { title: "Credit Issuance", href: "/billing?mode=credit" }
    ]
  },
  { title: "Player Check-In", icon: <FaClipboardList />, href: "/checkin", roles: ["manager", "security", "cashier"] },
  { title: "QR Access Scanner", icon: <FaQrcode />, href: "/footfalls", roles: ["manager", "security"] },
  { title: "User Management", icon: <FaUsers />, href: "/users", roles: ["manager"] },
  { title: "Roles & Config", icon: <FaUserShield />, href: "/config", roles: ["manager"] },
];

interface SidebarProps {
  isMobileOpen: boolean;
  onCloseMobile: () => void;
  userRole: UserRole;
}

/* --- MAIN SIDEBAR EXPORT --- */
export default function Sidebar({ isMobileOpen, onCloseMobile, userRole }: SidebarProps) {
  const pathname = usePathname();

  return (
    <>
      {/* DESKTOP SIDEBAR */}
      <aside className="hidden md:flex flex-col w-64 bg-[#111111] border-r border-white/5 h-screen sticky top-0">
        <SidebarContent pathname={pathname} userRole={userRole} />
      </aside>

      {/* MOBILE OVERLAY & SIDEBAR */}
      <AnimatePresence>
        {isMobileOpen && (
          <>
            <motion.div 
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              className="fixed inset-0 z-40 bg-black/80 md:hidden backdrop-blur-sm"
              onClick={onCloseMobile}
            />
            <motion.aside 
              initial={{ x: "-100%" }} animate={{ x: 0 }} exit={{ x: "-100%" }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
              className="fixed inset-y-0 left-0 z-50 w-64 bg-[#111111] border-r border-white/5 flex flex-col md:hidden shadow-2xl"
            >
              <SidebarContent onClose={onCloseMobile} pathname={pathname} userRole={userRole} />
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  );
}

/* --- INTERNAL SUB-COMPONENTS --- */
function SidebarContent({ onClose, pathname, userRole }: { onClose?: () => void; pathname: string; userRole: UserRole }) {
  return (
    <>
      <div className="h-16 flex items-center justify-between px-6 border-b border-white/5 bg-[#0a0a0a]">
        <Link href="/" className="flex items-center gap-2 group">
          <div className="w-8 h-8 bg-[#BF953F] rounded flex items-center justify-center text-black font-black transition-transform group-hover:scale-105">GD</div>
          <span className="text-[#FBF5B7] font-serif font-bold tracking-widest uppercase text-xs">Admin Panel</span>
        </Link>
        {onClose && <button onClick={onClose} className="text-gray-400 hover:text-white"><FaTimes /></button>}
      </div>

      <nav className="flex-1 overflow-y-auto py-6 px-3 space-y-1 custom-scrollbar">
        {MENU_ITEMS.filter(item => item.roles.includes(userRole)).map((item) => (
          <SidebarItem key={item.href} item={item} pathname={pathname} />
        ))}
      </nav>
    </>
  );
}

function SidebarItem({ item, pathname }: { item: MenuItem; pathname: string }) {
  const hasSubItems = !!(item.subItems && item.subItems.length > 0);
  const isActive = pathname === item.href;
  const isChildActive = item.subItems?.some(sub => pathname === sub.href);
  const [isOpen, setIsOpen] = useState(isChildActive || isActive);

  return (
    <div className="mb-1">
      <Link
        href={item.href}
        onClick={() => hasSubItems && setIsOpen(!isOpen)}
        className={`flex items-center justify-between px-3 py-2.5 rounded-lg transition-all duration-200 group ${
          isActive || isChildActive 
            ? "bg-[#BF953F]/10 text-[#FBF5B7]" 
            : "text-gray-400 hover:bg-white/5 hover:text-white"
        }`}
      >
        <div className="flex items-center gap-3">
          <span className={`text-lg transition-colors ${isActive ? "text-[#BF953F]" : "group-hover:text-[#BF953F]"}`}>
            {item.icon}
          </span>
          <span className="text-sm font-medium tracking-wide">{item.title}</span>
        </div>
        {hasSubItems && (
          <FaChevronDown className={`text-[10px] transition-transform duration-300 ${isOpen ? "rotate-180" : ""}`} />
        )}
      </Link>

      <AnimatePresence>
        {hasSubItems && isOpen && (
          <motion.div 
            initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }}
            className="overflow-hidden ml-9 flex flex-col border-l border-white/5 mt-1"
          >
            {item.subItems?.map((sub) => (
              <Link
                key={sub.href}
                href={sub.href}
                className={`px-4 py-2 text-xs transition-colors rounded-r-md ${
                  pathname === sub.href 
                    ? "text-[#BF953F] font-bold border-l-2 border-[#BF953F] bg-white/[0.02]" 
                    : "text-gray-500 hover:text-gray-200 hover:bg-white/5"
                }`}
              >
                {sub.title}
              </Link>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}