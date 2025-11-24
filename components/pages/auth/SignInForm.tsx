// components/pages/auth/SignInForm.tsx
import { CustomInput } from '@/components/shared';
import { router } from 'expo-router';
import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { ActivityIndicator, KeyboardAvoidingView, Platform, ScrollView, Text, TouchableOpacity, View } from 'react-native';

export type SignInFormData = {
  email: string;
  password: string;
};

export default function SignInForm() {
  const [isLoading, setIsLoading] = useState(false);
  const { control, handleSubmit } = useForm<SignInFormData>({
    defaultValues: {
      email: '',
      password: '',
    },
  });

  const onSubmit = async (data: SignInFormData) => {
    setIsLoading(true);
    try {
      // TODO: Integrate with auth API
      console.log('Sign in data:', data);
      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 1500));
      // router.replace('/(tabs)'); // Navigate to home after successful login
    } catch (error) {
      console.error('Sign in error:', error);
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
        contentContainerStyle={{
          flexGrow: 1,
          justifyContent: 'center',
          padding: 20,
        }}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
      >
        <View className="bg-surface rounded-2xl p-6 border border-default/10">
          {/* Header */}
          <View className="items-center mb-6">
            <Text className="font-heading text-heading text-3xl mb-2">
              Welcome Back
            </Text>
            <Text className="font-body text-default text-sm">
              Sign in to your account
            </Text>
          </View>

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

          {/* Password Field */}
          <CustomInput
            control={control}
            name="password"
            label="Password"
            secureTextEntry={true}
            placeholder="Enter your password"
            autoCapitalize="none"
            rules={{
              required: 'Password is required',
              minLength: { value: 6, message: 'Password must be at least 6 characters' },
            }}
          />

          {/* Forgot Password */}
          <TouchableOpacity
            onPress={() => {
              // TODO: Navigate to forgot password page
              console.log('Forgot password pressed');
            }}
            className="self-end mb-6"
          >
            <Text className="font-body text-accent text-sm">Forgot Password?</Text>
          </TouchableOpacity>

          {/* Sign In Button */}
          <TouchableOpacity
            onPress={handleSubmit(onSubmit)}
            disabled={isLoading}
            className={`bg-accent rounded-lg py-3.5 items-center ${
              isLoading ? 'opacity-50' : ''
            }`}
            activeOpacity={0.8}
          >
            {isLoading ? (
              <View className="flex-row items-center gap-2">
                <ActivityIndicator size="small" color="#ffffff" />
                <Text className="font-heading text-contrast text-base">Signing In...</Text>
              </View>
            ) : (
              <Text className="font-heading text-contrast text-base">Sign In</Text>
            )}
          </TouchableOpacity>

          {/* Sign Up Link */}
          <View className="flex-row items-center justify-center mt-6">
            <Text className="font-body text-default text-sm">
              Don't have an account?{' '}
            </Text>
            <TouchableOpacity onPress={() => router.push('/(auth)/sign-up')}>
              <Text className="font-subheading text-accent text-sm">Sign Up</Text>
            </TouchableOpacity>
          </View>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}