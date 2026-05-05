import type { CommissionType } from './constants';

export interface Commission {
  id: string;
  memberId: string;
  type: CommissionType;
  amount: number;
  currency: 'INR';
  status: 'paid' | 'pending' | 'processing';
  date: string;
  fromMemberId?: string;
  transactionId: string;
  breakdown?: string;
}