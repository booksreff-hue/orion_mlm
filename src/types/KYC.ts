export interface KYCRequest {
  id: string;
  applicantName: string;
  aadhaar: string;
  mobile: string;
  dob: string;
  submittedBy: string;
  submittedAt: string;
  status: 'pending' | 'verified' | 'rejected' | 'resubmission_requested';
  rejectionReason?: string;
  verifiedAt?: string;
  uidaiVerified: boolean;
  aadhaarFrontUrl: string;
  aadhaarBackUrl: string;
  livePhotoUrl: string;
  placementParentId: string;
  placementPosition: 'left' | 'right';
}