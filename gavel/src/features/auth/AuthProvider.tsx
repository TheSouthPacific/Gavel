import { useEffect, useState, type ReactNode } from 'react';
import { onAuthStateChanged, type User } from 'firebase/auth';
import { auth } from '@/firebase';
import { AuthContext } from '@/features/auth/authContext';
import { devAuthBypass } from '@/features/auth/devAuthBypass';
import { LoadingOverlay } from '@/interface/layout/LoadingOverlay';

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(!devAuthBypass);
  const isAuthenticated = user !== null || devAuthBypass;

  useEffect(() => {
    if (devAuthBypass) {
      return;
    }

    return onAuthStateChanged(
      auth,
      (authenticatedUser) => {
        setUser(authenticatedUser);
        setLoading(false);
      },
      (error) => {
        console.error('Unable to determine authentication state:', error);
        setUser(null);
        setLoading(false);
      },
    );
  }, []);

  return (
    <AuthContext.Provider value={{ user, loading, isAuthenticated, devAuthBypass }}>
      {loading ? (
        <div className="h-dvh w-full" role="status" aria-live="polite">
          <LoadingOverlay text="Loading..." />
        </div>
      ) : children}
    </AuthContext.Provider>
  );
}
