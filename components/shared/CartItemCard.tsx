import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import React, { useState } from 'react';
import {
  ActivityIndicator,
  Alert,
  Image,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';

interface CartItemCardProps {
  id: number;
  name: string;
  dimension_formatted?: string;
  description: string;
  image?: string;
  quantity: number;
  isUpdatingQuantity?: boolean;
  isRemoving?: boolean;
  onIncrement: () => void;
  onDecrement: () => void;
  onQuantityChange?: (newQuantity: number) => void;
  onRemove: () => void;
}

const MIN_QUANTITY = 1;
const MAX_QUANTITY = 9999;

export default function CartItemCard({
  id,
  name,
  dimension_formatted,
  description,
  image,
  quantity,
  isUpdatingQuantity = false,
  isRemoving = false,
  onIncrement,
  onDecrement,
  onQuantityChange,
  onRemove,
}: CartItemCardProps) {
  const [isQuantityFocused, setIsQuantityFocused] = useState(false);
  const [quantityInput, setQuantityInput] = useState(String(quantity));

  const handleQuantityBlur = () => {
    const parsed = parseInt(quantityInput.replace(/[^0-9]/g, ''), 10);
    const clamped = Number.isNaN(parsed) || parsed < MIN_QUANTITY
      ? MIN_QUANTITY
      : Math.min(parsed, MAX_QUANTITY);
    setQuantityInput(String(clamped));
    if (onQuantityChange && clamped !== quantity) {
      onQuantityChange(clamped);
    }
    setIsQuantityFocused(false);
  };

  const handleRemove = () => {
    if (isRemoving) return;
    
    Alert.alert(
      'Remove Item',
      'Are you sure you want to remove this item from cart?',
      [
        { text: 'Cancel', style: 'cancel' },
        { text: 'Remove', style: 'destructive', onPress: onRemove },
      ]
    );
  };

  const handleViewProduct = () => {
    router.push(`/(tabs)/product-detail?id=${id}`);
  };

  const cleanImagePath = image?.replace(/^\/backend/, "").replace(/\/{2,}/g, "/");

  const cartItemImage = image?.includes('https') ? image : `${process.env.EXPO_PUBLIC_BACKEND_URL}${cleanImagePath}`;

  return (
    <View className="bg-surface border border-default/10 rounded-2xl p-4 mb-3">
      <View className="flex-row">
        <TouchableOpacity
          onPress={handleViewProduct}
          activeOpacity={0.8}
          className="mr-3"
        >
          <View className="bg-default/5 w-20 h-20 rounded-xl items-center justify-center overflow-hidden">
            {image ? (
              <Image
                source={{ uri: cartItemImage }}
                className="w-full h-full"
                resizeMode="cover"
              />
            ) : (
              <Ionicons name="cube-outline" size={32} color="#CCCCCC" />
            )}
          </View>
        </TouchableOpacity>

        <View className="flex-1">
          <TouchableOpacity onPress={handleViewProduct} activeOpacity={0.8}>
            <Text className="font-subheading text-base mb-2" numberOfLines={1}>
              {dimension_formatted ? `${dimension_formatted} ${name}` : name}
            </Text>
          </TouchableOpacity>

          <Text className="font-body text-default text-xs mb-2" numberOfLines={2}>
            {description}
          </Text>

          <View className="flex-row items-center justify-between">
            <View className="flex-row items-center bg-default/5 rounded-lg">
              <TouchableOpacity
                onPress={onDecrement}
                disabled={isUpdatingQuantity || isRemoving}
                className="w-8 h-8 items-center justify-center"
                activeOpacity={0.7}
                style={{ opacity: isUpdatingQuantity || isRemoving ? 0.5 : 1 }}
              >
                <Ionicons name="remove" size={18} color="#3fbbc0" />
              </TouchableOpacity>

              <TextInput
                value={isQuantityFocused ? quantityInput : String(quantity)}
                onChangeText={(t) => setQuantityInput(t.replace(/[^0-9]/g, ''))}
                onFocus={() => {
                  setQuantityInput(String(quantity));
                  setIsQuantityFocused(true);
                }}
                onBlur={handleQuantityBlur}
                onSubmitEditing={handleQuantityBlur}
                keyboardType="number-pad"
                maxLength={4}
                editable={!isUpdatingQuantity && !isRemoving}
                className="font-subheading text-base text-center min-w-[32px] px-1 py-0"
                style={{ color: '#444444' }}
                selectTextOnFocus
              />

              <TouchableOpacity
                onPress={onIncrement}
                disabled={isUpdatingQuantity || isRemoving}
                className="w-8 h-8 items-center justify-center"
                activeOpacity={0.7}
                style={{ opacity: isUpdatingQuantity || isRemoving ? 0.5 : 1 }}
              >
                <Ionicons name="add" size={18} color="#3fbbc0" />
              </TouchableOpacity>
            </View>

            <TouchableOpacity
              onPress={handleRemove}
              disabled={isRemoving || isUpdatingQuantity}
              className="w-8 h-8 items-center justify-center"
              activeOpacity={0.7}
              style={{ opacity: isRemoving || isUpdatingQuantity ? 0.5 : 1 }}
            >
              {isRemoving ? (
                <ActivityIndicator size="small" color="#ef4444" />
              ) : (
                <Ionicons name="trash-outline" size={20} color="#ef4444" />
              )}
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </View>
  );
}
