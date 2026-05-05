export const RANK_ORDER = [
  'new_member',
  'silver_star',
  'gold_star',
  'platinum_star',
  'diamond',
  'crown_diamond',
] as const;

export type Rank = typeof RANK_ORDER[number];

export const RANK_LABELS: Record<Rank, string> = {
  new_member: 'New Member',
  silver_star: 'Silver Star',
  gold_star: 'Gold Star',
  platinum_star: 'Platinum Star',
  diamond: 'Diamond',
  crown_diamond: 'Crown Diamond',
};

export const RANK_STARS: Record<Rank, string> = {
  new_member: '',
  silver_star: '★',
  gold_star: '★★',
  platinum_star: '★★★',
  diamond: '♦♦♦♦',
  crown_diamond: '♛♛♛♛',
};

export const PACKAGES = [
  { id: 'starter', name: 'Starter', amount: 5000, sp: 30 },
  { id: 'growth', name: 'Growth', amount: 10000, sp: 60 },
  { id: 'premium', name: 'Premium', amount: 25000, sp: 120 },
] as const;

export type PackageId = typeof PACKAGES[number]['id'];

export const COMMISSION_TYPES = {
  binary: 'Binary Bonus',
  direct: 'Direct Referral',
  level: 'Level Bonus',
  performance: 'Performance Bonus',
  product_fund: 'Product Fund',
} as const;

export type CommissionType = keyof typeof COMMISSION_TYPES;

export const SESSION_TIMEOUT = 30 * 60 * 1000;
export const SESSION_WARNING = 5 * 60 * 1000;
export const OTP_EXPIRY = 10 * 60 * 1000;
export const MAX_LOGIN_ATTEMPTS = 5;
export const LOCKOUT_DURATION = 15 * 60 * 1000;

export const ID_PREFIX = 'OM';

export const MAX_TREE_DEPTH = 15;
export const TREE_NODE_SIZE = 48;
export const TREE_LEVEL_GAP = 80;