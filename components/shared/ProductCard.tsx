import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { useState } from 'react';
import { Image, Text, TouchableOpacity, View } from 'react-native';
// ... existing code ...

interface ProductCardProps {
  id: number;
  name: string;
  dimension_formatted?: string;
  description: string;
  image?: string;
  onAddToCart: () => void;
}

export default function ProductCard({
  id,
  name,
  dimension_formatted,
  description,
  image,
  onAddToCart,
}: ProductCardProps) {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const handleViewProduct = () => {
    router.push(`/(tabs)/product-detail?id=${id}`);
  };

  const handleAddToCart = () => {
     if (isAuthenticated) {
      onAddToCart();
    } else {
      console.log('Not authenticated, redirecting to sign in');
      router.push('/(auth)/sign-in');
    }
  };

  return (
    <TouchableOpacity 
    onPress={handleViewProduct} 
    activeOpacity={0.9}
    className="flex-1 bg-surface border border-default/10 rounded-2xl overflow-hidden mx-2 mb-4"
    >
      {/* Product Image with Floating Action Buttons */}
      <View className="bg-default/5 h-40 items-center justify-center relative">
        {image ? (
          <Image
            source={{ uri: image }}
            className="w-full h-full"
            resizeMode="cover"
          />
        ) : (
          <Ionicons name="cube-outline" size={48} color="#CCCCCC" />
        )}

        {/* Floating Action Buttons - Right Side */}
        <View className="absolute top-2 right-2 gap-2">
          {/* View Button */}
          <TouchableOpacity
            onPress={handleViewProduct}
            className="bg-surface/95 w-9 h-9 rounded-full items-center justify-center shadow-sm border border-default/10"
            activeOpacity={0.7}>
            <Ionicons name="eye-outline" size={18} color="#3fbbc0" />
          </TouchableOpacity>
        </View>
      </View>

      {/* Product Info */}
      <View className="p-3">
        {/* Dimension + Name */}
        <Text className="font-subheading text-base mb-2" numberOfLines={1}>
          {dimension_formatted ? `${dimension_formatted} ${name}` : name}
        </Text>

        {/* Description */}
        <Text className="font-body text-default text-xs mb-3" numberOfLines={6}>
          {description}
        </Text>

        {/* Add to Cart Button */}
        <TouchableOpacity
          onPress={handleAddToCart}
          className="bg-accent rounded-lg py-2.5 items-center flex-row justify-center gap-1"
          activeOpacity={0.7}>
          <Ionicons name="cart-outline" size={16} color="#ffffff" />
          <Text className="font-subheading text-contrast text-sm">
            Add to Cart
          </Text>
        </TouchableOpacity>
      </View>
    </TouchableOpacity>
  );
}