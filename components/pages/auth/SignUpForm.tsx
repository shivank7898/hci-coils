// components/pages/auth/SignUpForm.tsx
import { CustomInput } from '@/components/shared';
import { router } from 'expo-router';
import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { ActivityIndicator, KeyboardAvoidingView, Platform, ScrollView, Text, TouchableOpacity, View } from 'react-native';

export type SignUpFormData = {
  companyName: string;
  gstNumber?: string;
  fullName: string;
  email: string;
  phone: string;
  address?: string;
  password: string;
  confirmPassword: string;
};

export default function SignUpForm() {
  const [isLoading, setIsLoading] = useState(false);
  const { control, handleSubmit, watch } = useForm<SignUpFormData>({
    defaultValues: {
      companyName: '',
      gstNumber: '',
      fullName: '',
      email: '',
      phone: '',
      address: '',
      password: '',
      confirmPassword: '',
    },
  });

  const password = watch('password');

  const onSubmit = async (data: SignUpFormData) => {
    setIsLoading(true);
    try {
      // TODO: Integrate with auth API
      console.log('Sign up data:', data);
      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 1500));
      // router.replace('/(tabs)'); // Navigate to home after successful registration
    } catch (error) {
      console.error('Sign up error:', error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      className="flex-1 bg-background"
    >
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ padding: 20, paddingBottom: 40 }}
        keyboardShouldPersistTaps="handled"
      >
        <View className="bg-surface rounded-2xl p-6 border border-default/10 my-4">
          {/* Header */}
          <View className="items-center mb-6">
            <Text className="font-heading text-heading text-3xl mb-2">
              Create Account
            </Text>
            <Text className="font-body text-default text-sm">
              Sign up to get started
            </Text>
          </View>

          {/* Company Name Field */}
          <CustomInput
            control={control}
            name="companyName"
            label="Company Name"
            placeholder="Enter company name"
            rules={{
              required: 'Company name is required',
              minLength: { value: 2, message: 'Company name must be at least 2 characters' },
            }}
          />

          {/* GST Number Field */}
          <CustomInput
            control={control}
            name="gstNumber"
            label="GST Number"
            placeholder="Enter GST number (optional)"
            autoCapitalize="characters"
            rules={{
              pattern: {
                value: /^[0-9]{2}[A-Z]{5}[0-9]{4}[A-Z]{1}[1-9A-Z]{1}Z[0-9A-Z]{1}$/,
                message: 'Invalid GST number format',
              },
            }}
          />

          {/* Full Name Field */}
          <CustomInput
            control={control}
            name="fullName"
            label="Full Name"
            placeholder="Enter your full name"
            rules={{
              required: 'Full name is required',
              minLength: { value: 2, message: 'Full name must be at least 2 characters' },
            }}
          />

          {/* Email Field */}
          <CustomInput
            control={control}
            name="email"
            label="Email Address"
            placeholder="Enter your email"
            keyboardType="email-address"
            autoCapitalize="none"
            rules={{
              required: 'Email is required',
              pattern: {
                value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                message: 'Invalid email address',
              },
            }}
          />

          {/* Phone Number Field */}
          <CustomInput
            control={control}
            name="phone"
            label="Phone Number"
            placeholder="Enter your phone number"
            keyboardType="phone-pad"
            rules={{
              required: 'Phone number is required',
              pattern: {
                value: /^[+]?[(]?[0-9]{1,4}[)]?[-\s.]?[(]?[0-9]{1,4}[)]?[-\s.]?[0-9]{1,9}$/,
                message: 'Invalid phone number',
              },
            }}
          />

          {/* Address Field */}
          <CustomInput
            control={control}
            name="address"
            label="Address"
            placeholder="Enter your address (optional)"
            multiline
            numberOfLines={2}
          />

          {/* Password Field */}
          <CustomInput
            control={control}
            name="password"
            label="Password"
            placeholder="Enter your password"
            secureTextEntry={true}
            autoCapitalize="none"
            rules={{
              required: 'Password is required',
              minLength: { value: 6, message: 'Password must be at least 6 characters' },
            }}
          />

          {/* Confirm Password Field */}
          <CustomInput
            control={control}
            name="confirmPassword"
            label="Confirm Password"
            placeholder="Re-enter your password"
            secureTextEntry={true}
            autoCapitalize="none"
            rules={{
              required: 'Please confirm your password',
              validate: (value: string) =>
                value === password || 'Passwords do not match',
            }}
          />

          {/* Create Account Button */}
          <TouchableOpacity
            onPress={handleSubmit(onSubmit)}
            disabled={isLoading}
            className={`bg-accent rounded-lg py-3.5 items-center mt-2 ${
              isLoading ? 'opacity-50' : ''
            }`}
            activeOpacity={0.8}
          >
            {isLoading ? (
              <View className="flex-row items-center gap-2">
                <ActivityIndicator size="small" color="#ffffff" />
                <Text className="font-heading text-contrast text-base">Creating Account...</Text>
              </View>
            ) : (
              <Text className="font-heading text-contrast text-base">Create Account</Text>
            )}
          </TouchableOpacity>

          {/* Sign In Link */}
          <View className="flex-row items-center justify-center mt-6">
            <Text className="font-body text-default text-sm">
              Already have an account?{' '}
            </Text>
            <TouchableOpacity onPress={() => router.back()}>
              <Text className="font-subheading text-accent text-sm">Sign In</Text>
            </TouchableOpacity>
          </View>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}