import type { Rank } from './constants';

export interface Member {
  id: string;
  name: string;
  aadhaarMasked: string;
  mobile: string;
  role: 'admin' | 'member';
  rank: Rank;
  status: 'active' | 'pending' | 'frozen';
  kycStatus: 'pending' | 'verified' | 'rejected';
  joinDate: string;
  validityDate: string;
  sponsorId: string;
  position: 'left' | 'right' | null;
  leftChildId: string | null;
  rightChildId: string | null;
  wallet: number;
  totalEarned: number;
  selfSP: number;
  leftSP: number;
  rightSP: number;
  packageName: string;
  packageAmount: number;
  photoUrl: string | null;
  aadhaarFrontUrl: string | null;
  aadhaarBackUrl: string | null;
}