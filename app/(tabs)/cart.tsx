import ProtectedRoute from '@/components/shared/ProtectedRoute';
import CartScreen from '@/components/pages/cart';

export default function CartRoute() {
  return (
    <ProtectedRoute>
      <CartScreen />
    </ProtectedRoute>
  );
}
