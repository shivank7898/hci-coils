import AnimatedButton, { ButtonState } from '@/components/shared/AnimatedButton';
import CartItemCard from '@/components/shared/CartItemCard';
import { useCartStore } from '@/store';
import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import React, { useState } from 'react';
import { Alert, FlatList, Text, TouchableOpacity, View } from 'react-native';
import EmptyCart from './EmptyCart';

export default function CartScreen() {
  const { items, updateQuantity, removeItem, clearCart } = useCartStore();
  const [placeOrderState, setPlaceOrderState] = useState<ButtonState>('idle');
  const [enquiryState, setEnquiryState] = useState<ButtonState>('idle');

  const handlePlaceOrder = async () => {
    setPlaceOrderState('loading');
    
    // Simulate order processing
    await new Promise((resolve) => setTimeout(resolve, 800));
    
    // TODO: Navigate to order placement or checkout
    console.log('Place Order pressed');
    setPlaceOrderState('success');
  };

  const handleEnquiry = async () => {
    setEnquiryState('loading');
    
    // Simulate enquiry processing
    await new Promise((resolve) => setTimeout(resolve, 600));
    
    // TODO: Submit enquiry about cart products
    console.log('Enquiry submitted for cart items:', items);
    setEnquiryState('success');
  };

  const handleContinueShopping = () => {
    router.push('/(tabs)/categories');
  };

  const handleRemoveAll = () => {
    Alert.alert(
      'Clear Cart',
      'Are you sure you want to remove all items from your cart?',
      [
        { text: 'Cancel', style: 'cancel' },
        { 
          text: 'Remove All', 
          style: 'destructive', 
          onPress: () => clearCart() 
        },
      ]
    );
  };

  // Show empty cart if no items
  if (items.length === 0) {
    return (
      <View className="flex-1 bg-background">
        <EmptyCart />
      </View>
    );
  }

  return (
    <View className="flex-1 bg-background">
      {/* Header with Remove All Button */}
      <View className="px-4 pt-4 pb-2">
        <View className="flex-row items-center justify-end">
          <View className="flex-1">
            {/* <Text className="font-heading text-heading text-2xl">Cart</Text> */}
            <Text className="font-body text-default text-sm mt-1">
              {items.length} {items.length === 1 ? 'item' : 'items'} in your cart
            </Text>
          </View>
          
          {/* Remove All Button */}
          <TouchableOpacity
            onPress={handleRemoveAll}
            className="bg-red-50 px-3 py-2 rounded-lg flex-row items-center gap-1"
            activeOpacity={0.7}
          >
            <Ionicons name="trash-outline" size={16} color="#ef4444" />
            <Text className="font-subheading text-xs" style={{ color: '#ef4444' }}>
              Remove All
            </Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* Cart Items List */}
      <FlatList
        data={items}
        keyExtractor={(item) => item.product.id.toString()}
        renderItem={({ item }) => (
          <CartItemCard
            id={item.product.id}
            name={item.product.name}
            dimension_formatted={item.product.dimensions?.formatted}
            description={item.product.description}
            image={item.product.image_url}
            quantity={item.quantity}
            onIncrement={() => updateQuantity(item.product.id, item.quantity + 1)}
            onDecrement={() => updateQuantity(item.product.id, item.quantity - 1)}
            onRemove={() => removeItem(item.product.id)}
          />
        )}
        contentContainerStyle={{
          paddingHorizontal: 16,
          paddingTop: 8,
          paddingBottom: 140,
        }}
        showsVerticalScrollIndicator={false}
      />

      {/* Bottom Action Buttons */}
      <View className="absolute bottom-0 left-0 right-0 bg-surface border-t border-default/10 px-4 py-4">
        {/* Place Order & Enquiry Buttons - Equal Width */}
        <View className="flex-row gap-3 mb-3">
          {/* Place Order Button - Animated */}
          <View className="flex-1">
            <AnimatedButton
              state={placeOrderState}
              onPress={handlePlaceOrder}
              idleText="Place Order"
              loadingText="Processing..."
              idleIcon="bag-check-outline"
              style={{ height: 48, paddingVertical: 12 }}
              textSize="base"
              iconSize={20}
              onAnimationFinish={() => setPlaceOrderState('idle')}
            />
          </View>

          {/* Enquiry Button - Animated, Equal Width */}
          <View className="flex-1">
            <AnimatedButton
              state={enquiryState}
              onPress={handleEnquiry}
              idleText="Enquiry"
              loadingText="Submitting..."
              idleIcon="help-circle-outline"
              style={{ height: 48, paddingVertical: 12 }}
              textSize="base"
              iconSize={20}
              onAnimationFinish={() => setEnquiryState('idle')}
              backgroundColor="#E6E6E6"
              textColor="#000000"
            />
          </View>
        </View>

        {/* Continue Shopping Button */}
        <TouchableOpacity
          onPress={handleContinueShopping}
          className="bg-green-600 rounded-lg py-3.5 items-center flex-row justify-center gap-2"
          activeOpacity={0.8}
        >
          <Ionicons name="arrow-back" size={20} color="#ffffff" />
          <Text className="font-heading text-contrast text-base">
            Continue Shopping
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}
