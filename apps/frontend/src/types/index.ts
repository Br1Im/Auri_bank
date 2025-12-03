// Common types for the frontend

export interface User {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  phoneNumber: string;
  twoFactorEnabled: boolean;
  kycStatus: 'pending' | 'verified' | 'rejected';
  createdAt: string;
}

export interface Account {
  id: string;
  userId: string;
  currency: string;
  type: 'fiat' | 'crypto';
  balance: string;
  availableBalance: string;
  lockedBalance: string;
  address?: string;
  status: 'active' | 'frozen' | 'closed';
  createdAt: string;
}

export interface ApiResponse<T = any> {
  success: boolean;
  data?: T;
  error?: {
    code: string;
    message: string;
    details?: Record<string, any>;
  };
}
