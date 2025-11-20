import ProductDetailScreen from '@/components/pages/product-detail';
import { useLocalSearchParams } from 'expo-router';
import { Text, View } from 'react-native';

export default function ProductDetailRoute() {
  const params = useLocalSearchParams<{ id?: string }>();
  const productId = params.id ? parseInt(params.id) : undefined;

  if (!productId) {
    return (
      <View className="flex-1 items-center justify-center bg-background">
        <Text className="font-heading text-heading text-lg">Invalid Product ID</Text>
      </View>
    );
  }

  return <ProductDetailScreen productId={productId} />;
}
