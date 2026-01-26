import { useCartStore } from '@/store';
import React from 'react';
import { Text, View } from 'react-native';

interface ProfileDashboardCardsProps {
  totalOrders?: number;
  totalEnquiries?: number;
}

export default function ProfileDashboardCards({ 
  totalOrders = 11, 
  totalEnquiries = 2 
}: ProfileDashboardCardsProps) {
  const {getTotalItems} = useCartStore();
  const cartItemsCount = getTotalItems();

  const stats = [
    {
      id: 'orders',
      title: 'Total Orders',
      value: totalOrders.toString(),
      description: 'Your total orders placed',
    },
    {
      id: 'cart',
      title: 'Cart Items',
      value: cartItemsCount.toString(),
      description: 'Items in your cart',
    },
    {
      id: 'enquiries',
      title: 'Total Enquires',
      value: totalEnquiries.toString(),
      description: 'Your total enquiries placed',
    },
  ];

  return (
    <View className="flex-row gap-2 mb-4">
      {stats.map((stat) => (
        <View
          key={stat.id}
          className="bg-surface rounded-lg p-3 border border-default/10 flex-1"
        >
          <Text className="font-heading text-accent text-2xl text-center mb-1">
            {stat.value}
          </Text>
          <Text className="font-subheading text-default text-sm text-center mb-1" numberOfLines={1}>
            {stat.title}
          </Text>
          {/* <Text className="font-body text-muted text-xs text-center" numberOfLines={2}>
            {stat.description}
          </Text> */}
        </View>
      ))}
    </View>
  );
}