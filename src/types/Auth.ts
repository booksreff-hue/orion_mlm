import type { Member } from './Member';

export type Role = 'admin' | 'member';

export interface JWTPayload {
  sub: string;
  role: Role;
  sessionId: string;
  iat: number;
  exp: number;
}

export interface AuthState {
  user: Member | null;
  accessToken: string | null;
  isAuthenticated: boolean;
  sessionId: string | null;
}