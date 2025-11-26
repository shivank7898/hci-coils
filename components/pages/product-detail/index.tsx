import { getProductById } from '@/api/queries';
import Breadcrumb from '@/components/shared/Breadcrumb';
import { Ionicons } from '@expo/vector-icons';
import { useQuery } from '@tanstack/react-query';
import React from 'react';
import { ActivityIndicator, Image, ScrollView, Text, TouchableOpacity, View } from 'react-native';
import RelatedProducts from './RelatedProducts';

interface ProductDetailScreenProps {
  productId: number;
}

export default function ProductDetailScreen({ productId }: ProductDetailScreenProps) {
  const { data, isLoading, isError, error } = useQuery({
    queryKey: ['product', productId],
    queryFn: async () => await getProductById(productId),
    enabled: !!productId,
  });

  const product = data?.data;

  const handleAddToCart = () => {
    console.log('Add to cart:', productId);
    // TODO: Add to cart functionality
  };

  if (isLoading) {
    return (
      <View className="flex-1 bg-background">
        <Breadcrumb pageName="Loading..." />
        <View className="flex-1 items-center justify-center">
          <ActivityIndicator size="large" color="#3fbbc0" />
          <Text className="font-body text-muted text-sm mt-4">
            Loading product details...
          </Text>
        </View>
      </View>
    );
  }

  if (isError || !product) {
    return (
      <View className="flex-1 bg-background">
        <Breadcrumb pageName="Error" />
        <View className="flex-1 items-center justify-center px-4">
          <View className="w-20 h-20 rounded-2xl bg-red-100 items-center justify-center mb-4">
            <Ionicons name="alert-circle-outline" size={40} color="#ff4444" />
          </View>
          <Text className="font-heading text-heading text-lg mb-2">
            Product Not Found
          </Text>
          <Text className="font-body text-muted text-sm text-center">
            {error?.message || 'Could not load product details'}
          </Text>
        </View>
      </View>
    );
  }

  // Clean up the image URL
  const imageUrl = product.image_url?.replace(/([^:]\/)\/+/g, '$1');

  return (
    <View className="flex-1 bg-background">
      <Breadcrumb pageName={product.name} />
      
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 20 }}
      >
        {/* Product Image */}
        <View className="bg-default/5 h-80 items-center justify-center">
          {imageUrl ? (
            <Image
              source={{ uri: imageUrl }}
              style={{ width: '100%', height: '100%' }}
              resizeMode="contain"
            />
          ) : (
            <Ionicons name="cube-outline" size={80} color="#CCCCCC" />
          )}
        </View>

        {/* Product Details */}
        <View className="px-4 py-6">
          {/* Product Name & Dimensions (Same as Product Card) */}
          <View className="mb-4">
            <Text className="font-heading text-heading text-base mb-2">
              {product.dimensions?.formatted ? `${product.dimensions.formatted} ${product.name}` : product.name}
            </Text>
            
            {/* SKU & HSN */}
            <View className="flex-row items-center gap-2">
              <View className="bg-accent/10 px-3 py-1 rounded-lg">
                <Text className="font-body text-accent text-xs">
                  SKU: {product.sku}
                </Text>
              </View>
              <View className="bg-surface border border-default/10 px-3 py-1 rounded-lg">
                <Text className="font-body text-default text-xs">
                  HSN: {product.hsn_code}
                </Text>
              </View>
            </View>
          </View>

          {/* Description */}
          <View className="bg-surface border border-default/10 rounded-2xl p-5 mb-4">
            <View className="flex-row items-center gap-2 mb-3">
              <View className="w-8 h-8 rounded-lg bg-accent/10 items-center justify-center">
                <Ionicons name="information-circle-outline" size={18} color="#3fbbc0" />
              </View>
              <Text className="font-subheading text-base">
                Description
              </Text>
            </View>
            <Text className="font-body text-default text-sm leading-6">
              {product.description}
            </Text>
          </View>

          {/* Add to Cart Button */}
          <TouchableOpacity
            onPress={handleAddToCart}
            className="bg-accent rounded-lg py-4 items-center flex-row justify-center gap-2"
            activeOpacity={0.8}
          >
            <Ionicons name="cart-outline" size={20} color="#ffffff" />
            <Text className="font-heading text-contrast text-base">
              Add to Cart
            </Text>
          </TouchableOpacity>
        </View>

        {/* Related Products */}
        <RelatedProducts category={product.category} currentProductId={product.id} />
      </ScrollView>
    </View>
  );
}
