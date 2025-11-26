import { AppHeader } from '@/components/shared';
import { Ionicons } from '@expo/vector-icons';
import { Tabs } from 'expo-router';
import { Image, StyleSheet, View } from 'react-native';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';

export default function TabLayout() {
  const insets = useSafeAreaInsets();

  return (
    <SafeAreaView edges={['top']} style={{ flex: 1, backgroundColor: '#f5f5f5' }}>
      <Image
        source={require('@/assets/images/croppedLogo.png')}
        resizeMode="contain"
        className="object-cover max-w-24 max-h-10 mx-auto"
      />
      <AppHeader onSearch={() => { }} />

      <Tabs
        screenOptions={{
          headerShown: false,
          tabBarActiveTintColor: '#3fbbc0',
          tabBarInactiveTintColor: '#999999',
          tabBarShowLabel: true,
          tabBarStyle: {
            backgroundColor: '#ffffff',
            height: 60 + insets.bottom,
            paddingBottom: insets.bottom,
            paddingTop: 8,
            paddingHorizontal: 16,
            borderTopWidth: 1,
            borderTopColor: 'rgba(0,0,0,0.08)',
            elevation: 8,
            shadowColor: '#000000',
            shadowOffset: { width: 0, height: -2 },
            shadowOpacity: 0.08,
            shadowRadius: 8,
          },
          tabBarLabelStyle: {
            fontSize: 11,
            fontFamily: 'Roboto_500Medium',
            marginTop: 4,
            fontWeight: '500',
          },
          tabBarItemStyle: {
            paddingVertical: 4,
          },
        }}
        initialRouteName="index"
      >

        <Tabs.Screen
          name="products"
          options={{
            href: null,
          }}
        />

        <Tabs.Screen
          name="product-detail"
          options={{
            href: null,
          }}
        />

        <Tabs.Screen
          name="index"
          options={{
            title: 'Home',
            tabBarIcon: ({ color, focused }) => (
              <View className="items-center justify-center">
                <Ionicons
                  name={focused ? 'home' : 'home-outline'}
                  size={24}
                  color={color}
                />
              </View>
            ),
          }}
        />

        <Tabs.Screen
          name="categories"
          options={{
            title: 'Categories',
            tabBarIcon: ({ color, focused }) => (
              <View className="items-center justify-center">
                <Ionicons
                  name={focused ? 'grid' : 'grid-outline'}
                  size={24}
                  color={color}
                />
              </View>
            ),
          }}
        />

        <Tabs.Screen
          name="custom-coils"
          options={{
            title: '',
            tabBarIcon: ({ focused }) => (
              <View className="-mt-8 items-center justify-center">
                <View style={styles.centerButton} className="bg-accent">
                  <Ionicons name="add" size={32} color="#ffffff" />
                </View>
              </View>
            ),
            tabBarLabel: () => null,
          }}
        />

        <Tabs.Screen
          name="cart"
          options={{
            title: 'Cart',
            tabBarIcon: ({ color, focused }) => (
              <View className="items-center justify-center">
                <Ionicons
                  name={focused ? 'cart' : 'cart-outline'}
                  size={24}
                  color={color}
                />
              </View>
            ),
          }}
        />

        <Tabs.Screen
          name="more"
          options={{
            title: 'More',
            tabBarIcon: ({ color, focused }) => (
              <View className="items-center justify-center">
                <Ionicons
                  name={focused ? 'ellipsis-horizontal' : 'ellipsis-horizontal-outline'}
                  size={24}
                  color={color}
                />
              </View>
            ),
          }}
        />
      </Tabs>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  centerButton: {
    width: 56,
    height: 56,
    borderRadius: 28,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#3fbbc0',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 8,
  },
});