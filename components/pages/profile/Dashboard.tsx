import { useCartStore } from '@/store';
import { Ionicons } from '@expo/vector-icons';
import React from 'react';
import { ScrollView, Text, View } from 'react-native';

export default function Dashboard() {
  const cartItemsCount = useCartStore((state) => state.getTotalItems());

  // TODO: Fetch from API
  const totalOrders = 11;
  const totalEnquiries = 2;

  const stats = [
    {
      id: 'orders',
      title: 'Total Orders',
      value: totalOrders.toString(),
      description: 'Your total orders placed',
      icon: 'bag-outline' as const,
    },
    {
      id: 'cart',
      title: 'Cart Items',
      value: cartItemsCount.toString(),
      description: 'Items in your cart',
      icon: 'cart-outline' as const,
    },
    {
      id: 'enquiries',
      title: 'Total Enquires',
      value: totalEnquiries.toString(),
      description: 'Your total enquiries placed',
      icon: 'help-circle-outline' as const,
    },
  ];

  return (
    <ScrollView
      className="flex-1 bg-background"
      contentContainerClassName="p-4"
      showsVerticalScrollIndicator={false}
    >
      <View className="flex-row flex-wrap gap-3">
        {stats.map((stat) => (
          <View
            key={stat.id}
            className="bg-surface rounded-xl p-5 border border-default/10 flex-1"
            style={{ minWidth: '45%' }}
          >
            <View className="flex-row items-center justify-between mb-3">
              <View className="w-10 h-10 rounded-lg bg-accent/10 items-center justify-center">
                <Ionicons name={stat.icon} size={22} color="#3fbbc0" />
              </View>
            </View>
            <Text className="font-body text-muted text-xs mb-1">{stat.title}</Text>
            <Text className="font-heading text-accent text-3xl mb-1">{stat.value}</Text>
            <Text className="font-body text-muted text-xs">{stat.description}</Text>
          </View>
        ))}
      </View>
    </ScrollView>
  );
}