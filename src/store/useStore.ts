import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { generateMockTransactions } from '../utils/mockData';

export type Role = 'Admin' | 'Viewer';

export interface Transaction {
  id: string;
  date: string;
  name: string;
  ref: string;
  icon: string;
  type: string;
  category: string;
  amount: number;
  status: string;
}

export interface Filters {
  type: string;
  dateRange: string;
  source: string;
  search: string;
}

interface WealthWiseState {
  role: Role;
  transactions: Transaction[];
  filters: Filters;
  currentPage: number;
  pageSize: number;
  setRole: (role: Role) => void;
  addTransaction: (transaction: Omit<Transaction, 'id'>) => void;
  editTransaction: (id: string, transaction: Partial<Transaction>) => void;
  deleteTransaction: (id: string) => void;
  setFilter: (key: keyof Filters, value: string) => void;
  setPage: (page: number) => void;
}

export const useStore = create<WealthWiseState>()(
  persist(
    (set) => ({
      role: 'Viewer',
      transactions: generateMockTransactions(30),
      filters: {
        type: 'All Types',
        dateRange: 'Last 30 Days',
        source: 'All Sources',
        search: '',
      },
      currentPage: 1,
      pageSize: 4,

      setRole: (role) => set({ role }),

      addTransaction: (transaction) =>
        set((state) => ({
          transactions: [
            { ...transaction, id: `tr-${Date.now()}` },
            ...state.transactions,
          ],
        })),

      editTransaction: (id, updatedTransaction) =>
        set((state) => ({
          transactions: state.transactions.map((t) =>
            t.id === id ? { ...t, ...updatedTransaction } : t
          ),
        })),

      deleteTransaction: (id) =>
        set((state) => ({
          transactions: state.transactions.filter((t) => t.id !== id),
        })),

      setFilter: (key, value) =>
        set((state) => ({
          filters: { ...state.filters, [key]: value },
          currentPage: 1, // Reset to first page on filter change
        })),

      setPage: (currentPage) => set({ currentPage }),
    }),
    {
      name: 'wealthwise-storage',
    }
  )
);
