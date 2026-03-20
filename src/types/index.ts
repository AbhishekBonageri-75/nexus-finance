export interface Account {
  id: string;
  institution: string;
  institutionColor: string;
  institutionInitial: string;
  type: string;
  accountNumber: string;
  balance: number;
  balanceLabel: string;
  syncStatus: 'synced' | 'pending' | 'error';
  lastSync: string;
  accentBg: string;
  action: string;
}

export interface Transaction {
  id: string;
  date: string;
  dateLabel: string;
  merchant: string;
  description: string;
  category: string;
  categoryBg: string;
  categoryText: string;
  account: string;
  accountIcon: string;
  amount: number;
  status: 'confirmed' | 'pending' | 'received';
  icon: string;
  iconColor: string;
}

export interface BudgetSubcategory {
  name: string;
  spent: number;
  icon: string;
}

export interface BudgetGroup {
  id: string;
  name: string;
  description: string;
  spent: number;
  limit: number;
  status: 'on-track' | 'over-budget' | 'at-limit';
  subcategories: BudgetSubcategory[];
}

export interface Subscription {
  id: string;
  name: string;
  category: string;
  amount: number;
  billingCycle: string;
  nextBill: string;
  iconBg: string;
  iconUrl: string;
}

export interface Holding {
  id: string;
  name: string;
  ticker: string;
  institution: string;
  shares: number;
  avgPrice: number;
  curPrice: number;
  totalValue: number;
  gainLoss: number;
  iconBg: string;
}

export interface NetWorthPoint {
  month: string;
  value: number;
}

export interface InstitutionChip {
  name: string;
  color: string;
  initial: string;
  value: number;
}

export interface ActivityLog {
  icon: string;
  iconColor: string;
  title: string;
  subtitle: string;
  time: string;
  status: string;
  statusColor: string;
}

export interface Bill {
  name: string;
  initial: string;
  bgColor: string;
  dueLabel: string;
  dueLabelColor: string;
  amount: number;
}
