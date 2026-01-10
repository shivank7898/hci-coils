import { Ionicons } from '@expo/vector-icons';
import React from 'react';
import { ScrollView, Text, TouchableOpacity, View } from 'react-native';

export type ProfileTab = 'orders' | 'enquiry' | 'custom-coils' | 'profile';

interface ProfileTabsProps {
  activeTab: ProfileTab;
  onTabChange: (tab: ProfileTab) => void;
}

const tabs: { id: ProfileTab; label: string; icon: keyof typeof Ionicons.glyphMap }[] = [
  { id: 'profile', label: 'Profile', icon: 'person-outline' },
  { id: 'orders', label: 'My Orders', icon: 'bag-outline' },
  { id: 'enquiry', label: 'My Enquiry', icon: 'help-circle-outline' },
  { id: 'custom-coils', label: 'Custom Coils', icon: 'briefcase-outline' }
];

export default function ProfileTabs({ activeTab, onTabChange }: ProfileTabsProps) {
  return (
    <View className="bg-surface border-b border-default/10">
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={{ paddingHorizontal: 16, paddingVertical: 12 }}
      >
        <View className="flex-row gap-2">
          {tabs.map((tab) => {
            const isActive = activeTab === tab.id;
            return (
              <TouchableOpacity
                key={tab.id}
                onPress={() => onTabChange(tab.id)}
                className={`px-4 py-2 rounded-lg flex-row items-center gap-2 ${
                  isActive ? 'bg-accent' : 'bg-default/5'
                }`}
                activeOpacity={0.7}
              >
                <Ionicons
                  name={tab.icon}
                  size={18}
                  color={isActive ? '#ffffff' : '#666666'}
                />
                <Text
                  className={`font-subheading text-sm ${
                    isActive ? 'text-white' : 'text-default'
                  }`}
                >
                  {tab.label}
                </Text>
              </TouchableOpacity>
            );
          })}
        </View>
      </ScrollView>
    </View>
  );
}