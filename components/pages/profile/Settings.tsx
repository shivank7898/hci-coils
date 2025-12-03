import AnimatedButton, { ButtonState } from '@/components/shared/AnimatedButton';
import { useCartStore } from '@/store';
import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import React, { useState } from 'react';
import { Alert, ScrollView, Text, TouchableOpacity, View } from 'react-native';
import ChangePasswordModal from './modals/ChangePasswordModal';
import EditProfileModal from './modals/EditProfileModal';

export default function Settings() {
  const [editProfileState, setEditProfileState] = useState<ButtonState>('idle');
  const [changePasswordState, setChangePasswordState] = useState<ButtonState>('idle');
  const [editProfileModalVisible, setEditProfileModalVisible] = useState(false);
  const [changePasswordModalVisible, setChangePasswordModalVisible] = useState(false);
  const cartItemsCount = useCartStore((state) => state.getTotalItems());

  // TODO: Fetch from API
  const [userInfo, setUserInfo] = useState({
    fullName: 'HCI COILS',
    email: 'user@hcicoils.in',
    phone: '+1234567890',
  });

  // TODO: Fetch from API
  const totalOrders = 11;
  const totalEnquiries = 2;

  const stats = [
    {
      id: 'orders',
      title: 'Total Orders',
      value: totalOrders.toString(),
      description: 'Your total orders placed',
      icon: 'bag-outline' as const,
    },
    {
      id: 'cart',
      title: 'Cart Items',
      value: cartItemsCount.toString(),
      description: 'Items in your cart',
      icon: 'cart-outline' as const,
    },
    {
      id: 'enquiries',
      title: 'Total Enquires',
      value: totalEnquiries.toString(),
      description: 'Your total enquiries placed',
      icon: 'help-circle-outline' as const,
    },
  ];

  const handleEditProfile = async () => {
    setEditProfileState('loading');
    await new Promise((resolve) => setTimeout(resolve, 300));
    setEditProfileState('idle');
    setEditProfileModalVisible(true);
  };

  const handleSaveProfile = (data: { fullName: string; phone: string }) => {
    // TODO: Call API to update profile
    setUserInfo((prev) => ({
      ...prev,
      fullName: data.fullName,
      phone: data.phone,
    }));
    console.log('Profile updated:', data);
  };

  const handleChangePassword = async () => {
    setChangePasswordState('loading');
    await new Promise((resolve) => setTimeout(resolve, 300));
    setChangePasswordState('idle');
    setChangePasswordModalVisible(true);
  };

  const handleUpdatePassword = (data: {
    currentPassword: string;
    newPassword: string;
    confirmPassword: string;
  }) => {
    // TODO: Call API to update password
    console.log('Password updated');
  };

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
    <>
      <ScrollView
        className="flex-1 bg-background"
        contentContainerClassName="p-4 pb-8"
        showsVerticalScrollIndicator={false}
      >
        {/* Dashboard Stats Cards - 3 in a row */}
        <View className="flex-row gap-2 mb-4">
          {stats.map((stat) => (
            <View
              key={stat.id}
              className="bg-surface rounded-lg p-3 border border-default/10 flex-1"
            >
              <View className="items-center mb-2">
                <View className="w-8 h-8 rounded-lg bg-accent/10 items-center justify-center mb-1">
                  <Ionicons name={stat.icon} size={16} color="#3fbbc0" />
                </View>
              </View>
              <Text className="font-body text-muted text-xs text-center mb-1" numberOfLines={1}>
                {stat.title}
              </Text>
              <Text className="font-heading text-accent text-2xl text-center mb-1">
                {stat.value}
              </Text>
              <Text className="font-body text-muted text-xs text-center" numberOfLines={2}>
                {stat.description}
              </Text>
            </View>
          ))}
        </View>

        {/* Personal Information and Account Settings Cards */}
        <View className="flex-row gap-3 flex-wrap mb-4">
          {/* Personal Information Card */}
          <View className="bg-surface rounded-xl p-5 border border-default/10 flex-1" style={{ minWidth: '100%' }}>
            <Text className="font-heading text-heading text-xl mb-5">Personal Information</Text>

            <View className="mb-4">
              <Text className="font-body text-muted text-xs mb-1">Full Name</Text>
              <Text className="font-body text-default text-sm">{userInfo.fullName}</Text>
            </View>

            <View className="mb-4">
              <Text className="font-body text-muted text-xs mb-1">Email</Text>
              <Text className="font-body text-default text-sm">{userInfo.email}</Text>
            </View>

            <View className="mb-5">
              <Text className="font-body text-muted text-xs mb-1">Phone</Text>
              <Text className="font-body text-default text-sm">{userInfo.phone}</Text>
            </View>

            <AnimatedButton
              state={editProfileState}
              onPress={handleEditProfile}
              idleText="Edit Profile"
              loadingText="Opening..."
              idleIcon="create-outline"
              style={{ height: 44 }}
              textSize="sm"
              iconSize={18}
              onAnimationFinish={() => setEditProfileState('idle')}
            />
          </View>

          {/* Account Settings Card */}
          <View className="bg-surface rounded-xl p-5 border border-default/10 flex-1" style={{ minWidth: '100%' }}>
            <Text className="font-heading text-heading text-xl mb-5">Account Settings</Text>

            <View className="mb-5">
              <Text className="font-body text-muted text-xs mb-1">Password</Text>
              <Text className="font-body text-default text-sm">••••••</Text>
            </View>

            <AnimatedButton
              state={changePasswordState}
              onPress={handleChangePassword}
              idleText="Change Password"
              loadingText="Opening..."
              idleIcon="key-outline"
              style={{ height: 44 }}
              textSize="sm"
              iconSize={18}
              onAnimationFinish={() => setChangePasswordState('idle')}
            />
          </View>
        </View>

        {/* Logout Button */}
        <TouchableOpacity
          onPress={handleLogout}
          className="bg-red-50 border border-red-200 rounded-xl p-4 flex-row items-center justify-center gap-2"
          activeOpacity={0.7}
        >
          <Ionicons name="log-out-outline" size={20} color="#ef4444" />
          <Text className="font-subheading text-red-500 text-base">Logout</Text>
        </TouchableOpacity>
      </ScrollView>

      {/* Modals */}
      <EditProfileModal
        visible={editProfileModalVisible}
        onClose={() => setEditProfileModalVisible(false)}
        initialData={{
          fullName: userInfo.fullName,
          phone: userInfo.phone,
        }}
        onSave={handleSaveProfile}
      />

      <ChangePasswordModal
        visible={changePasswordModalVisible}
        onClose={() => setChangePasswordModalVisible(false)}
        onUpdate={handleUpdatePassword}
      />
    </>
  );
}