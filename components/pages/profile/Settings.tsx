import AnimatedButton, { ButtonState } from '@/components/shared/AnimatedButton';
import { clearAuthData } from '@/helper/authHelper';
import { changePassword, updateProfile } from '@/api/mutation';
import { useApiMutation } from '@/hooks/useApiMutaion';
import { useCartStore } from '@/store';
import { useUserStore } from '@/store/userStore';
import { Ionicons } from '@expo/vector-icons';
import React, { useState } from 'react';
import { Alert, ScrollView, Text, TouchableOpacity, useWindowDimensions, View } from 'react-native';
import ProfileDashboardCards from './Dashboard';
import ChangePasswordModal from './modals/ChangePasswordModal';
import EditProfileModal from './modals/EditProfileModal';

const STATS_ROW_MAX_WIDTH = 720;
const SECTION_GRID_BREAKPOINT = 768;
const SECTION_GAP = 8;

export default function Settings() {
  const { width } = useWindowDimensions();
  const [editProfileState, setEditProfileState] = useState<ButtonState>('idle');
  const [changePasswordState, setChangePasswordState] = useState<ButtonState>('idle');
  const [editProfileModalVisible, setEditProfileModalVisible] = useState(false);
  const [changePasswordModalVisible, setChangePasswordModalVisible] = useState(false);
  const { userData, user, token, setAuthData } = useUserStore();
  const {clearCart} = useCartStore();

  const { mutateAsync: mutateUpdateProfile } = useApiMutation(updateProfile, {
    showSuccessToast: false,
    onSuccess: (response) => {
      console.log('Update profile mutation success:', response);

      if (!response || typeof response !== 'object') return;
      const res = response as {
        success?: boolean;
        user?: {
          id: number;
          companyName: string;
          email: string;
          phone: string;
        };
      };

      if (!res.success || !res.user || !token) return;

      const updatedUserData = {
        email: res.user.email,
        fullName: res.user.companyName,
        mobileNumber: res.user.phone,
      };

      const updatedUser = {
        id: res.user.id,
        name: res.user.companyName,
        email: res.user.email,
      };

      setAuthData({
        token,
        userData: updatedUserData,
        user: updatedUser,
      });
    },
    onError: (error) => {
      console.error('Update profile mutation error:', error);
    },
  });

  const { mutateAsync: mutateChangePassword } = useApiMutation(changePassword, {
    showSuccessToast: false,
    onSuccess: (response) => {
      console.log('Change password mutation success:', response);
    },
    onError: (error) => {
      console.error('Change password mutation error:', error);
    },
  });

  const sectionColumns = width >= SECTION_GRID_BREAKPOINT ? 2 : 1;
  const sectionItemWidth =
    sectionColumns > 1
      ? (width - 32 - SECTION_GAP * (sectionColumns - 1)) / sectionColumns
      : undefined;
  const gap = SECTION_GAP;

  // Get user info from store
  const userInfo = {
    fullName: userData?.fullName || user?.name || 'User',
    email: userData?.email || user?.email || '',
    phone: userData?.mobileNumber || '',
  };

  // TODO: Fetch from API
  const totalOrders = 11;
  const totalEnquiries = 2;

  const handleEditProfile = async () => {
    setEditProfileState('loading');
    await new Promise((resolve) => setTimeout(resolve, 300));
    setEditProfileState('idle');
    setEditProfileModalVisible(true);
  };

  const handleSaveProfile = async (data: { fullName: string; phone: string }) => {
    const response = await mutateUpdateProfile({
      companyName: data.fullName,
      phone: data.phone,
      address: undefined,
      gstNumber: undefined,
    });

    const res = response as { success?: boolean; message?: string };

    if (!res || !res.success) {
      console.log('Update profile failed:', res);
      return {
        success: false,
        message: res?.message || 'Profile update failed',
      };
    }

    return { success: true };
  };

  const handleChangePassword = async () => {
    setChangePasswordState('loading');
    await new Promise((resolve) => setTimeout(resolve, 300));
    setChangePasswordState('idle');
    setChangePasswordModalVisible(true);
  };

  const handleUpdatePassword = async (data: {
    currentPassword: string;
    newPassword: string;
    confirmPassword: string;
  }) => {
    const response = await mutateChangePassword({
      currentPassword: data.currentPassword,
      newPassword: data.newPassword,
    });

    const res = response as { success?: boolean; message?: string };

    if (!res || !res.success) {
      console.log('Change password failed:', res);
      return {
        success: false,
        message: res?.message || 'Password update failed',
      };
    }

    return { success: true };
  };

  const handleLogout = async () => {
    Alert.alert(
      'Logout',
      'Are you sure you want to logout?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Logout',
          style: 'destructive',
          onPress: async () => {
            // Clear auth data
            await clearAuthData();
            // Clear cart
            await clearCart();
          },
        },
      ]
    );
  };

  return (
    <>
      <ScrollView
        className="flex-1 bg-background"
        contentContainerStyle={{ padding: 16, paddingBottom: 32 }}
        showsVerticalScrollIndicator={false}
      >
        {/* Stats row - max-width so boxes don't stretch on big screens */}
        <View style={{ width: '100%', maxWidth: STATS_ROW_MAX_WIDTH }} className="mb-4">
          <ProfileDashboardCards 
            totalOrders={totalOrders}
            totalEnquiries={totalEnquiries}
          />
        </View>

        {/* Personal Information and Account Settings - responsive grid, inline on big screens */}
        <View className="flex-row flex-wrap mb-4" style={{ gap }}>
          <View
            className="bg-surface rounded-xl p-5 border border-default/10"
            style={sectionColumns > 1 ? { width: sectionItemWidth } : { width: '100%' }}
          >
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

          <View
            className="bg-surface rounded-xl p-5 border border-default/10"
            style={sectionColumns > 1 ? { width: sectionItemWidth } : { width: '100%' }}
          >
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

        {/* Logout Button - no max-width */}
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