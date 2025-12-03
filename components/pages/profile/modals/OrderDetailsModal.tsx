import BaseModal from '@/components/shared/Modal';
import React from 'react';
import { ScrollView, Text, View } from 'react-native';

interface OrderProduct {
  code: string;
  quantity: number;
}

interface OrderDetailsModalProps {
  visible: boolean;
  onClose: () => void;
  orderId: string;
  products: OrderProduct[];
}

export default function OrderDetailsModal({
  visible,
  onClose,
  orderId,
  products,
}: OrderDetailsModalProps) {
  return (
    <BaseModal visible={visible} onClose={onClose} title="Order Details">
      <ScrollView showsVerticalScrollIndicator={false}>
        <View className="mb-4">
          <Text className="font-body text-muted text-xs mb-1">Order ID</Text>
          <Text className="font-heading text-heading text-base">{orderId}</Text>
        </View>

        <View className="mb-4">
          <Text className="font-heading text-heading text-base mb-3">Products</Text>
          {products.map((product, index) => (
            <View
              key={index}
              className="mb-2 pb-2 border-b border-default/10 last:border-b-0"
            >
              <Text className="font-body text-default text-sm">
                {product.code} (Qty: {product.quantity})
              </Text>
            </View>
          ))}
        </View>
      </ScrollView>
    </BaseModal>
  );
}