import React from 'react';
import { useInternetIdentity } from '../hooks/useInternetIdentity';
import { useGetCallerUserProfile } from '../hooks/useQueries';
import ProfileSetupModal from './ProfileSetupModal';
import { Loader2, Lock } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface ProtectedRouteProps {
  children: React.ReactNode;
  requiredRole?: 'student' | 'parent' | 'admin';
}

export default function ProtectedRoute({ children, requiredRole }: ProtectedRouteProps) {
  const { identity, login, loginStatus } = useInternetIdentity();
  const { data: userProfile, isLoading, isFetched } = useGetCallerUserProfile();

  const isAuthenticated = !!identity;
  const isInitializing = loginStatus === 'initializing';

  if (isInitializing || (isAuthenticated && isLoading)) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center">
        <div className="text-center space-y-3">
          <Loader2 className="w-8 h-8 animate-spin text-teal-500 mx-auto" />
          <p className="text-muted-foreground">Loading...</p>
        </div>
      </div>
    );
  }

  if (!isAuthenticated) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center">
        <div className="text-center space-y-6 max-w-sm mx-auto px-4">
          <div className="w-16 h-16 rounded-full bg-teal-100 flex items-center justify-center mx-auto">
            <Lock className="w-8 h-8 text-teal-600" />
          </div>
          <div>
            <h2 className="text-2xl font-display font-bold text-foreground mb-2">Login Required</h2>
            <p className="text-muted-foreground">Please login to access this page.</p>
          </div>
          <Button
            onClick={login}
            className="bg-teal-500 hover:bg-teal-600 text-white px-8"
          >
            Login to Continue
          </Button>
        </div>
      </div>
    );
  }

  const showProfileSetup = isAuthenticated && !isLoading && isFetched && userProfile === null;

  if (showProfileSetup) {
    return <ProfileSetupModal open={true} />;
  }

  if (requiredRole && userProfile && userProfile.role !== requiredRole) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center">
        <div className="text-center space-y-4 max-w-sm mx-auto px-4">
          <div className="w-16 h-16 rounded-full bg-destructive/10 flex items-center justify-center mx-auto">
            <Lock className="w-8 h-8 text-destructive" />
          </div>
          <h2 className="text-2xl font-display font-bold text-foreground">Access Denied</h2>
          <p className="text-muted-foreground">
            You don't have permission to access this page. This area is for {requiredRole}s only.
          </p>
        </div>
      </div>
    );
  }

  return <>{children}</>;
}
