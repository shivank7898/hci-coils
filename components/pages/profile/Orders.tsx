import { useResponsiveGrid } from '@/hooks';
import { Ionicons } from '@expo/vector-icons';
import React, { useState } from 'react';
import { FlatList, Text, useWindowDimensions, View } from 'react-native';
import OrderCard, { OrderStatus } from './OrderCard';
import OrderDetailsModal from './modals/OrderDetailsModal';

// TODO: Replace with API data
const mockOrders = [
  {
    id: 'HCI/25-26/ORD-0027',
    date: 'Nov 26, 2025',
    items: '18/22/4/R/C/R/H/8F (1), 16/18/4/R/C/R/H/8F (1)',
    status: 'completed' as OrderStatus,
    products: [
      { code: '18/22/4/R/C/R/H/8F', quantity: 1 },
      { code: '16/18/4/R/C/R/H/8F', quantity: 1 },
    ],
  },
  {
    id: 'HCI/25-26/ORD-0026',
    date: 'Nov 21, 2025',
    items: '18/22/4/R/C/R/H/8F (1)',
    status: 'completed' as OrderStatus,
    products: [{ code: '18/22/4/R/C/R/H/8F', quantity: 1 }],
  },
  // ... add products to other orders
];

export default function Orders() {
  const [selectedOrder, setSelectedOrder] = useState<{
    id: string;
    products: { code: string; quantity: number }[];
  } | null>(null);

  // TODO: Fetch orders from API
  const orders = mockOrders;

  const handleView = (orderId: string) => {
    const order = orders.find((o) => o.id === orderId);
    if (order && 'products' in order) {
      setSelectedOrder({
        id: order.id,
        products: order.products,
      });
    }
  };

  const handleReorder = (orderId: string) => {
    // TODO: Add items from order to cart
    console.log('Re-order:', orderId);
    // router.push('/(tabs)/cart');
  };

  if (orders.length === 0) {
    return (
      <View className="flex-1 bg-background items-center justify-center p-8">
        <View className="w-20 h-20 rounded-full bg-accent/10 items-center justify-center mb-4">
          <Ionicons name="bag-outline" size={40} color="#3fbbc0" />
        </View>
        <Text className="font-heading text-heading text-lg mb-2">No Orders Yet</Text>
        <Text className="font-body text-muted text-sm text-center">
          Your orders will appear here once you place an order
        </Text>
      </View>
    );
  }

  const { width } = useWindowDimensions();
  const { numColumns, itemWidth, gap } = useResponsiveGrid(32);
  const effectiveNumColumns = width < 768 ? 1 : numColumns;
  const effectiveItemWidth =
    effectiveNumColumns > 1
      ? (width - 32 - gap * (effectiveNumColumns - 1)) / effectiveNumColumns
      : undefined;

  return (
    <>
      <View className="flex-1 bg-background">
        <FlatList
          data={orders}
          keyExtractor={(item) => item.id}
          numColumns={effectiveNumColumns}
          columnWrapperStyle={effectiveNumColumns > 1 ? { gap, marginBottom: gap } : undefined}
          renderItem={({ item }) => (
            <View style={effectiveNumColumns > 1 ? { width: effectiveItemWidth } : undefined}>
              <OrderCard
                orderId={item.id}
                date={item.date}
                items={item.items}
                status={item.status}
                onView={() => handleView(item.id)}
                onAction={() => handleReorder(item.id)}
                actionButtonText="Re-order"
                actionButtonIcon="cart-outline"
              />
            </View>
          )}
          contentContainerStyle={{ padding: 16, paddingBottom: 32 }}
          showsVerticalScrollIndicator={false}
        />
      </View>

      {/* Order Details Modal */}
      {selectedOrder && (
        <OrderDetailsModal
          visible={!!selectedOrder}
          onClose={() => setSelectedOrder(null)}
          orderId={selectedOrder.id}
          products={selectedOrder.products}
        />
      )}
    </>
  );
}