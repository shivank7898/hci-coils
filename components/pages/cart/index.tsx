import AnimatedButton, { ButtonState } from '@/components/shared/AnimatedButton';
import CartItemCard from '@/components/shared/CartItemCard';
import { useDebounce } from '@/hooks';
import { useCartStore } from '@/store';
import { CartItem } from '@/types';
import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import React, { useCallback, useEffect, useState } from 'react';
import { Alert, FlatList, Text, TouchableOpacity, useWindowDimensions, View } from 'react-native';
import EmptyCart from './EmptyCart';

const CART_BOTTOM_MAX_WIDTH = 480;
const BIG_SCREEN_BREAKPOINT = 768;

function CartItemRow({
  item,
  updateQuantity,
  removeItem,
  isRemoving,
}: {
  item: CartItem;
  updateQuantity: (id: number, qty: number) => Promise<void>;
  removeItem: (id: number) => void;
  isRemoving: boolean;
}) {
  const [qty, setQty] = useState(item.quantity);
  const [isUpdating, setIsUpdating] = useState(false);
  const debouncedQty = useDebounce(qty, 1000);

  useEffect(() => {
    setQty(item.quantity);
  }, [item.quantity]);

  useEffect(() => {
    if (debouncedQty !== item.quantity) {
      setIsUpdating(true);
      updateQuantity(item.id, debouncedQty)
        .finally(() => {
          setIsUpdating(false);
        });
    }
  }, [debouncedQty, item.id, item.quantity, updateQuantity]);

  return (
    <CartItemCard
      id={item.id}
      name={item.name}
      image={item.image}
      description={item.description}
      dimension_formatted={item.dimension_formatted}
      quantity={qty}
      isUpdatingQuantity={isUpdating}
      isRemoving={isRemoving}
      onIncrement={() => setQty(q => q + 1)}
      onDecrement={() => setQty(q => Math.max(1, q - 1))}
      onQuantityChange={(newQty) => setQty(Math.min(9999, Math.max(1, newQty)))}
      onRemove={() => removeItem(item.id)}
    />
  );
}

export default function CartScreen() {
  const { width } = useWindowDimensions();
  const isBigScreen = width >= BIG_SCREEN_BREAKPOINT;
  const { items, updateQuantity, removeItem, clearCart } = useCartStore();
  const [placeOrderState, setPlaceOrderState] = useState<ButtonState>('idle');
  const [enquiryState, setEnquiryState] = useState<ButtonState>('idle');
  const [removingItems, setRemovingItems] = useState<Set<number>>(new Set());

  const handlePlaceOrder = async () => {
    setPlaceOrderState('loading');
    await new Promise((resolve) => setTimeout(resolve, 800));
    setPlaceOrderState('success');
  };

  const handleEnquiry = async () => {
    setEnquiryState('loading');
    await new Promise((resolve) => setTimeout(resolve, 600));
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
          onPress: async () => await clearCart() 
        },
      ]
    );
  };

  const handleRemove = useCallback(async (productId: number) => {
    setRemovingItems(prev => new Set(prev).add(productId));
    
    try {
      await removeItem(productId);
    } catch (error) {
      // Error handling is done in the store
    } finally {
      setRemovingItems(prev => {
        const newSet = new Set(prev);
        newSet.delete(productId);
        return newSet;
      });
    }
  }, [removeItem]);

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
      <View className="px-4 pt-4 pb-2">
        <View className="flex-row items-center justify-end">
          <View className="flex-1">
            <Text className="font-body text-default text-sm mt-1">
              {items.length} {items.length === 1 ? 'item' : 'items'} in your cart
            </Text>
          </View>
          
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

      <FlatList
        data={items}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <CartItemRow
            item={item}
            updateQuantity={updateQuantity}
            removeItem={handleRemove}
            isRemoving={removingItems.has(item.id)}
          />
        )}
        contentContainerStyle={{
          paddingHorizontal: 16,
          paddingTop: 8,
          paddingBottom: 140,
        }}
        showsVerticalScrollIndicator={false}
      />

      <View className="absolute bottom-0 left-0 right-0 bg-surface border-t border-default/10 px-4 py-4">
        <View
          style={
            isBigScreen
              ? { maxWidth: CART_BOTTOM_MAX_WIDTH, alignSelf: 'center', width: '100%' }
              : { width: '100%' }
          }
        >
        <View className="flex-row gap-3 mb-3">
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
    </View>
  );
}
