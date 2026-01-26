import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import React from 'react';
import { Alert, Image, Text, TouchableOpacity, View } from 'react-native';

interface CartItemCardProps {
  id: number;
  name: string;
  dimension_formatted?: string;
  description: string;
  image?: string;
  quantity: number;
  onIncrement: () => void;
  onDecrement: () => void;
  onRemove: () => void;
}

export default function CartItemCard({
  id,
  name,
  dimension_formatted,
  description,
  image,
  quantity,
  onIncrement,
  onDecrement,
  onRemove,
}: CartItemCardProps) {
  const handleRemove = () => {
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
                source={{ uri: image }}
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
                className="w-8 h-8 items-center justify-center"
                activeOpacity={0.7}
              >
                <Ionicons name="remove" size={18} color="#3fbbc0" />
              </TouchableOpacity>

              <View className="px-3">
                <Text className="font-subheading text-base">{quantity}</Text>
              </View>

              <TouchableOpacity
                onPress={onIncrement}
                className="w-8 h-8 items-center justify-center"
                activeOpacity={0.7}
              >
                <Ionicons name="add" size={18} color="#3fbbc0" />
              </TouchableOpacity>
            </View>

            <TouchableOpacity
              onPress={handleRemove}
              className="w-8 h-8 items-center justify-center"
              activeOpacity={0.7}
            >
              <Ionicons name="trash-outline" size={20} color="#ef4444" />
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </View>
  );
}
