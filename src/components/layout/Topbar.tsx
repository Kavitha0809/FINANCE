import React, { useState, useRef, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { Search, ChevronDown, Eye, ShieldCheck } from 'lucide-react';
import { useStore, Role } from '../../store/useStore';
import { cn } from '../../utils/formatters';

export default function Topbar() {
  const { role, setRole, setFilter } = useStore();
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const location = useLocation();

  const isTransactionsPage = location.pathname === '/transactions';

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsDropdownOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const roles: { id: Role; label: string; icon: typeof Eye }[] = [
    { id: 'Viewer', label: 'Viewer', icon: Eye },
    { id: 'Admin', label: 'Admin', icon: ShieldCheck },
  ];

  return (
    <header className="fixed top-0 right-0 h-16 flex justify-between items-center px-4 md:px-8 lg:ml-64 w-full lg:w-[calc(100%-16rem)] bg-white/80 backdrop-blur-md z-30 border-b border-surface-container-low">
      <div className="flex items-center flex-1 max-w-xl ml-12 lg:ml-0">
        <div className="relative w-full group">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-on-surface-variant/50 w-4 h-4" />
          <input
            type="text"
            placeholder="Search transactions, assets, or IDs..."
            className="w-full bg-surface-container-low border-none rounded-full py-2 pl-10 pr-4 text-sm focus:ring-2 ring-primary/20 transition-all placeholder:text-on-surface-variant/40"
            onChange={(e) => setFilter('search', e.target.value)}
          />
        </div>
      </div>

      <div className="flex items-center gap-6">
        {isTransactionsPage && (
          <div className="relative" ref={dropdownRef}>
            <motion.button 
              onClick={() => setIsDropdownOpen(!isDropdownOpen)}
              whileHover={{ scale: 1.02, boxShadow: "0 10px 25px -5px rgba(1, 26, 178, 0.15)" }}
              whileTap={{ scale: 0.98 }}
              className={cn(
                "flex items-center gap-3 px-8 py-2.5 rounded-full transition-all duration-300 shadow-[0_4px_12px_rgba(1,26,178,0.08)] bg-gradient-to-r from-[#011ab2] to-[#2a3bc7] text-white border-none min-h-[44px]"
              )}
            >
              {role === 'Admin' ? <ShieldCheck className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              <span className="text-sm font-bold">{role}</span>
              <ChevronDown className={cn("w-4 h-4 transition-transform duration-200", isDropdownOpen && "rotate-180")} />
            </motion.button>

            <AnimatePresence>
              {isDropdownOpen && (
                <motion.div
                  initial={{ opacity: 0, y: 8, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 8, scale: 0.95 }}
                  transition={{ duration: 0.2, ease: "easeOut" }}
                  className="absolute right-0 mt-2 w-48 bg-white rounded-[16px] shadow-[0_12px_40px_rgba(0,0,0,0.08)] p-2 z-50 backdrop-blur-sm border-none"
                >
                  <div className="flex flex-col gap-1">
                    {roles.map((r) => (
                      <motion.button
                        key={r.id}
                        whileHover={{ scale: 1.01 }}
                        whileTap={{ scale: 0.99 }}
                        onClick={() => {
                          setRole(r.id);
                          setIsDropdownOpen(false);
                        }}
                        className={cn(
                          "flex items-center gap-2 px-4 py-3 rounded-[8px] text-sm font-medium transition-all duration-150 min-h-[40px]",
                          role === r.id
                            ? "bg-gradient-to-r from-[#011ab2] to-[#2a3bc7] text-white"
                            : "text-[#191c1e] hover:bg-[#f2f4f6]"
                        )}
                      >
                        <r.icon className={cn("w-4 h-4", role === r.id ? "text-white" : "text-[#191c1e]")} />
                        {r.label}
                      </motion.button>
                    ))}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        )}
        <div className="h-6 w-[1px] bg-outline-variant/30"></div>
      </div>
    </header>
  );
}
