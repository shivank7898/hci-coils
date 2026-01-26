import { Ionicons } from '@expo/vector-icons';
import React from 'react';
import { Text, TouchableOpacity, View } from 'react-native';

export type OrderStatus = 'completed' | 'pending';

interface OrderCardProps {
  orderId: string;
  date: string;
  items: string;
  status: OrderStatus;
  onView: () => void;
  onAction: () => void;
  actionButtonText: string;
  actionButtonIcon: keyof typeof Ionicons.glyphMap;
}

export default function OrderCard({
  orderId,
  date,
  items,
  status,
  onView,
  onAction,
  actionButtonText,
  actionButtonIcon,
}: OrderCardProps) {
  const statusConfig = {
    completed: {
      bg: 'bg-green-50',
      text: 'text-green-700',
      label: 'Completed',
    },
    pending: {
      bg: 'bg-orange-50',
      text: 'text-orange-700',
      label: 'Pending',
    },
  };

  const config = statusConfig[status];

  return (
    <View className="bg-surface rounded-xl p-4 border border-default/10 mb-3">
      {/* Order ID and Date Row */}
      <View className="flex-row items-center justify-between mb-3">
        <View className="flex-1">
          <Text className="font-heading text-heading text-sm mb-1">{orderId}</Text>
          <Text className="font-body text-muted text-xs">{date}</Text>
        </View>
        <View className={`${config.bg} px-3 py-1 rounded-full`}>
          <Text className={`font-subheading ${config.text} text-xs`}>{config.label}</Text>
        </View>
      </View>

      {/* Items */}
      <View className="mb-3">
        <Text className="font-body text-muted text-xs mb-1">Items</Text>
        <Text className="font-body text-default text-sm">{items}</Text>
      </View>

      {/* Action Buttons */}
      <View className="flex-row gap-2">
        <TouchableOpacity
          onPress={onView}
          className="flex-1 bg-accent rounded-lg py-2.5 flex-row items-center justify-center gap-2"
          activeOpacity={0.8}
        >
          <Ionicons name="eye-outline" size={18} color="#ffffff" />
          <Text className="font-subheading text-white text-sm">View</Text>
        </TouchableOpacity>

        <TouchableOpacity
          onPress={onAction}
          className="flex-1 bg-green-500 rounded-lg py-2.5 flex-row items-center justify-center gap-2"
          activeOpacity={0.8}
        >
          <Ionicons name={actionButtonIcon} size={18} color="#ffffff" />
          <Text className="font-subheading text-white text-sm">{actionButtonText}</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}