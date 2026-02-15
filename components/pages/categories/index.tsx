import CategoryCard from '@/components/shared/CategoryCard';
import { PRODUCT_CATEGORIES } from '@/constants';
import { useResponsiveGrid } from '@/hooks';
import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import React from 'react';
import { FlatList, Text, TouchableOpacity, View } from 'react-native';

export default function CategoriesScreen() {
  const { numColumns, itemWidth, gap } = useResponsiveGrid(32);

  const handleCategoryPress = (categoryId: string, categoryTitle: string) => {
    router.push({
      pathname: '/(tabs)/products',
      params: { categoryId, categoryName: categoryTitle }
    });
  };

  // Filter out "View all" category to maintain proper 2-column grid
  const filteredCategories = PRODUCT_CATEGORIES.filter(item => item.id !== 'all');

  const renderCategoryItem = ({ item }: { item: typeof PRODUCT_CATEGORIES[0] }) => {
    return (
      <View className="pt-4" style={{ width: itemWidth }}>
        <CategoryCard
          title={item.title}
          categoryId={item.id}
          fixedHeight={144}
          onPress={() => handleCategoryPress(item.id, item.title)}
        />
      </View>
    );
  };

  const renderFooter = () => (
    <View className="px-4 pb-8 pt-4">
      {/* Help Card */}
      <TouchableOpacity 
        className="bg-surface rounded-xl p-4" 
        style={{ borderWidth: 1, borderColor: 'rgba(68, 68, 68, 0.1)' }}
        onPress={() => router.push('/contact')}>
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
          <TouchableOpacity 
            className="px-4 py-2 rounded-lg"
            style={{ backgroundColor: 'rgba(63, 187, 192, 0.1)' }}
            onPress={() => router.push('/contact')}>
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
        numColumns={numColumns}
        columnWrapperStyle={numColumns > 1 ? { gap, marginBottom: gap } : undefined}
        contentContainerStyle={{ paddingHorizontal: 16, paddingBottom: 100 }}
        showsVerticalScrollIndicator={false}
        ListFooterComponent={renderFooter}
      />
    </View>
  );
}
