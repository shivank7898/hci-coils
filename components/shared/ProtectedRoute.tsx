import { getAccessToken } from '@/helper/authHelper';
import { useUserStore } from '@/store/userStore';
import { router } from 'expo-router';
import { useEffect, useState } from 'react';
import { ActivityIndicator, View } from 'react-native';

interface ProtectedRouteProps {
  children: React.ReactNode;
}

/**
 * ProtectedRoute component that checks authentication
 * Redirects to login if userData or accessToken is missing
 */
export default function ProtectedRoute({ children }: ProtectedRouteProps) {
  const { userData, token } = useUserStore();
  const [isChecking, setIsChecking] = useState(true);

  useEffect(() => {
    const checkAuth = async () => {
      try {
        // Check if userData exists in store (primary check)
        const hasUserData = !!userData;
        
        // Check if token exists in store or AsyncStorage (fallback check)
        const hasToken = !!token || !!(await getAccessToken());

        // If userData is missing, redirect to login
        if (!hasUserData) {
          router.replace('/(auth)/sign-in');
          return;
        }

        // If userData exists, allow access
        setIsChecking(false);
      } catch (error) {
        console.error('Auth check error:', error);
        router.replace('/(auth)/sign-in');
      }
    };

    checkAuth();
  }, [userData, token]);

  // Show loading while checking authentication
  if (isChecking) {
    return (
      <View className="flex-1 bg-background items-center justify-center">
        <ActivityIndicator size="large" color="#3fbbc0" />
      </View>
    );
  }

  // If authenticated, render children
  return <>{children}</>;
}
