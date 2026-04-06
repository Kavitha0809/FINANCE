import React from 'react';
import { useStore } from '../../store/useStore';
import { TRANSACTION_TYPES } from '../../utils/mockData';
import { cn } from '../../utils/formatters';
import { ChevronDown } from 'lucide-react';

export default function TransactionFilters() {
  const { filters, setFilter } = useStore();

  const types = ['All Types', ...TRANSACTION_TYPES];

  return (
    <div className="bg-surface-container-low rounded-xl p-2 flex items-center gap-2 mb-6">
      <div className="flex-1 flex gap-2 overflow-x-auto no-scrollbar">
        {types.map((type) => (
          <button
            key={type}
            onClick={() => setFilter('type', type)}
            className={cn(
              'px-4 py-2 rounded-lg text-sm transition-all duration-200 whitespace-nowrap',
              filters.type === type
                ? 'bg-surface-container-lowest font-bold text-primary shadow-sm'
                : 'font-medium text-on-surface-variant hover:bg-surface-variant/50'
            )}
          >
            {type}
          </button>
        ))}
      </div>

      <div className="h-8 w-[1px] bg-outline-variant/20 mx-2 hidden md:block"></div>

      <div className="flex gap-2">
        <div className="relative">
          <select
            value={filters.dateRange}
            onChange={(e) => setFilter('dateRange', e.target.value)}
            className="appearance-none bg-surface-container-lowest border-none rounded-lg py-2 pl-4 pr-10 text-sm font-medium text-on-surface focus:ring-0 shadow-sm cursor-pointer"
          >
            <option>Last 30 Days</option>
            <option>Last Quarter</option>
            <option>Year to Date</option>
            <option>Custom Range</option>
          </select>
          <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-on-surface-variant pointer-events-none" />
        </div>

        <div className="relative">
          <select
            value={filters.source}
            onChange={(e) => setFilter('source', e.target.value)}
            className="appearance-none bg-surface-container-lowest border-none rounded-lg py-2 pl-4 pr-10 text-sm font-medium text-on-surface focus:ring-0 shadow-sm cursor-pointer"
          >
            <option>All Sources</option>
            <option>JPM Chase</option>
            <option>Fidelity</option>
            <option>WealthWise Direct</option>
          </select>
          <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-on-surface-variant pointer-events-none" />
        </div>
      </div>
    </div>
  );
}
