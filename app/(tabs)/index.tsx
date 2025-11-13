import { CategoryCard } from '@/components/CategoryCard';
import LatestProducts, { LatestProductsHandle } from '@/components/LatestProducts';
import VideoHeader from '@/components/VideoHeader';
import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import React, { useRef } from 'react';
import { FlatList, NativeScrollEvent, NativeSyntheticEvent, ScrollView, Text, TouchableOpacity, View } from 'react-native';

export default function HomeScreen() {
  const productsRef = useRef<LatestProductsHandle>(null);
  const isLoadingRef = useRef(false);

  const categories = [
    { id: '1', title: 'Cooling Coils', icon: 'snow-outline' },
    { id: '2', title: 'Condensers Coils', icon: 'thermometer-outline' },
    { id: '3', title: 'Heat Exchangers', icon: 'flame-outline' },
    { id: '4', title: 'Custom Coils', icon: 'build-outline' },
    { id: '5', title: 'Window AC', icon: 'home-outline' },
  ];

  const handleCategoryPress = (category: typeof categories[0]) => {
    router.push('/categories');
  };

  const handleSeeAll = () => {
    router.push('/categories');
  };

  const handleScroll = (event: NativeSyntheticEvent<NativeScrollEvent>) => {
    const { layoutMeasurement, contentOffset, contentSize } = event.nativeEvent;
    
    // Distance from bottom to trigger load
    const distanceFromBottom = contentSize.height - layoutMeasurement.height - contentOffset.y;
    
    // Trigger when within 500px of bottom
    if (distanceFromBottom < 500) {
      if (productsRef.current?.hasMore && !isLoadingRef.current) {
        isLoadingRef.current = true;
        productsRef.current.loadMore();
        
        // Reset flag after a delay to prevent multiple calls
        setTimeout(() => {
          isLoadingRef.current = false;
        }, 1000);
      }
    }
  };

  const VIDEO_URL = 'https://hcicoils.in/assets/video/about.mp4';

  return (
    <ScrollView
      className="flex-1 bg-background"
      contentContainerClassName="pb-32"
      showsVerticalScrollIndicator={false}
      onScroll={handleScroll}
      scrollEventThrottle={400}
    >
      {/* Video Header */}
      <VideoHeader
        uri={VIDEO_URL}
        height={224}
        title="HCI Coils"
        subtitle="Engineering efficient coils solutions"
      />

      {/* Latest Updates */}
      <View className="px-4 pt-2 pb-4">
        <View className="mt-6 bg-gradient-to-r from-accent/10 to-accent/5 rounded-2xl p-5 border border-accent/20">
          <View className="flex-row items-center gap-3">
            <View className="w-10 h-10 bg-accent rounded-xl items-center justify-center">
              <Ionicons name="megaphone" size={20} color="#ffffff" />
            </View>
            <View className="flex-1">
              <Text className="font-heading text-heading text-xl mb-1">
                Latest Updates
              </Text>
              <Text className="font-body text-default text-sm">
                Check our latest updates
              </Text>
            </View>
            <TouchableOpacity className="bg-accent px-4 py-2 rounded-lg">
              <Text className="font-body text-contrast text-xs">
                View
              </Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>

      {/* Categories Section */}
      <View className="mt-4">
        <View className="flex-row justify-between items-center px-4 mb-4">
          <View>
            <Text className="font-heading text-heading text-xl">
              Browse by Category
            </Text>
            <Text className="font-body text-default text-xs mt-1">
              Explore our product range
            </Text>
          </View>
          <TouchableOpacity
            onPress={handleSeeAll}
            className="flex-row items-center gap-1 bg-accent/10 px-3 py-2 rounded-lg">
            <Text className="font-body text-accent text-sm">
              See All
            </Text>
            <Ionicons name="arrow-forward" size={14} color="#3fbbc0" />
          </TouchableOpacity>
        </View>

        <FlatList
          horizontal
          data={categories}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <CategoryCard
              title={item.title}
              icon={item.icon}
              onPress={() => handleCategoryPress(item)}
            />
          )}
          contentContainerStyle={{ paddingLeft: 16, paddingRight: 16 }}
          showsHorizontalScrollIndicator={false}
        />
      </View>

      {/* Latest Products with Automatic Infinite Scroll */}
      <LatestProducts ref={productsRef} />
    </ScrollView>
  );
}