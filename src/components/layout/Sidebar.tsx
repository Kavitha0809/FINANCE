import React, { useState } from 'react';
import { NavLink } from 'react-router-dom';
import { LayoutDashboard, ReceiptText, BarChart3, Bell, HelpCircle, Settings, Menu, X as CloseIcon } from 'lucide-react';
import { cn } from '../../utils/formatters';

const navItems = [
  { icon: LayoutDashboard, label: 'Overview', path: '/' },
  { icon: ReceiptText, label: 'Transactions', path: '/transactions' },
  { icon: BarChart3, label: 'Insights', path: '/insights' },
];

const bottomNavItems = [
  { icon: Bell, label: 'Notifications', path: '/notifications' },
  { icon: HelpCircle, label: 'Help Center', path: '/help' },
  { icon: Settings, label: 'Settings', path: '/settings' },
];

export default function Sidebar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="fixed top-4 left-4 z-50 p-2 bg-white rounded-lg shadow-lg lg:hidden"
      >
        {isOpen ? <CloseIcon className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
      </button>

      <aside className={cn(
        "fixed left-0 top-0 h-full z-40 flex flex-col w-64 bg-surface border-none transition-all duration-300 shadow-[12px_0_40px_0_rgba(25,28,30,0.04)]",
        isOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"
      )}>
        <div className="p-6 pt-10 flex-grow">
          <div className="mb-10 px-4">
            <h1 className="text-xl font-bold tracking-tight text-on-surface">WealthWise</h1>
            <p className="text-[10px] uppercase tracking-[0.2em] text-on-surface-variant/40 font-semibold">
              Asset Management
            </p>
          </div>

          <nav className="space-y-1">
            {navItems.map((item) => (
              <NavLink
                key={item.path}
                to={item.path}
                onClick={() => setIsOpen(false)}
                className={({ isActive }) =>
                  cn(
                    'px-4 py-3 flex items-center gap-3 rounded-lg transition-all duration-200 group',
                    isActive
                      ? 'bg-primary/10 text-primary font-semibold'
                      : 'text-on-surface/60 hover:text-on-surface hover:bg-surface-container-low'
                  )
                }
              >
                <item.icon className={cn('w-5 h-5', 'transition-transform group-hover:scale-110')} />
                <span className="text-sm">{item.label}</span>
              </NavLink>
            ))}
          </nav>
        </div>

        <div className="mt-auto">
          <div className="px-6 pb-6 space-y-1">
            {bottomNavItems.map((item) => (
              <NavLink
                key={item.path}
                to={item.path}
                onClick={() => setIsOpen(false)}
                className="text-on-surface/60 hover:text-on-surface px-4 py-2 flex items-center gap-3 hover:bg-surface-container-low transition-colors rounded-lg text-sm"
              >
                <item.icon className="w-4 h-4" />
                <span>{item.label}</span>
              </NavLink>
            ))}
          </div>

          <div className="bg-surface-container-lowest flex items-center gap-3 border-t border-surface-container p-4 px-6 ambient-shadow">
            <img
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuCSC_t9nOBKxG6xck_5IzD2JZJdMKbSLDIpmLsaGUNfyMVN6yX47YX9YN2Xv6JZq3SiLzCpIS3DzUkmTqoh5OlrBDY5ysTae43pSIA_-U1vIi9qXeMfEX9oswHlMQuxczdpCq9w1C9sYWx8LL_w1SH4df7oVvCMhVWq-afFsXIH3xa6Rcvm61utChGS50gtx2HIswIsAEMzejBokRN5_mXxBOKgHjmyJvcPkVab60mMNQt1xllhtCfWooyWfqsq-JXHe9FlL9zT4ME"
              alt="Jessica Alba"
              className="w-10 h-10 rounded-full object-cover border-2 border-surface-container"
              referrerPolicy="no-referrer"
            />
            <div className="overflow-hidden">
              <p className="text-sm font-bold truncate text-on-surface">Jessica Alba</p>
              <p className="text-[10px] text-on-surface-variant/70 truncate">jessica.alba@gmail.com</p>
            </div>
          </div>
        </div>
      </aside>
    </>
  );
}
