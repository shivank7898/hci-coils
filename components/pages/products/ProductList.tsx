import { getProducts, getProductsByCategory } from '@/api/queries';
import { ProductCard } from '@/components/shared';
import { useResponsiveGrid } from '@/hooks';
import { Ionicons } from '@expo/vector-icons';
import { useInfiniteQuery } from '@tanstack/react-query';
import React, { useCallback, useRef } from 'react';
import {
  ActivityIndicator,
  NativeScrollEvent,
  NativeSyntheticEvent,
  ScrollView,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';

interface ProductListProps {
  categoryId?: string;
  sortBy: string;
}

export default function ProductList({ categoryId, sortBy }: ProductListProps) {
  const isLoadingMoreRef = useRef(false);
  const { numColumns, itemWidth, gap } = useResponsiveGrid(32);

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
      if (!categoryId || categoryId === 'all') {
        return await getProducts({
          page: pageParam,
          per_page: 10,
        });
      }
      return await getProductsByCategory(categoryId, {
        page: pageParam,
        per_page: 10,
        sort: sortBy as any,
      });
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

  const products = data?.pages.flatMap((page) => page?.data ?? []) ?? [];

  const handleScroll = useCallback(
    (event: NativeSyntheticEvent<NativeScrollEvent>) => {
      const { layoutMeasurement, contentOffset, contentSize } = event.nativeEvent;
      const distanceFromBottom = contentSize.height - layoutMeasurement.height - contentOffset.y;

      if (distanceFromBottom < 500 && hasNextPage && !isFetchingNextPage && !isLoadingMoreRef.current) {
        isLoadingMoreRef.current = true;
        fetchNextPage();
        setTimeout(() => {
          isLoadingMoreRef.current = false;
        }, 800);
      }
    },
    [hasNextPage, isFetchingNextPage, fetchNextPage]
  );

  // Initial load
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
        <Text className="font-heading text-heading text-lg mb-2">Error Loading Products</Text>
        <Text className="font-body text-muted text-sm text-center mb-4">
          {error?.message || 'Something went wrong. Please try again.'}
        </Text>
        <TouchableOpacity onPress={() => refetch()} className="bg-accent px-6 py-2.5 rounded-lg">
          <Text className="font-subheading text-contrast text-sm">Retry</Text>
        </TouchableOpacity>
      </View>
    );
  }

  if (products.length === 0) {
    return (
      <View className="flex-1 py-20 items-center px-4">
        <View className="w-20 h-20 rounded-2xl bg-accent/10 items-center justify-center mb-4">
          <Ionicons name="cube-outline" size={40} color="#3fbbc0" />
        </View>
        <Text className="font-heading text-heading text-lg mb-2">No Products Found</Text>
        <Text className="font-body text-muted text-sm text-center">
          There are no products available in this category at the moment.
        </Text>
      </View>
    );
  }

  return (
    <ScrollView
      className="flex-1 bg-background"
      contentContainerStyle={{ paddingTop: 8, paddingBottom: 100, paddingHorizontal: 16 }}
      showsVerticalScrollIndicator={false}
      onScroll={handleScroll}
      scrollEventThrottle={400}
    >
      {/* Products Grid - responsive columns on big screens */}
      <View className="flex-row flex-wrap" style={{ gap }}>
        {products.map((item, index) =>
          item?.id != null ? (
            <View key={`${item.id}-${index}`} style={{ width: itemWidth }}>
              <ProductCard
                id={item.id}
                name={item.name}
                dimension_formatted={item.dimensions?.formatted}
                description={item.description}
                image={item.image_url_thumbnail}
              />
            </View>
          ) : null
        )}
      </View>

      {/* Loading More Indicator */}
      {isFetchingNextPage && (
        <View className="py-6 items-center">
          <ActivityIndicator size="small" color="#3fbbc0" />
          <Text className="font-body text-muted text-xs mt-2">Loading more products...</Text>
        </View>
      )}

      {/* End of List */}
      {!hasNextPage && (
        <View className="py-6 items-center">
          <View className="w-16 h-0.5 bg-default/20 rounded-full mb-2" />
          <Text className="font-body text-muted text-xs">You've reached the end</Text>
        </View>
      )}
    </ScrollView>
  );
}
