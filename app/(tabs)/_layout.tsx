import { AppHeader } from '@/components/shared';
import { useCartStore } from '@/store';
import { Ionicons } from '@expo/vector-icons';
import { Tabs } from 'expo-router';
import { Image, StyleSheet, Text, useWindowDimensions, View } from 'react-native';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';

const TAB_BREAKPOINT = 768;

export default function TabLayout() {
  const insets = useSafeAreaInsets();
  const { width: windowWidth } = useWindowDimensions();
  const isTab = windowWidth >= TAB_BREAKPOINT;
  const cartItemsCount = useCartStore((state) => state.getTotalItems());

  const logoSize = isTab ? { maxWidth: 140, maxHeight: 44 } : { maxWidth: 96, maxHeight: 40 };
  const tabBarHeight = isTab ? 72 + insets.bottom : 60 + insets.bottom;
  const tabLabelFontSize = isTab ? 12 : 11;
  const tabBarPaddingH = isTab ? 24 : 16;

  return (
    <SafeAreaView edges={['top']} style={{ flex: 1, backgroundColor: '#f5f5f5' }}>
      <Image
        source={require('@/assets/images/croppedLogo.png')}
        resizeMode="contain"
        style={[styles.logo, logoSize]}
        className="object-cover mx-auto"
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
            height: tabBarHeight,
            paddingBottom: insets.bottom,
            paddingTop: 8,
            paddingHorizontal: tabBarPaddingH,
            borderTopWidth: 1,
            borderTopColor: 'rgba(0,0,0,0.08)',
            elevation: 8,
            shadowColor: '#000000',
            shadowOffset: { width: 0, height: -2 },
            shadowOpacity: 0.08,
            shadowRadius: 8,
          },
          tabBarLabelStyle: {
            fontSize: tabLabelFontSize,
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
              <View className="items-center justify-center relative">
                <Ionicons
                  name={focused ? 'cart' : 'cart-outline'}
                  size={24}
                  color={color}
                />
                {/* Cart Item Count Badge */}
                {cartItemsCount > 0 && (
                  <View 
                    style={styles.badge}
                    className="bg-red-500"
                  >
                    <Text style={styles.badgeText}>
                      {cartItemsCount > 99 ? '99+' : cartItemsCount}
                    </Text>
                  </View>
                )}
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
  logo: {
    alignSelf: 'center',
  },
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
  badge: {
    position: 'absolute',
    top: -4,
    right: -10,
    minWidth: 18,
    height: 18,
    borderRadius: 9,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 4,
    borderWidth: 2,
    borderColor: '#ffffff',
  },
  badgeText: {
    color: '#ffffff',
    fontSize: 10,
    fontWeight: '700',
    fontFamily: 'Roboto_700Bold',
  },
});