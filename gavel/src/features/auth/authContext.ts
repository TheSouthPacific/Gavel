import { createContext } from 'react';
import type { User } from 'firebase/auth';

export interface AuthContextValue {
  user: User | null;
  loading: boolean;
  isAuthenticated: boolean;
  devAuthBypass: boolean;
}

export const AuthContext = createContext<AuthContextValue | undefined>(undefined);
