export type UserRole = 'admin' | 'cashier' | 'member';
export type BusinessUnit = 'wilco' | 'waserda' | 'kopikilo';

export interface User {
  id: number;
  username: string;
  name: string;
  role: UserRole;
  unit?: BusinessUnit;
}

export interface Transaction {
  id: number;
  member_id: number;
  cashier_id: number;
  amount: number;
  unit: BusinessUnit;
  timestamp: string;
}

export interface MemberStats {
  transactions: Transaction[];
  totalSpent: number;
}

export interface AdminStats {
  totalMembers: number;
  totalTransactions: number;
  unitStats: { unit: BusinessUnit; total: number }[];
}
