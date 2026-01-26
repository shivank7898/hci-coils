import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import React from 'react';
import { Text, TouchableOpacity, View } from 'react-native';

export default function EmptyCart() {
  return (
    <View className="flex-1 items-center justify-center px-8">
      {/* Empty Cart Icon */}
      <View className="mb-6">
        <Ionicons name="cart-outline" size={80} color="#CCCCCC" />
      </View>

      {/* Message */}
      <Text className="font-heading text-heading text-2xl mb-2 text-center">
        Your cart is empty
      </Text>
      <Text className="font-body text-default text-center mb-8">
        Looks like you haven't added any products to your cart yet.
      </Text>

      {/* Continue Shopping Button */}
      <TouchableOpacity
        onPress={() => router.push('/(tabs)/categories')}
        className="bg-accent rounded-lg px-8 py-3.5"
        activeOpacity={0.8}
      >
        <Text className="font-heading text-contrast text-base">
          Continue Shopping
        </Text>
      </TouchableOpacity>
    </View>
  );
}
