import ProductsScreen from '@/components/pages/products';
import { useLocalSearchParams } from 'expo-router';

export default function ProductsRoute() {
  const params = useLocalSearchParams<{
    categoryId?: string;
    categoryName?: string;
  }>();

  return (
    <ProductsScreen 
      categoryId={params.categoryId}
      categoryName={params.categoryName}
    />
  );
}

