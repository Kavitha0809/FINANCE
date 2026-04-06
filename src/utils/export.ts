import { Transaction } from '../store/useStore';

export function exportToCSV(transactions: Transaction[]) {
  const headers = ['Date', 'Name', 'Reference', 'Type', 'Category', 'Amount', 'Status'];
  const rows = transactions.map((t) => [
    new Date(t.date).toLocaleString(),
    t.name,
    t.ref,
    t.type,
    t.category,
    t.amount,
    t.status,
  ]);

  const csvContent = [
    headers.join(','),
    ...rows.map((row) => row.map((cell) => `"${cell}"`).join(',')),
  ].join('\n');

  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
  const link = document.createElement('a');
  const url = URL.createObjectURL(blob);
  link.setAttribute('href', url);
  link.setAttribute('download', `wealthwise_transactions_${new Date().toISOString().split('T')[0]}.csv`);
  link.style.visibility = 'hidden';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}
