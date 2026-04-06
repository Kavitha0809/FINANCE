import React, { useState, useMemo } from 'react';
import { motion } from 'motion/react';
import { Download, Plus, ChevronRight, ChevronLeft, ShieldCheck, Eye } from 'lucide-react';
import { useStore, Transaction } from '../store/useStore';
import TransactionTable from '../components/transactions/TransactionTable';
import TransactionFilters from '../components/transactions/TransactionFilters';
import TransactionModal from '../components/transactions/TransactionModel';
import { exportToCSV } from '../utils/export';
import { cn } from '../utils/formatters';

export default function TransactionsPage() {
  const { transactions, role, filters, currentPage, pageSize, setPage } = useStore();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingTransaction, setEditingTransaction] = useState<Transaction | null>(null);

  const filteredTransactions = useMemo(() => {
    return transactions.filter((t) => {
      const matchesType = filters.type === 'All Types' || t.type === filters.type;
      const matchesSearch =
        t.name.toLowerCase().includes(filters.search.toLowerCase()) ||
        t.ref.toLowerCase().includes(filters.search.toLowerCase());
      return matchesType && matchesSearch;
    });
  }, [transactions, filters]);

  const totalPages = Math.ceil(filteredTransactions.length / pageSize);
  const paginatedTransactions = useMemo(() => {
    const start = (currentPage - 1) * pageSize;
    return filteredTransactions.slice(start, start + pageSize);
  }, [filteredTransactions, currentPage, pageSize]);

  const handleEdit = (transaction: Transaction) => {
    setEditingTransaction(transaction);
    setIsModalOpen(true);
  };

  const handleNew = () => {
    setEditingTransaction(null);
    setIsModalOpen(true);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-8"
    >
      <div className="flex justify-between items-end">
        <div>
          <nav className="flex items-center gap-2 text-xs text-on-surface-variant/50 mb-2 font-medium">
            <span>Account</span>
            <ChevronRight className="w-3 h-3" />
            <div className="flex items-center gap-1 text-primary font-bold">
              {role === 'Admin' ? <ShieldCheck className="w-3 h-3" /> : <Eye className="w-3 h-3" />}
              <span>{role}</span>
            </div>
          </nav>
          <h2 className="text-4xl font-extrabold tracking-tight text-on-surface mb-1">Transaction History</h2>
          <p className="text-on-surface-variant/70 text-sm">Review and manage your asset movements across all portfolios.</p>
        </div>
        <div className="flex gap-3">
          <button
            onClick={() => exportToCSV(filteredTransactions)}
            className="bg-surface-container-high px-5 py-2.5 rounded-lg text-sm font-semibold text-on-surface flex items-center gap-2 hover:bg-surface-variant transition-colors"
          >
            <Download className="w-4 h-4" />
            Export CSV
          </button>
          {role === 'Admin' && (
            <button
              onClick={handleNew}
              className="bg-primary px-6 py-2.5 rounded-lg text-sm font-bold text-white flex items-center gap-2 shadow-lg shadow-primary/20 hover:bg-primary-container active:scale-[0.98] transition-all"
            >
              <Plus className="w-4 h-4" />
              New Transaction
            </button>
          )}
        </div>
      </div>

      <TransactionFilters />

      <div className="bg-surface-container-lowest rounded-xl shadow-[0_12px_40px_0_rgba(25,28,30,0.04)] overflow-hidden">
        <TransactionTable transactions={paginatedTransactions} onEdit={handleEdit} />

        {filteredTransactions.length > 0 && (
          <div className="px-6 py-4 bg-surface-container-low/20 flex justify-between items-center border-t border-outline-variant/5">
            <span className="text-xs font-medium text-on-surface-variant/70">
              Showing {(currentPage - 1) * pageSize + 1} to {Math.min(currentPage * pageSize, filteredTransactions.length)} of {filteredTransactions.length} transactions
            </span>
            <div className="flex gap-1">
              <button
                disabled={currentPage === 1}
                onClick={() => setPage(currentPage - 1)}
                className="w-8 h-8 flex items-center justify-center rounded bg-surface-container-lowest border border-outline-variant/10 text-on-surface hover:bg-surface-container-high transition-colors disabled:opacity-30"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              {Array.from({ length: totalPages }, (_, i) => i + 1).map((p) => (
                <button
                  key={p}
                  onClick={() => setPage(p)}
                  className={cn(
                    "w-8 h-8 flex items-center justify-center rounded text-xs font-bold transition-all",
                    currentPage === p
                      ? "bg-primary text-white"
                      : "bg-surface-container-lowest border border-outline-variant/10 text-on-surface hover:bg-surface-container-high"
                  )}
                >
                  {p}
                </button>
              ))}
              <button
                disabled={currentPage === totalPages}
                onClick={() => setPage(currentPage + 1)}
                className="w-8 h-8 flex items-center justify-center rounded bg-surface-container-lowest border border-outline-variant/10 text-on-surface hover:bg-surface-container-high transition-colors disabled:opacity-30"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}
      </div>

      <TransactionModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        editingTransaction={editingTransaction}
      />
    </motion.div>
  );
}
