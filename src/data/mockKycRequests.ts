import type { KYCRequest } from '@/types';

export const mockKycRequests: KYCRequest[] = [
  {
    id: 'KYC001',
    applicantName: 'Vikram Singh',
    aadhaar: '2345-6789-0123',
    mobile: '9876543210',
    dob: '1990-05-15',
    submittedBy: 'OM5285799',
    submittedAt: '2026-04-25T10:30:00Z',
    status: 'pending',
    uidaiVerified: true,
    aadhaarFrontUrl: '/documents/aadhaar-front-001.jpg',
    aadhaarBackUrl: '/documents/aadhaar-back-001.jpg',
    livePhotoUrl: '/documents/live-001.jpg',
    placementParentId: 'OM5285799',
    placementPosition: 'left',
  },
  {
    id: 'KYC002',
    applicantName: 'Sunita Devi',
    aadhaar: '3456-7890-1234',
    mobile: '9876543211',
    dob: '1985-08-22',
    submittedBy: 'OM5285799',
    submittedAt: '2026-04-24T14:45:00Z',
    status: 'pending',
    uidaiVerified: true,
    aadhaarFrontUrl: '/documents/aadhaar-front-002.jpg',
    aadhaarBackUrl: '/documents/aadhaar-back-002.jpg',
    livePhotoUrl: '/documents/live-002.jpg',
    placementParentId: 'OM5285799',
    placementPosition: 'right',
  },
  {
    id: 'KYC003',
    applicantName: 'Rahul Verma',
    aadhaar: '4567-8901-2345',
    mobile: '9876543212',
    dob: '1992-11-30',
    submittedBy: 'OM3737342',
    submittedAt: '2026-04-20T09:15:00Z',
    status: 'verified',
    uidaiVerified: true,
    verifiedAt: '2026-04-21T11:00:00Z',
    aadhaarFrontUrl: '/documents/aadhaar-front-003.jpg',
    aadhaarBackUrl: '/documents/aadhaar-back-003.jpg',
    livePhotoUrl: '/documents/live-003.jpg',
    placementParentId: 'OM3737342',
    placementPosition: 'left',
  },
  {
    id: 'KYC004',
    applicantName: 'Meena Kumari',
    aadhaar: '5678-9012-3456',
    mobile: '9876543213',
    dob: '1988-03-18',
    submittedBy: 'OM3737342',
    submittedAt: '2026-04-18T16:20:00Z',
    status: 'rejected',
    rejectionReason: 'Documents not clearly readable. Please resubmit.',
    uidaiVerified: false,
    aadhaarFrontUrl: '/documents/aadhaar-front-004.jpg',
    aadhaarBackUrl: '/documents/aadhaar-back-004.jpg',
    livePhotoUrl: '/documents/live-004.jpg',
    placementParentId: 'OM3737342',
    placementPosition: 'right',
  },
];

export const getKycRequestsByStatus = (status: KYCRequest['status']): KYCRequest[] => {
  return mockKycRequests.filter((k) => k.status === status);
};

export const getPendingKycCount = (): number => {
  return mockKycRequests.filter((k) => k.status === 'pending').length;
};