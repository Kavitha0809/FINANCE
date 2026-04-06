import { subDays, format } from 'date-fns';

export const TRANSACTION_CATEGORIES = [
  'Equities',
  'Fixed Income',
  'Cash',
  'Electronics',
  'Investment',
  'Lifestyle',
  'Food',
  'Service Fee',
];

export const TRANSACTION_TYPES = ['Purchase', 'Dividend', 'Sale', 'Service Fee'];
export const TRANSACTION_STATUSES = ['Completed', 'Pending'];

export const generateMockTransactions = (count = 30) => {
  const transactions = [];
  const names = [
    'Vanguard Total Stock Market',
    'Dividend Reinvestment',
    'Treasury Bond Liquidation',
    'Monthly Management Fee',
    'Apple Store',
    'Vanguard Dividend',
    'Nobu Restaurant',
    'Amazon Web Services',
    'Tesla Stock Purchase',
    'Netflix Subscription',
    'Starbucks Coffee',
    'Uber Ride',
    'Airbnb Stay',
    'Microsoft Dividend',
    'Google Cloud',
    'Whole Foods Market',
    'Peloton Membership',
    'Equinox Gym',
    'Spotify Premium',
    'Delta Airlines',
  ];

  const icons = {
    'Vanguard Total Stock Market': 'account_balance',
    'Dividend Reinvestment': 'payments',
    'Treasury Bond Liquidation': 'currency_exchange',
    'Monthly Management Fee': 'shield',
    'Apple Store': 'shopping_bag',
    'Vanguard Dividend': 'trending_up',
    'Nobu Restaurant': 'restaurant',
    'Amazon Web Services': 'cloud',
    'Tesla Stock Purchase': 'electric_car',
    'Netflix Subscription': 'movie',
    'Starbucks Coffee': 'coffee',
    'Uber Ride': 'directions_car',
    'Airbnb Stay': 'home',
    'Microsoft Dividend': 'payments',
    'Google Cloud': 'cloud',
    'Whole Foods Market': 'shopping_cart',
    'Peloton Membership': 'fitness_center',
    'Equinox Gym': 'fitness_center',
    'Spotify Premium': 'music_note',
    'Delta Airlines': 'flight',
  };

  for (let i = 0; i < count; i++) {
    const name = names[i % names.length];
    const type = TRANSACTION_TYPES[Math.floor(Math.random() * TRANSACTION_TYPES.length)];
    const category = TRANSACTION_CATEGORIES[Math.floor(Math.random() * TRANSACTION_CATEGORIES.length)];
    const status = TRANSACTION_STATUSES[Math.floor(Math.random() * TRANSACTION_STATUSES.length)];
    const amount = (Math.random() * 15000 * (Math.random() > 0.5 ? 1 : -1)).toFixed(2);
    const date = subDays(new Date(), Math.floor(Math.random() * 90));

    transactions.push({
      id: `tr-${i + 1}`,
      date: date.toISOString(),
      name,
      ref: `${name.substring(0, 3).toUpperCase()}-${Math.floor(Math.random() * 100000)}`,
      icon: icons[name as keyof typeof icons] || 'receipt',
      type,
      category,
      amount: parseFloat(amount),
      status,
    });
  }

  return transactions.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
};
