import { getProducts } from '@/api/queries';
import { ProductCard } from '@/components/shared';
import { Ionicons } from '@expo/vector-icons';
import { useInfiniteQuery } from '@tanstack/react-query';
import React, { forwardRef, useCallback, useImperativeHandle } from 'react';
import { ActivityIndicator, Text, View } from 'react-native';

export interface LatestProductsHandle {
  loadMore: () => void;
  hasMore: boolean;
  isLoadingMore: boolean;
}

const LatestProducts = forwardRef<LatestProductsHandle>((props, ref) => {
  const {
    data,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
    isLoading,
    isError,
    error,
  } = useInfiniteQuery({
    queryKey: ['products', 'latest'],
    queryFn: async ({ pageParam = 1 }) => {
      const result = await getProducts({ 
        page: pageParam, 
        per_page: 10, 
        sort: 'id_desc' 
      });
      return result;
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

  const loadMore = useCallback(() => {
    if (hasNextPage && !isFetchingNextPage) {
      fetchNextPage();
    }
  }, [hasNextPage, isFetchingNextPage, fetchNextPage]);

  // Expose methods to parent
  useImperativeHandle(ref, () => ({
    loadMore,
    hasMore: hasNextPage || false,
    isLoadingMore: isFetchingNextPage,
  }));

  const handleViewProduct = (productId: number) => {
    console.log('View product:', productId);
  };

  const handleAddToCart = (productId: number) => {
    console.log('Add to cart:', productId);
  };

  if (isLoading) {
    return (
      <View className="mt-6 px-2">
        <View className="flex-row justify-between items-center px-2 mb-4">
          <View>
            <Text className="font-heading text-heading text-xl">
              Latest Products
            </Text>
            <Text className="font-body text-default text-xs mt-1">
              Our newest items
            </Text>
          </View>
        </View>
        <View className="py-20 items-center">
          <ActivityIndicator size="large" color="#3fbbc0" />
          <Text className="font-body text-muted text-sm mt-4">Loading products...</Text>
        </View>
      </View>
    );
  }

  if (isError) {
    return (
      <View className="mt-6 px-2">
        <View className="flex-row justify-between items-center px-2 mb-4">
          <View>
            <Text className="font-heading text-heading text-xl">
              Latest Products
            </Text>
          </View>
        </View>
        <View className="py-20 items-center px-4">
          <Ionicons name="alert-circle-outline" size={64} color="#ff4444" />
          <Text className="font-heading text-heading text-lg mt-4">Error Loading Products</Text>
          <Text className="font-body text-muted text-sm mt-2 text-center">
            {error?.message || 'Something went wrong'}
          </Text>
        </View>
      </View>
    );
  }

  if (products.length === 0) {
    return (
      <View className="mt-6 px-2">
        <View className="flex-row justify-between items-center px-2 mb-4">
          <View>
            <Text className="font-heading text-heading text-xl">
              Latest Products
            </Text>
          </View>
        </View>
        <View className="py-20 items-center px-4">
          <Ionicons name="cube-outline" size={64} color="#CCCCCC" />
          <Text className="font-heading text-heading text-lg mt-4">No Products Found</Text>
          <Text className="font-body text-muted text-sm mt-2 text-center">
            There are no products available at the moment.
          </Text>
        </View>
      </View>
    );
  }

  return (
    <View className="mt-6 px-2">
      {/* Section Header */}
      <View className="flex-row justify-between items-center px-2 mb-4">
        <View>
          <Text className="font-heading text-heading text-xl">
            Latest Products
          </Text>
          <Text className="font-body text-default text-xs mt-1">
            Our newest items
          </Text>
        </View>
      </View>

      {/* Products Grid */}
      <View className="flex-row flex-wrap">
        {products.map((item, index) => (
          <View key={`${item.id}-${index}`} className="w-1/2">
            <ProductCard
              id={item.id}
              name={item.name}
              model={item.sku}
              specs={[
                `Length: ${item.dimensions.length}`,
                `Width: ${item.dimensions.width}`,
              ]}
              description={item.description}
              image={item.image_url_thumbnail}
              price_formatted={item.price_formatted}
              onView={() => handleViewProduct(item.id)}
              onAddToCart={() => handleAddToCart(item.id)}
            />
          </View>
        ))}
      </View>

      {/* Loading More Indicator */}
      {isFetchingNextPage && (
        <View className="py-6 items-center">
          <ActivityIndicator size="small" color="#3fbbc0" />
          <Text className="font-body text-muted text-xs mt-2">Loading more products...</Text>
        </View>
      )}

      {/* End of List */}
      {!hasNextPage && products.length > 0 && (
        <View className="py-6 items-center">
          <View className="w-16 h-0.5 bg-default/20 rounded-full mb-2" />
          <Text className="font-body text-muted text-xs">
            No more products
          </Text>
        </View>
      )}
    </View>
  );
});

export default LatestProducts;