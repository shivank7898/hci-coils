// components/pages/auth/SignInForm.tsx
import { resendVerification, signIn } from '@/api/mutation';
import { CustomInput } from '@/components/shared';
import AnimatedButton, { ButtonState } from '@/components/shared/AnimatedButton';
import { storeAuthData } from '@/helper/authHelper';
import { useCartStore } from '@/store';
import { router } from 'expo-router';
import React, { useRef, useState } from 'react';
import { useForm } from 'react-hook-form';
import { Alert, Text, TouchableOpacity, View } from 'react-native';
import { KeyboardAwareScrollView } from 'react-native-keyboard-aware-scroll-view';

const AUTH_FORM_MAX_WIDTH = 420;

export type SignInFormData = {
  email: string;
  password: string;
};

export default function SignInForm() {
  const [buttonState, setButtonState] = useState<ButtonState>('idle');
  const [errorMessage, setErrorMessage] = useState<string>('');
  const [isResendingOTP, setIsResendingOTP] = useState(false);
  const buttonStateRef = useRef<ButtonState>('idle');
  const { control, handleSubmit } = useForm<SignInFormData>({
    defaultValues: {
      email: '',
      password: '',
    },
  });

  const onSubmit = async (data: SignInFormData) => {
    setButtonState('loading');
    setErrorMessage('');
    try {
      const response = await signIn({
        email: data.email,
        password: data.password,
      });

      if (!response || !response.success || !response.token) {
        const errorMsg = response?.message || 'Invalid email or password. Please try again.';
        
        if (errorMsg.includes('Account not verified') || errorMsg.includes('not verified')) {
          setIsResendingOTP(true);
          setButtonState('loading');
          
          try {
            const resendResponse = await resendVerification({ email: data.email });
            
            setIsResendingOTP(false);
            setButtonState('idle');
            
            if (resendResponse?.success) {
              Alert.alert(
                'OTP Resent',
                'Verification code has been resent to your email. Redirecting to verification...',
                [
                  {
                    text: 'OK',
                    onPress: () => {
                      router.push({
                        pathname: '/(auth)/otp-verification',
                        params: { email: data.email },
                      });
                    },
                  },
                ]
              );
            } else {
              Alert.alert(
                'Error',
                resendResponse?.message || 'Failed to resend OTP. Please try again.',
                [{ text: 'OK' }]
              );
              setErrorMessage('Failed to resend OTP. Please try again.');
              buttonStateRef.current = 'error';
              setButtonState('error');
            }
          } catch (error) {
            setIsResendingOTP(false);
            setButtonState('idle');
            Alert.alert(
              'Error',
              'Failed to resend OTP. Please try again.',
              [{ text: 'OK' }]
            );
            setErrorMessage('Network error. Please try again.');
            buttonStateRef.current = 'error';
            setButtonState('error');
          }
          return;
        }
        
        setErrorMessage(errorMsg);
        buttonStateRef.current = 'error';
        setButtonState('error');
        return;
      }

      await storeAuthData({
        token: response.token,
        userData: response.userData,
        user: response.user,
      });

      try {
        await useCartStore.getState().syncCart();
      } catch (error) {
        // Continue with login even if cart sync fails
      }

      buttonStateRef.current = 'success';
      setButtonState('success');
    } catch (error) {
      setErrorMessage('Network error. Please check your connection and try again.');
      buttonStateRef.current = 'error';
      setButtonState('error');
    }
  };

  const handleAnimationFinish = () => {
    const currentState = buttonStateRef.current;
    
    if (currentState === 'success') {
      router.replace('/(tabs)');
      buttonStateRef.current = 'idle';
      setButtonState('idle');
      setErrorMessage('');
    } else {
      buttonStateRef.current = 'idle';
      setButtonState('idle');
    }
  };


  return (
    <KeyboardAwareScrollView
      className="flex-1 bg-background"
      contentContainerStyle={{
        flexGrow: 1,
        justifyContent: 'center',
        paddingHorizontal: 20,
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
          onPress={() => router.push('/(auth)/forget-password')}
          className="self-end mb-6"
        >
          <Text className="font-body text-accent text-sm">Forgot Password?</Text>
        </TouchableOpacity>

        {/* Sign In Button */}
        <AnimatedButton
          state={buttonState}
          onPress={handleSubmit(onSubmit)}
          idleText="Sign In"
          loadingText={isResendingOTP ? "Resending OTP..." : "Signing In..."}
          style={{ height: 50 }}
          textSize="base"
          onAnimationFinish={handleAnimationFinish}
        />

        {/* Error Message Display */}
        {errorMessage && buttonState === 'error' && (
          <View className="mt-3 p-3 bg-red-50 rounded-lg border border-red-200">
            <Text className="font-body text-red-600 text-sm text-center">
              {errorMessage}
            </Text>
          </View>
        )}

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
      </View>
    </KeyboardAwareScrollView>
  );
}