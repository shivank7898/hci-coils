import { PRODUCT_CATEGORIES } from '@/constants';
import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import React from 'react';
import { FlatList, Text, TouchableOpacity, View } from 'react-native';

export default function CategoriesScreen() {
  const handleCategoryPress = (categoryId: string, categoryTitle: string) => {
    router.push({
      pathname: '/(tabs)/products',
      params: { categoryId, categoryName: categoryTitle }
    });
  };

  // Filter out "View all" category to maintain proper 2-column grid
  const filteredCategories = PRODUCT_CATEGORIES.filter(item => item.id !== 'all');

  const renderCategoryItem = ({ item }: { item: typeof PRODUCT_CATEGORIES[0]; index: number }) => {
    return (
      <View className="w-1/2 p-2 pt-4">
        <TouchableOpacity
          onPress={() => handleCategoryPress(item.id, item.title)}
          activeOpacity={0.8}
        >
          <View className="bg-surface border border-default/10 rounded-2xl p-5 shadow-sm h-44">
            {/* Icon Container */}
            <View className="w-16 h-16 bg-accent/10 rounded-xl items-center justify-center mb-4">
              <Ionicons name={item.icon} size={32} color="#3fbbc0" />
            </View>
            
            {/* Category Title and Arrow in same row */}
            <View className="flex-row items-center justify-between">
              <Text
                className="font-subheading text-default text-sm leading-tight flex-1 pr-2"
                numberOfLines={2}
              >
                {item.title}
              </Text>

              {/* Arrow indicator */}
              <View className="w-7 h-7 rounded-full bg-accent/10 items-center justify-center">
                <Ionicons name="chevron-forward" size={16} color="#3fbbc0" />
              </View>
            </View>
          </View>
        </TouchableOpacity>
      </View>
    );
  };

  const renderFooter = () => (
    <View className="px-4 pb-8 pt-4">
      {/* Help Card */}
      <TouchableOpacity className="bg-surface rounded-xl p-4 border border-default/10" onPress={() => router.push('/contact')}>
        <View className="flex-row items-center justify-between">
          <View className="flex-1">
            <View className="flex-row items-center gap-2 mb-2">
              <Ionicons name="help-circle-outline" size={20} color="#3fbbc0" />
              <Text className="font-subheading text-default text-sm">
                Need Help Choosing?
              </Text>
            </View>
            <Text className="font-body text-muted text-xs">
              Our experts are here to guide you
            </Text>
          </View>
          <TouchableOpacity className="bg-accent/10 px-4 py-2 rounded-lg">
            <Text className="font-body text-accent text-xs">Contact</Text>
          </TouchableOpacity>
        </View>
      </TouchableOpacity>
    </View>
  );

  return (
    <View className="flex-1 bg-background">
      
      {/* Categories Grid */}
      <FlatList
        data={filteredCategories}
        keyExtractor={(item) => item.id}
        renderItem={renderCategoryItem}
        numColumns={2}
        contentContainerStyle={{ paddingHorizontal: 8, paddingBottom: 100 }}
        showsVerticalScrollIndicator={false}
        ListFooterComponent={renderFooter}
      />
    </View>
  );
}
