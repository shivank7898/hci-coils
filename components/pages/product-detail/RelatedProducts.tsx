import { getProductsByCategory } from '@/api/queries';
import { ProductCard } from '@/components/shared';
import { Ionicons } from '@expo/vector-icons';
import { useQuery } from '@tanstack/react-query';
import React from 'react';
import { ActivityIndicator, FlatList, Text, View } from 'react-native';

interface RelatedProductsProps {
  category: string;
  currentProductId: number;
}

export default function RelatedProducts({ category, currentProductId }: RelatedProductsProps) {
  const { data, isLoading, isError } = useQuery({
    queryKey: ['products', 'related', category],
    queryFn: async () => {
      const result = await getProductsByCategory(category, {
        page: 1,
        per_page: 10,
        sort: 'id_desc',
      });
      // Filter out current product
      return {
        ...result,
        data: result?.data?.filter(p => p.id !== currentProductId) || [],
      };
    },
    enabled: !!category,
  });

  const products = data?.data || [];

  const handleAddToCart = (productId: number) => {
    console.log('Add to cart:', productId);
    // TODO: Add to cart functionality
  };

  if (isLoading) {
    return (
      <View className="py-6">
        <ActivityIndicator size="small" color="#3fbbc0" />
      </View>
    );
  }

  if (isError || products.length === 0) {
    return null;
  }

  return (
    <View className="mt-6">
      {/* Section Header */}
      <View className="px-4 mb-4">
        <View className="flex-row items-center gap-2 mb-2">
          <View className="w-8 h-8 rounded-lg bg-accent/10 items-center justify-center">
            <Ionicons name="grid-outline" size={18} color="#3fbbc0" />
          </View>
          <Text className="font-heading text-heading text-lg">
            Similar Products
          </Text>
        </View>
        <Text className="font-body text-muted text-xs">
          More from this category
        </Text>
      </View>

      {/* Horizontal Product List - Same width as ProductList */}
      <FlatList
        horizontal
        data={products}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <View style={{ width: 200 }}>
            <ProductCard
              id={item.id}
              name={item.name}
              dimension_formatted={item.dimensions?.formatted}
              description={item.description}
              image={item.image_url_thumbnail}
              price={item.price}
              onAddToCart={() => handleAddToCart(item.id)}
            />
          </View>
        )}
        contentContainerStyle={{ paddingLeft: 16, paddingRight: 16 }}
        showsHorizontalScrollIndicator={false}
      />
    </View>
  );
}