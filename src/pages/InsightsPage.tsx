import React from 'react';
import { useStore } from '../store/useStore';
import { TrendingUp, TrendingDown, Target, Zap } from 'lucide-react';
import TransactionTable from '../components/transactions/TransactionTable';

export default function InsightsPage() {
  // Ensure we are getting the transactions array correctly
  const transactions = useStore((state) => state.transactions) || [];

  // Filter for large transactions as an "insight"
  const largeTransactions = transactions.filter(t => Math.abs(t.amount) > 1000);

  return (
    <div className="p-8 max-w-7xl mx-auto">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-on-surface mb-2">Financial Insights</h1>
        <p className="text-on-surface-variant">AI-powered analysis of your spending and investments.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
        <InsightCard icon={TrendingUp} title="Income Growth" value="+12.5%" desc="Vs last month" color="text-green-600" />
        <InsightCard icon={TrendingDown} title="Spending" value="-4.2%" desc="Good progress!" color="text-blue-600" />
        <InsightCard icon={Target} title="Savings Goal" value="82%" desc="Almost there" color="text-purple-600" />
        <InsightCard icon={Zap} title="Optimization" value="Save $120" desc="Switch utilities" color="text-amber-600" />
      </div>

      <div className="bg-white rounded-2xl border border-outline-variant/30 overflow-hidden shadow-sm">
        <div className="p-6 border-b border-outline-variant/20">
          <h2 className="text-lg font-bold">Flagged Transactions</h2>
          <p className="text-sm text-on-surface-variant">Unusual or large activity requiring review.</p>
        </div>
        {/* Pass the filtered array here */}
        <TransactionTable transactions={largeTransactions} />
      </div>
    </div>
  );
}

function InsightCard({ icon: Icon, title, value, desc, color }: any) {
  return (
    <div className="bg-white p-6 rounded-2xl border border-outline-variant/30 shadow-sm">
      <div className={`w-10 h-10 rounded-xl bg-surface-container-high flex items-center justify-center mb-4 ${color}`}>
        <Icon className="w-6 h-6" />
      </div>
      <h3 className="text-sm font-medium text-on-surface-variant mb-1">{title}</h3>
      <div className="text-2xl font-bold text-on-surface mb-1">{value}</div>
      <p className="text-xs text-on-surface-variant/60">{desc}</p>
    </div>
  );
}