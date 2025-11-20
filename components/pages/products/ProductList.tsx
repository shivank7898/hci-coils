import { getProducts, getProductsByCategory } from '@/api/queries';
import { ProductCard } from '@/components/shared';
import { Ionicons } from '@expo/vector-icons';
import { useInfiniteQuery } from '@tanstack/react-query';
import React from 'react';
import { ActivityIndicator, FlatList, Text, TouchableOpacity, View } from 'react-native';

interface ProductListProps {
  categoryId?: string;
  sortBy: string;
}

export default function ProductList({ categoryId, sortBy }: ProductListProps) {
  const {
    data,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
    isLoading,
    isError,
    error,
    refetch,
  } = useInfiniteQuery({
    queryKey: ['products', 'category', categoryId || 'all', sortBy],
    queryFn: async ({ pageParam = 1 }) => {
      // If no category or "all", use getProducts, otherwise use getProductsByCategory
      if (!categoryId || categoryId === 'all') {
        const result = await getProducts({
          page: pageParam,
          per_page: 10,
        });
        return result;
      } else {
        const result = await getProductsByCategory(categoryId, {
          page: pageParam,
          per_page: 10,
          sort: sortBy as any,
        });
        return result;
      }
    },
    getNextPageParam: (lastPage) => {
      if (lastPage?.pagination?.has_next) {
        return lastPage.pagination.current_page + 1;
      }
      return undefined;
    },
    initialPageParam: 1,
    retry: 1,
  });

  const products = data?.pages.flatMap(page => page?.data || []) || [];

  const handleViewProduct = (productId: number) => {
    console.log('View product:', productId);
    // TODO: Navigate to product detail page
  };

  const handleAddToCart = (productId: number) => {
    console.log('Add to cart:', productId);
    // TODO: Add to cart functionality
  };

  const handleLoadMore = () => {
    if (hasNextPage && !isFetchingNextPage) {
      fetchNextPage();
    }
  };

  const renderProduct = ({ item }: { item: any; index: number }) => (
    <View className="w-1/2">
      <ProductCard
        id={item.id}
        name={item.name}
        dimension_formatted={item.dimensions?.formatted}
        description={item.description}
        image={item.image_url_thumbnail}
        onView={() => handleViewProduct(item.id)}
        onAddToCart={() => handleAddToCart(item.id)}
      />
    </View>
  );

  const renderFooter = () => {
    if (isFetchingNextPage) {
      return (
        <View className="py-6 items-center">
          <ActivityIndicator size="small" color="#3fbbc0" />
          <Text className="font-body text-muted text-xs mt-2">
            Loading more products...
          </Text>
        </View>
      );
    }

    if (!hasNextPage && products.length > 0) {
      return (
        <View className="py-6 items-center">
          <View className="w-16 h-0.5 bg-default/20 rounded-full mb-2" />
          <Text className="font-body text-muted text-xs">
            You've reached the end
          </Text>
        </View>
      );
    }

    return null;
  };

  const renderEmpty = () => (
    <View className="py-20 items-center px-4">
      <View className="w-20 h-20 rounded-2xl bg-accent/10 items-center justify-center mb-4">
        <Ionicons name="cube-outline" size={40} color="#3fbbc0" />
      </View>
      <Text className="font-heading text-heading text-lg mb-2">
        No Products Found
      </Text>
      <Text className="font-body text-muted text-sm text-center">
        There are no products available in this category at the moment.
      </Text>
    </View>
  );

  // Show skeleton loader during initial load
  if (isLoading) {
    return (
        <View className="flex-1 items-center justify-center py-20 px-4">
            <ActivityIndicator size="large" color="#3fbbc0" />
            <Text className="font-body text-muted text-sm mt-4">Loading products...</Text>
        </View>
    );
  }

  if (isError) {
    return (
      <View className="flex-1 items-center justify-center py-20 px-4">
        <View className="w-20 h-20 rounded-2xl bg-red-100 items-center justify-center mb-4">
          <Ionicons name="alert-circle-outline" size={40} color="#ff4444" />
        </View>
        <Text className="font-heading text-heading text-lg mb-2">
          Error Loading Products
        </Text>
        <Text className="font-body text-muted text-sm text-center mb-4">
          {error?.message || 'Something went wrong. Please try again.'}
        </Text>
        <TouchableOpacity
          onPress={() => refetch()}
          className="bg-accent px-6 py-2.5 rounded-lg"
        >
          <Text className="font-subheading text-contrast text-sm">
            Retry
          </Text>
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <FlatList
      data={products}
      keyExtractor={(item, index) => `${item.id}-${index}`}
      renderItem={renderProduct}
      numColumns={2}
      contentContainerStyle={{ paddingHorizontal: 8, paddingTop: 8, paddingBottom: 100 }}
      showsVerticalScrollIndicator={false}
      onEndReached={handleLoadMore}
      onEndReachedThreshold={0.5}
      ListFooterComponent={renderFooter}
      ListEmptyComponent={renderEmpty}
    />
  );
}
