import { CategoryCard, VideoHeader } from '@/components/shared';
import { Category, PRODUCT_CATEGORIES } from '@/constants';
import { Ionicons } from '@expo/vector-icons';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { router } from 'expo-router';
import React, { useRef } from 'react';
import { FlatList, NativeScrollEvent, NativeSyntheticEvent, ScrollView, Text, TouchableOpacity, View } from 'react-native';
import LatestProducts, { LatestProductsHandle } from './LatestProducts';

export default function HomeScreen() {
  const productsRef = useRef<LatestProductsHandle>(null);
  const isLoadingRef = useRef(false);

  const categories = PRODUCT_CATEGORIES.slice(1, 6);

  const handleCategoryPress = (category: Category) => {
    router.push({
      pathname: '/(tabs)/products',
      params: { categoryId: category.id, categoryName: category.title }
    });
  };

  const handleSeeAll = () => {
    router.push({
      pathname: '/(tabs)/categories',
      params: { categoryId: 'all', categoryName: 'All Categories' }
    });
  };

  const handleScroll = (event: NativeSyntheticEvent<NativeScrollEvent>) => {
    const { layoutMeasurement, contentOffset, contentSize } = event.nativeEvent;
    const distanceFromBottom = contentSize.height - layoutMeasurement.height - contentOffset.y;
    
    if (distanceFromBottom < 500) {
      if (productsRef.current?.hasMore && !isLoadingRef.current) {
        isLoadingRef.current = true;
        productsRef.current.loadMore();
        setTimeout(() => {
          isLoadingRef.current = false;
        }, 1000);
      }
    }
  };

  const VIDEO_URL = 'https://hcicoils.in/assets/video/about.mp4';

  console.log(AsyncStorage.getItem('accessToken'),'accessToken');
  // console.log(AsyncStorage.getItem('refreshToken'),'refreshToken');
  console.log(AsyncStorage.getItem('userData'),'userData');
  // console.log(AsyncStorage.getItem('user'),'user');
  // console.log(AsyncStorage.getItem('userRole'),'userRole');

  return (
    <ScrollView
      className="flex-1 bg-background"
      contentContainerClassName="pb-32"
      showsVerticalScrollIndicator={false}
      onScroll={handleScroll}
      scrollEventThrottle={400}
    >
      <VideoHeader
        uri={VIDEO_URL}
        height={224}
        title="HCI Coils"
        subtitle="Engineering efficient coils solutions"
      />

      <View className="px-4 pt-2 pb-4">
        <View 
          className="mt-6 rounded-2xl p-5"
          style={{
            backgroundColor: 'rgba(63, 187, 192, 0.05)',
            borderWidth: 1,
            borderColor: 'rgba(63, 187, 192, 0.2)',
          }}>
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
            className="flex-row items-center gap-1 px-3 py-2 rounded-lg"
            style={{ backgroundColor: 'rgba(63, 187, 192, 0.1)' }}>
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
            <View className="mr-3" style={{ width: 160 }}>
              <CategoryCard
                title={item.title}
                icon={item.icon}
                categoryId={item.id}
                onPress={() => handleCategoryPress(item)}
              />
            </View>
          )}
          contentContainerStyle={{ paddingLeft: 16, paddingRight: 16 }}
          showsHorizontalScrollIndicator={false}
        />
      </View>

      <LatestProducts ref={productsRef} />
    </ScrollView>
  );
}

