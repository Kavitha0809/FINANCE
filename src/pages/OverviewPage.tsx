import React from 'react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar, Cell } from 'recharts';
import { format } from 'date-fns';
import { useStore } from '../store/useStore';
import { formatCurrency, formatCompactNumber, cn } from '../utils/formatters';

const incomeExpenseData = [
  { name: 'JAN', income: 4000, expense: 2400 },
  { name: 'FEB', income: 3000, expense: 1398 },
  { name: 'MAR', income: 2000, expense: 9800 },
  { name: 'APR', income: 2780, expense: 3908 },
  { name: 'MAY', income: 1890, expense: 4800 },
  { name: 'JUN', income: 2390, expense: 3800 },
];

const portfolioActivityData = [
  { name: 'Mon', value: 40 },
  { name: 'Tue', value: 60 },
  { name: 'Wed', value: 50 },
  { name: 'Thu', value: 90 },
  { name: 'Fri', value: 70 },
  { name: 'Sat', value: 55 },
  { name: 'Sun', value: 85 },
];

export default function OverviewPage() {
  const { transactions } = useStore();
  const recentTransactions = transactions.slice(0, 3);

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
      {/* Summary Bento Grid */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-surface-container-lowest p-8 rounded-xl ambient-shadow flex flex-col justify-between">
          <div>
            <p className="text-xs font-bold text-on-surface-variant uppercase tracking-widest mb-1">Total Available Balance</p>
            <h2 className="text-4xl font-extrabold tracking-tight text-on-surface">$142,850.42</h2>
          </div>
          <div className="mt-6 flex items-center gap-2">
            <span className="bg-tertiary-fixed text-on-tertiary-fixed px-2 py-0.5 rounded text-[10px] font-bold">+2.4%</span>
            <span className="text-xs text-on-surface-variant/60">vs last month</span>
          </div>
        </div>

        <div className="bg-surface-container-lowest p-8 rounded-xl ambient-shadow">
          <div className="flex justify-between items-start mb-4">
            <div className="p-2 bg-tertiary-fixed/30 rounded-lg">
              <span className="material-symbols-outlined text-tertiary">trending_up</span>
            </div>
          </div>
          <p className="text-sm font-medium text-on-surface-variant">Monthly Income</p>
          <h3 className="text-2xl font-bold mt-1">$12,400.00</h3>
          <div className="mt-4 w-full bg-surface-container rounded-full h-1">
            <div className="bg-tertiary h-1 rounded-full w-[75%]"></div>
          </div>
        </div>

        <div className="bg-surface-container-lowest p-8 rounded-xl ambient-shadow">
          <div className="flex justify-between items-start mb-4">
            <div className="p-2 bg-error-container rounded-lg">
              <span className="material-symbols-outlined text-error">trending_down</span>
            </div>
          </div>
          <p className="text-sm font-medium text-on-surface-variant">Monthly Expenses</p>
          <h3 className="text-2xl font-bold mt-1">$4,120.50</h3>
          <div className="mt-4 w-full bg-surface-container rounded-full h-1">
            <div className="bg-error h-1 rounded-full w-[33%]"></div>
          </div>
        </div>
      </section>

      {/* Main Insights Section */}
      <section className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 bg-surface-container-lowest p-8 rounded-xl ambient-shadow">
          <div className="flex justify-between items-center mb-8">
            <h4 className="text-lg font-bold">Income vs Expenses</h4>
            <div className="flex gap-2">
              <button className="px-3 py-1 text-xs font-bold rounded-full bg-surface-container-high text-on-surface">6 Months</button>
              <button className="px-3 py-1 text-xs font-medium rounded-full text-on-surface-variant hover:bg-surface-container transition-colors">1 Year</button>
            </div>
          </div>
          <div className="h-72 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={incomeExpenseData}>
                <defs>
                  <linearGradient id="colorIncome" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#011ab2" stopOpacity={0.1}/>
                    <stop offset="95%" stopColor="#011ab2" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f1f1" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fontSize: 10, fontWeight: 700, fill: '#9e9e9e'}} dy={10} />
                <Tooltip />
                <Area type="monotone" dataKey="income" stroke="#011ab2" strokeWidth={3} fillOpacity={1} fill="url(#colorIncome)" />
                <Area type="monotone" dataKey="expense" stroke="#ba1a1a" strokeWidth={2} strokeDasharray="5 5" fill="none" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-surface-container-lowest p-8 rounded-xl ambient-shadow">
          <h4 className="text-lg font-bold mb-8">Expense Breakdown</h4>
          <div className="flex flex-col items-center">
            <div className="relative w-48 h-48 mb-8">
              <svg className="w-full h-full transform -rotate-90" viewBox="0 0 36 36">
                <circle cx="18" cy="18" r="15.9" fill="transparent" stroke="#eceef0" strokeWidth="4" />
                <circle cx="18" cy="18" r="15.9" fill="transparent" stroke="#011ab2" strokeWidth="4" strokeDasharray="45 100" strokeDashoffset="0" strokeLinecap="round" />
                <circle cx="18" cy="18" r="15.9" fill="transparent" stroke="#4edea3" strokeWidth="4" strokeDasharray="25 100" strokeDashoffset="-45" strokeLinecap="round" />
                <circle cx="18" cy="18" r="15.9" fill="transparent" stroke="#5d5c76" strokeWidth="4" strokeDasharray="30 100" strokeDashoffset="-70" strokeLinecap="round" />
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <span className="text-xs font-bold text-on-surface-variant/60 uppercase">Total</span>
                <span className="text-xl font-extrabold">$4.1k</span>
              </div>
            </div>
            <div className="w-full space-y-3">
              <div className="flex justify-between items-center text-sm">
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-primary"></div>
                  <span className="text-on-surface-variant">Housing</span>
                </div>
                <span className="font-bold">45%</span>
              </div>
              <div className="flex justify-between items-center text-sm">
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-tertiary-fixed-dim"></div>
                  <span className="text-on-surface-variant">Investments</span>
                </div>
                <span className="font-bold">25%</span>
              </div>
              <div className="flex justify-between items-center text-sm">
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-secondary"></div>
                  <span className="text-on-surface-variant">Lifestyle</span>
                </div>
                <span className="font-bold">30%</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Recent Transactions */}
      <section className="bg-surface-container-lowest p-8 rounded-xl ambient-shadow">
        <div className="flex justify-between items-center mb-6">
          <h4 className="text-lg font-bold">Recent Transactions</h4>
          <button className="text-primary text-sm font-bold flex items-center gap-1 hover:underline">
            View All <span className="material-symbols-outlined text-sm">arrow_forward</span>
          </button>
        </div>
        <div className="space-y-4">
          {recentTransactions.map((t) => (
            <div key={t.id} className="flex items-center justify-between p-4 hover:bg-surface-container-low rounded-lg transition-colors group">
              <div className="flex items-center gap-4">
                <div>
                  <p className="font-bold">{t.name}</p>
                  <p className="text-xs text-on-surface-variant">{format(new Date(t.date), 'MMM dd, yyyy')} • {t.category}</p>
                </div>
              </div>
              <div className="text-right">
                <p className={cn("font-bold", t.amount > 0 ? "text-tertiary" : "text-error")}>
                  {formatCurrency(t.amount)}
                </p>
                <p className="text-[10px] font-bold text-on-surface-variant/40 uppercase">{t.status}</p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
