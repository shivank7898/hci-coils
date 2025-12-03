import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import React from 'react';
import { Alert, Text, TouchableOpacity, View } from 'react-native';

export default function ProfileHeader() {
  const handleLogout = () => {
    Alert.alert(
      'Logout',
      'Are you sure you want to logout?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Logout',
          style: 'destructive',
          onPress: () => {
            // TODO: Implement logout logic
            router.replace('/(auth)/sign-in');
          },
        },
      ]
    );
  };

  return (
    <View className="bg-surface border-b border-default/10 px-4 py-4">
      <View className="flex-row items-center justify-end">
        {/* User Info */}
        {/* <View className="flex-row items-center gap-3">
          <View className="w-12 h-12 rounded-full bg-accent items-center justify-center">
            <Text className="text-white font-heading text-lg">U</Text>
          </View>
          <View>
            <Text className="font-subheading text-default text-base">HCI COILS</Text>
            <Text className="font-body text-muted text-xs">Customer</Text>
          </View>
        </View> */}

        {/* Logout Button */}
        <TouchableOpacity
          onPress={handleLogout}
          className="flex-row items-center gap-1"
          activeOpacity={0.7}
        >
          <Text className="font-subheading text-red-500 text-sm">Logout</Text>
          <Ionicons name="arrow-forward" size={16} color="#ef4444" />
        </TouchableOpacity>
      </View>
    </View>
  );
}