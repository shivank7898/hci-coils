import { CategoryCard } from '@/components/CategoryCard';
import { ProductCard } from '@/components/ProductCard';
import VideoHeader from '@/components/VideoHeader';
import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import React, { useEffect, useRef } from 'react';
import { Animated, Easing, FlatList, ScrollView, Text, TouchableOpacity, View } from 'react-native';

export default function HomeScreen() {
  const categories = [
    { id: '1', title: 'Cooling Coils', icon: 'snow-outline' },
    { id: '2', title: 'Condensers Coils', icon: 'thermometer-outline' },
    { id: '3', title: 'Heat Exchangers', icon: 'flame-outline' },
    { id: '4', title: 'Custom Coils', icon: 'build-outline' },
    { id: '5', title: 'Window AC', icon: 'home-outline' },
  ];

  const featuredProducts = [
    {
      id: '1',
      name: 'Aluminium Fin : Bare /Copper Tube',
      model: '14/15/3 R/C/RG/RHS/8F',
      specs: [
        '9.52 mm LWC/FPI: 8',
        'No of Hairpin Tubes: 21',
      ],
      description: 'Part of Refrigerators, Freezers and other Refrigerating or Freezing Equipment.',
    },
    {
      id: '2',
      name: 'Air Cool Condenser',
      model: 'RG MODEL',
      specs: [
        'Copper Tube : 8mm',
        'Aluminium Fin',
      ],
      description: 'High efficiency condenser for commercial refrigeration applications.',
    },
    {
      id: '3',
      name: 'L-Type Condenser',
      model: 'L-TYPE-001',
      specs: [
        'Copper Tube : 7mm',
        'FPI: 10',
      ],
      description: 'Specially designed L-Type condenser for compact spaces.',
    },
    {
      id: '4',
      name: 'Window AC Cooling Coils',
      model: 'WAC-2024',
      specs: [
        'Copper Tube : 9.52mm',
        'FPI: 12',
      ],
      description: 'Premium cooling coils for window air conditioning units.',
    },
  ];

  const handleCategoryPress = (category: typeof categories[0]) => {
    router.push('/categories');
  };

  const handleSeeAll = () => {
    router.push('/categories');
  };

  const handleViewProduct = (productId: string) => {
    // Navigate to product details
    console.log('View product:', productId);
  };

  const handleAddToCart = (productId: string) => {
    // Add to cart logic
    console.log('Add to cart:', productId);
  };

  const shimmer = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.loop(
      Animated.sequence([
        Animated.timing(shimmer, { toValue: 1, duration: 900, easing: Easing.inOut(Easing.quad), useNativeDriver: true }),
        Animated.timing(shimmer, { toValue: 0, duration: 900, easing: Easing.inOut(Easing.quad), useNativeDriver: true }),
      ])
    ).start();
  }, [shimmer]);

  const shimmerOpacity = shimmer.interpolate({
    inputRange: [0, 1],
    outputRange: [0.35, 0.9],
  });

  const VIDEO_URL = 'https://hcicoils.in/assets/video/about.mp4';

  return (
    <ScrollView
      className="flex-1 bg-background"
      contentContainerClassName="pb-32"
      showsVerticalScrollIndicator={false}>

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

      <>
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

        {/* Featured Products Section */}
        <View className="mt-6 px-2">
          <View className="flex-row justify-between items-center px-2 mb-4">
            <View>
              <Text className="font-heading text-heading text-xl">
                Featured Products
              </Text>
              <Text className="font-body text-default text-xs mt-1">
                Our popular items
              </Text>
            </View>
          </View>

          {/* Product Cards Grid - 2 columns */}
          <FlatList
            data={featuredProducts}
            keyExtractor={(item) => item.id}
            numColumns={2}
            renderItem={({ item }) => (
              <View className="w-1/2">
                <ProductCard
                  id={item.id}
                  name={item.name}
                  model={item.model}
                  specs={item.specs}
                  description={item.description}
                  onView={() => handleViewProduct(item.id)}
                  onAddToCart={() => handleAddToCart(item.id)}
                />
              </View>
            )}
            scrollEnabled={false}
            showsVerticalScrollIndicator={false}
          />
        </View>
      </>
    </ScrollView>
  );
}