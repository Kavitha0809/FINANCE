import React from 'react';
import { ShieldCheck, Eye, MoreVertical } from 'lucide-react';
import { cn, formatCurrency } from '../../utils/formatters';
import { Transaction } from '../../store/useStore';

interface Props {
  transactions: Transaction[];
}

export default function TransactionTable({ transactions }: Props) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full text-left border-collapse">
        <thead>
          <tr className="border-b border-outline-variant/30">
            <th className="px-6 py-4 text-xs font-semibold text-on-surface-variant uppercase tracking-wider">Date</th>
            <th className="px-6 py-4 text-xs font-semibold text-on-surface-variant uppercase tracking-wider">Transaction</th>
            <th className="px-6 py-4 text-xs font-semibold text-on-surface-variant uppercase tracking-wider">Type</th>
            <th className="px-6 py-4 text-xs font-semibold text-on-surface-variant uppercase tracking-wider">Amount</th>
            <th className="px-6 py-4 text-xs font-semibold text-on-surface-variant uppercase tracking-wider">Status</th>
            <th className="px-6 py-4 text-xs font-semibold text-on-surface-variant uppercase tracking-wider">Actions</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-outline-variant/10">
          {transactions.map((tr) => (
            <tr key={tr.id} className="hover:bg-surface-container-low transition-colors group">
              <td className="px-6 py-4 text-sm text-on-surface-variant">
                {new Date(tr.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
              </td>
              <td className="px-6 py-4">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-primary/5 flex items-center justify-center">
                    <span className="material-symbols-outlined text-primary text-lg">receipt</span>
                  </div>
                  <div>
                    <div className="text-sm font-medium text-on-surface">{tr.name}</div>
                    <div className="text-xs text-on-surface-variant/60 font-mono">{tr.ref}</div>
                  </div>
                </div>
              </td>
              <td className="px-6 py-4">
                <span className="text-xs font-medium px-2 py-1 rounded-full bg-surface-container-high text-on-surface-variant">
                  {tr.type}
                </span>
              </td>
              <td className={cn("px-6 py-4 text-sm font-semibold", tr.amount >= 0 ? "text-green-600" : "text-on-surface")}>
                {formatCurrency(tr.amount)}
              </td>
              <td className="px-6 py-4">
                <div className="flex items-center gap-1.5 text-xs font-medium text-green-600">
                  <ShieldCheck className="w-3.5 h-3.5" />
                  {tr.status}
                </div>
              </td>
              <td className="px-6 py-4">
                <div className="flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                  <button className="p-1.5 hover:bg-surface-container-high rounded-md text-on-surface-variant"><Eye className="w-4 h-4" /></button>
                  <button className="p-1.5 hover:bg-surface-container-high rounded-md text-on-surface-variant"><MoreVertical className="w-4 h-4" /></button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}