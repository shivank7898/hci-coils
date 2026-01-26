import ProfileScreen from '@/components/pages/profile';
import ProtectedRoute from '@/components/shared/ProtectedRoute';

export default function ProfileRoute() {
  return (
    <ProtectedRoute>
      <ProfileScreen />
    </ProtectedRoute>
  );
}
