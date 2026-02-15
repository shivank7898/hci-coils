// components/pages/auth/SignUpForm.tsx
import { signUp } from '@/api/mutation';
import { CustomInput } from '@/components/shared';
import AnimatedButton, { ButtonState } from '@/components/shared/AnimatedButton';
import { router } from 'expo-router';
import React, { useRef, useState } from 'react';
import { useForm } from 'react-hook-form';
import { Text, TouchableOpacity, View } from 'react-native';
import { KeyboardAwareScrollView } from 'react-native-keyboard-aware-scroll-view';

const AUTH_FORM_MAX_WIDTH = 420;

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
  const [buttonState, setButtonState] = useState<ButtonState>('idle');
  const [verificationEmail, setVerificationEmail] = useState<string>('');
  const buttonStateRef = useRef<ButtonState>('idle');
  const { control, handleSubmit, watch, formState: { errors } } = useForm<SignUpFormData>({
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

  console.log(errors);

  const password = watch('password');

  const onSubmit = async (data: SignUpFormData) => {
    setButtonState('loading');
    try {
      // Prepare payload matching API requirements
      const payload = {
        companyName: data.companyName,
        fullName: data.fullName,
        email: data.email,
        phone: data.phone,
        password: data.password,
        ...(data.gstNumber && { gstNumber: data.gstNumber }),
        ...(data.address && { address: data.address }),
      };

      const response = await signUp(payload);

      if (response?.success) {
        // Store email for navigation after animation completes
        setVerificationEmail(response.email || data.email);
        buttonStateRef.current = 'success';
        setButtonState('success');
      } else {
        // API returned error response (success: false)
        buttonStateRef.current = 'error';
        setButtonState('error');
      }
    } catch (error) {
      console.error('Sign up error:', error);
      buttonStateRef.current = 'error';
      setButtonState('error');
    }
  };

  const handleAnimationFinish = () => {
    const currentState = buttonStateRef.current;
    if (currentState === 'success') {
      // Navigate to OTP verification page after success animation completes
      router.push({
        pathname: '/(auth)/otp-verification',
        params: { email: verificationEmail },
      });
      buttonStateRef.current = 'idle';
      setButtonState('idle');
    } else if (currentState === 'error') {
      // Reset to idle after error animation completes
      buttonStateRef.current = 'idle';
      setButtonState('idle');
    }
  };

  return (
    <KeyboardAwareScrollView
      className="flex-1 bg-background"
      contentContainerStyle={{
        paddingHorizontal: 20,
        paddingTop: 40,
        paddingBottom: 40,
        alignItems: 'center',
      }}
      showsVerticalScrollIndicator={false}
      enableOnAndroid
      extraScrollHeight={100}
      keyboardShouldPersistTaps="handled"
    >
      <View
        style={{
          width: '100%',
          maxWidth: AUTH_FORM_MAX_WIDTH,
          alignSelf: 'center',
        }}
      >
      <View 
        className="bg-surface rounded-2xl p-6"
        style={{ borderWidth: 1, borderColor: 'rgba(68, 68, 68, 0.1)' }}>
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
              value: /^[0-9A-Za-z]{15}$/,
              message: 'GST number must be exactly 15 characters',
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
        <AnimatedButton
          state={buttonState}
          onPress={handleSubmit(onSubmit)}
          idleText="Create Account"
          loadingText="Creating Account..."
          style={{ height: 50, marginTop: 8 }}
          textSize="base"
          onAnimationFinish={handleAnimationFinish}
        />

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
      </View>
    </KeyboardAwareScrollView>
  );
}