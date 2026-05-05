import type { Commission } from '@/types';

export const mockCommissions: Commission[] = [
  {
    id: 'CMN001',
    memberId: 'OM5285799',
    type: 'binary',
    amount: 480,
    currency: 'INR',
    status: 'paid',
    date: '2026-04-24',
    transactionId: 'TXN-782345',
  },
  {
    id: 'CMN002',
    memberId: 'OM5285799',
    type: 'direct',
    amount: 750,
    currency: 'INR',
    status: 'paid',
    date: '2026-04-20',
    fromMemberId: 'OM8230042',
    transactionId: 'TXN-781902',
  },
  {
    id: 'CMN003',
    memberId: 'OM5285799',
    type: 'level',
    amount: 320,
    currency: 'INR',
    status: 'paid',
    date: '2026-04-15',
    fromMemberId: 'OM7158301',
    transactionId: 'TXN-780156',
  },
  {
    id: 'CMN004',
    memberId: 'OM5285799',
    type: 'performance',
    amount: 250,
    currency: 'INR',
    status: 'pending',
    date: '2026-04-05',
    transactionId: 'TXN-778901',
  },
  {
    id: 'CMN005',
    memberId: 'OM5285799',
    type: 'binary',
    amount: 520,
    currency: 'INR',
    status: 'paid',
    date: '2026-04-17',
    transactionId: 'TXN-779823',
  },
  {
    id: 'CMN006',
    memberId: 'OM5285799',
    type: 'product_fund',
    amount: 150,
    currency: 'INR',
    status: 'paid',
    date: '2026-04-10',
    transactionId: 'TXN-777654',
  },
  {
    id: 'CMN007',
    memberId: 'OM5285799',
    type: 'level',
    amount: 180,
    currency: 'INR',
    status: 'paid',
    date: '2026-04-01',
    fromMemberId: 'OM7158301',
    transactionId: 'TXN-776432',
  },
  {
    id: 'CMN008',
    memberId: 'OM5285799',
    type: 'binary',
    amount: 390,
    currency: 'INR',
    status: 'paid',
    date: '2026-03-31',
    transactionId: 'TXN-775321',
  },
  {
    id: 'CMN009',
    memberId: 'OM5285799',
    type: 'direct',
    amount: 750,
    currency: 'INR',
    status: 'paid',
    date: '2026-03-25',
    fromMemberId: 'OM7158301',
    transactionId: 'TXN-774198',
  },
  {
    id: 'CMN010',
    memberId: 'OM5285799',
    type: 'performance',
    amount: 500,
    currency: 'INR',
    status: 'paid',
    date: '2026-03-20',
    transactionId: 'TXN-773045',
    breakdown: 'Silver Star Rank Achievement Bonus',
  },
  {
    id: 'CMN011',
    memberId: 'OM5285799',
    type: 'binary',
    amount: 410,
    currency: 'INR',
    status: 'paid',
    date: '2026-03-24',
    transactionId: 'TXN-772892',
  },
  {
    id: 'CMN012',
    memberId: 'OM5285799',
    type: 'level',
    amount: 280,
    currency: 'INR',
    status: 'paid',
    date: '2026-03-15',
    fromMemberId: 'OM7158301',
    transactionId: 'TXN-771234',
  },
];

export const getCommissionsByMemberId = (memberId: string): Commission[] => {
  return mockCommissions.filter((c) => c.memberId === memberId);
};

export const getTotalEarned = (memberId: string): number => {
  return getCommissionsByMemberId(memberId)
    .filter((c) => c.status === 'paid')
    .reduce((sum, c) => sum + c.amount, 0);
};

export const getPendingAmount = (memberId: string): number => {
  return getCommissionsByMemberId(memberId)
    .filter((c) => c.status === 'pending')
    .reduce((sum, c) => sum + c.amount, 0);
};

export const getWithdrawnAmount = (memberId: string): number => {
  return 8340;
};