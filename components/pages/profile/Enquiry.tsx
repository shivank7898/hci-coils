import { Ionicons } from '@expo/vector-icons';
import React, { useState } from 'react';
import { FlatList, Text, View } from 'react-native';
import OrderCard, { OrderStatus } from './OrderCard';
import OrderDetailsModal from './modals/OrderDetailsModal';

// TODO: Replace with API data
const mockEnquiries = [
  {
    id: 'HCI/25-26/ENQ-0027',
    date: 'Nov 26, 2025',
    items: '18/22/4/R/C/R/H/8F (1), 16/18/4/R/C/R/H/8F (1)',
    status: 'completed' as OrderStatus,
    products: [
      { code: '18/22/4/R/C/R/H/8F', quantity: 1 },
      { code: '16/18/4/R/C/R/H/8F', quantity: 1 },
    ],
  },
  {
    id: 'HCI/25-26/ENQ-0026',
    date: 'Nov 21, 2025',
    items: '18/22/4/R/C/R/H/8F (1)',
    status: 'pending' as OrderStatus,
    products: [{ code: '18/22/4/R/C/R/H/8F', quantity: 1 }],
  },
  {
    id: 'HCI/25-26/ENQ-0024',
    date: 'Oct 28, 2025',
    items: '18/22/4/R/C/R/H/8F (1)',
    status: 'pending' as OrderStatus,
    products: [{ code: '18/22/4/R/C/R/H/8F', quantity: 1 }],
  },
];

export default function Enquiry() {
  const [selectedEnquiry, setSelectedEnquiry] = useState<{
    id: string;
    products: { code: string; quantity: number }[];
  } | null>(null);
  // TODO: Fetch enquiries from API
  const enquiries = mockEnquiries;

  const handleView = (enquiryId: string) => {
    const enquiry = enquiries.find((e) => e.id === enquiryId);
    if (enquiry && 'products' in enquiry) {
      setSelectedEnquiry({
        id: enquiry.id,
        products: enquiry.products,
      });
    }
  };

  const handlePlaceOrder = (enquiryId: string) => {
    // TODO: Convert enquiry to order
    console.log('Place order from enquiry:', enquiryId);
    // router.push('/(tabs)/cart');
  };

  if (enquiries.length === 0) {
    return (
      <View className="flex-1 bg-background items-center justify-center p-8">
        <View className="w-20 h-20 rounded-full bg-accent/10 items-center justify-center mb-4">
          <Ionicons name="help-circle-outline" size={40} color="#3fbbc0" />
        </View>
        <Text className="font-heading text-heading text-lg mb-2">No Enquiries Yet</Text>
        <Text className="font-body text-muted text-sm text-center">
          Your enquiries will appear here once you submit an enquiry
        </Text>
      </View>
    );
  }

  return (
    <View className="flex-1 bg-background">
      <FlatList
        data={enquiries}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <OrderCard
            orderId={item.id}
            date={item.date}
            items={item.items}
            status={item.status}
            onView={() => handleView(item.id)}
            onAction={() => handlePlaceOrder(item.id)}
            actionButtonText="Place Order"
            actionButtonIcon="bag-check-outline"
          />
        )}
        contentContainerStyle={{ padding: 16, paddingBottom: 32 }}
        showsVerticalScrollIndicator={false}
      />

{selectedEnquiry && (
        <OrderDetailsModal
          visible={!!selectedEnquiry}
          onClose={() => setSelectedEnquiry(null)}
          orderId={selectedEnquiry.id}
          products={selectedEnquiry.products}
        />
      )}

    </View>
  );
}