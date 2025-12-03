import { Ionicons } from '@expo/vector-icons';
import React from 'react';
import { ScrollView, Text, View } from 'react-native';

export default function CustomCoils() {
  // TODO: Fetch custom coils from API
  const customCoils: any[] = [];

  if (customCoils.length === 0) {
    return (
      <View className="flex-1 bg-background items-center justify-center p-8">
        <View className="w-20 h-20 rounded-full bg-accent/10 items-center justify-center mb-4">
          <Ionicons name="briefcase-outline" size={40} color="#3fbbc0" />
        </View>
        <Text className="font-heading text-heading text-lg mb-2">No Custom Coils</Text>
        <Text className="font-body text-muted text-sm text-center">
          Your custom coil orders will appear here
        </Text>
      </View>
    );
  }

  return (
    <ScrollView
      className="flex-1 bg-background"
      contentContainerClassName="p-4"
      showsVerticalScrollIndicator={false}
    >
      {/* Custom coils list will go here */}
      <Text className="font-body text-default">Custom coils list coming soon...</Text>
    </ScrollView>
  );
}