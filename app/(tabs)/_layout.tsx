import { Tabs } from 'expo-router';
import { View, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { AppHeader } from '@/components/AppHeader';

export default function TabLayout() {
  return (
    <SafeAreaView edges={['top']} className="flex-1 bg-background">
      <AppHeader onSearch={() => { }} />

      <Tabs
        screenOptions={{
          headerShown: false,
          tabBarActiveTintColor: '#3fbbc0',
          tabBarInactiveTintColor: '#999999',
          tabBarShowLabel: true,
          tabBarStyle: {
            position: 'absolute',
            bottom: 16,
            left: 20,
            right: 20,
            backgroundColor: '#ffffff',
            borderRadius: 24,
            height: 72,
            paddingBottom: 12,
            paddingTop: 12,
            paddingHorizontal: 12,
            borderTopWidth: 0,
            shadowColor: '#000000',
            shadowOffset: { width: 0, height: 10 },
            shadowOpacity: 0.15,
            shadowRadius: 20,
            elevation: 15,
            borderWidth: 1,
            borderColor: 'rgba(0,0,0,0.05)',
          },
          tabBarLabelStyle: {
            fontSize: 10,
            fontFamily: 'Roboto_500Medium',
            marginTop: 4,
            fontWeight: '500',
          },
          tabBarItemStyle: {
            paddingVertical: 4,
            borderRadius: 16,
          },
        }}>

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
                  style={{ marginBottom: 2 }}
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
                  style={{ marginBottom: 2 }}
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
              <View className="-mt-10 items-center justify-center">
                <View style={styles.centerButton} className="bg-accent">
                  <Ionicons name="add" size={32} color="#ffffff" />
                </View>
                {focused && (
                  <View className="absolute -bottom-1 w-1 h-1 rounded-full bg-accent" />
                )}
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
                  style={{ marginBottom: 2 }}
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
                  name={focused ? 'menu' : 'menu-outline'}
                  size={24}
                  color={color}
                  style={{ marginBottom: 2 }}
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
    width: 64,
    height: 64,
    borderRadius: 32,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#3fbbc0',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.4,
    shadowRadius: 12,
    elevation: 10,
    borderWidth: 4,
    borderColor: '#ffffff',
  },
});