// components/pages/auth/OTPVerificationForm.tsx
import { resendVerification, verifyEmail } from '@/api/mutation';
import AnimatedButton, { ButtonState } from '@/components/shared/AnimatedButton';
import { Ionicons } from '@expo/vector-icons';
import { router, useLocalSearchParams } from 'expo-router';
import React, { useRef, useState } from 'react';
import { ActivityIndicator, Alert, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { KeyboardAwareScrollView } from 'react-native-keyboard-aware-scroll-view';

const AUTH_FORM_MAX_WIDTH = 420;

export default function OTPVerificationForm() {
  const params = useLocalSearchParams();
  const email = (params.email as string) || '';
  const [otp, setOtp] = useState(['', '', '', '', '', '']);
  const [buttonState, setButtonState] = useState<ButtonState>('idle');
  const [isResending, setIsResending] = useState(false);
  const inputRefs = useRef<(TextInput | null)[]>([]);
  const buttonStateRef = useRef<ButtonState>('idle');

  const handleOtpChange = (value: string, index: number) => {
    if (value.length > 1) {
      // Handle paste
      const pastedOtp = value.slice(0, 6).split('');
      const newOtp = [...otp];
      pastedOtp.forEach((char, i) => {
        if (index + i < 6) {
          newOtp[index + i] = char;
        }
      });
      setOtp(newOtp);
      // Focus last filled input
      const nextIndex = Math.min(index + pastedOtp.length, 5);
      inputRefs.current[nextIndex]?.focus();
      return;
    }

    const newOtp = [...otp];
    newOtp[index] = value;
    setOtp(newOtp);

    // Auto-focus next input
    if (value && index < 5) {
      inputRefs.current[index + 1]?.focus();
    }
  };

  const handleKeyPress = (key: string, index: number) => {
    if (key === 'Backspace' && !otp[index] && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }
  };

  const handleVerify = async () => {
    const otpCode = otp.join('');
    if (otpCode.length !== 6) {
      return;
    }

    if (!email) {
      buttonStateRef.current = 'error';
      setButtonState('error');
      return;
    }

    setButtonState('loading');
    try {
      const response = await verifyEmail({
        email,
        code: otpCode,
      });

      if (response?.success) {
        buttonStateRef.current = 'success';
        setButtonState('success');
      } else {
        // API returned error response (success: false)
        buttonStateRef.current = 'error';
        setButtonState('error');
      }
    } catch (error) {
      buttonStateRef.current = 'error';
      setButtonState('error');
    }
  };

  const handleAnimationFinish = () => {
    const currentState = buttonStateRef.current;
    if (currentState === 'success') {
      // Navigate to sign-in after success animation completes
      router.replace('/(auth)/sign-in');
      buttonStateRef.current = 'idle';
      setButtonState('idle');
    } else if (currentState === 'error') {
      // Reset to idle after error animation completes
      buttonStateRef.current = 'idle';
      setButtonState('idle');
    }
  };

  const handleResendCode = async () => {
    if (!email) {
      Alert.alert('Error', 'Email is required to resend OTP.');
      return;
    }

    setIsResending(true);
    try {
      const response = await resendVerification({ email });
      
      if (response?.success) {
        Alert.alert('Success', 'Verification code has been resent to your email.');
      } else {
        Alert.alert('Error', response?.message || 'Failed to resend verification code. Please try again.');
      }
    } catch (error) {
      Alert.alert('Error', 'Network error. Please check your connection and try again.');
    } finally {
      setIsResending(false);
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
          style={{ borderWidth: 1, borderColor: 'rgba(68, 68, 68, 0.1)' }}
        >
        {/* Header */}
        <View className="items-center mb-6">
          <View className="w-16 h-16 rounded-full bg-accent/10 items-center justify-center mb-4">
            <Ionicons name="mail-outline" size={32} color="#3fbbc0" />
          </View>
          <Text className="font-heading text-heading text-3xl mb-2">
            Verify Your Email
          </Text>
          <Text className="font-body text-default text-sm text-center">
            We've sent a verification code to
          </Text>
          <Text className="font-subheading text-accent text-sm mt-1">
            {email}
          </Text>
        </View>

        {/* OTP Input Fields */}
        <View className="flex-row justify-between mb-6">
          {otp.map((digit, index) => (
            <TextInput
              key={index}
              ref={(ref) => {
                inputRefs.current[index] = ref;
              }}
              className="w-12 h-14 bg-surface rounded-lg text-center font-heading text-heading text-2xl"
              style={{
                borderWidth: 1,
                borderColor: 'rgba(68, 68, 68, 0.2)',
              }}
              value={digit}
              onChangeText={(value) => handleOtpChange(value, index)}
              onKeyPress={({ nativeEvent }) => handleKeyPress(nativeEvent.key, index)}
              keyboardType="number-pad"
              maxLength={1}
              selectTextOnFocus
            />
          ))}
        </View>

        {/* Verify Button */}
        <AnimatedButton
          state={buttonState}
          onPress={handleVerify}
          idleText="Verify"
          loadingText="Verifying..."
          disabled={otp.join('').length !== 6}
          style={{ height: 50, marginBottom: 16 }}
          textSize="base"
          onAnimationFinish={handleAnimationFinish}
        />

        {/* Resend Code */}
        <View className="items-center">
          <Text className="font-body text-default text-sm mb-2">
            Didn't receive the code?
          </Text>
          <TouchableOpacity
            onPress={handleResendCode}
            disabled={isResending}
            activeOpacity={0.7}
          >
            {isResending ? (
              <View className="flex-row items-center gap-2">
                <ActivityIndicator size="small" color="#3fbbc0" />
                <Text className="font-subheading text-accent text-sm">Sending...</Text>
              </View>
            ) : (
              <Text className="font-subheading text-accent text-sm">Resend Code</Text>
            )}
          </TouchableOpacity>
        </View>

        {/* Back to Sign In Link */}
        <View className="flex-row items-center justify-center mt-6">
          <Text className="font-body text-default text-sm">
            Wrong email?{' '}
          </Text>
          <TouchableOpacity onPress={() => router.back()}>
            <Text className="font-subheading text-accent text-sm">Go Back</Text>
          </TouchableOpacity>
        </View>
        </View>
      </View>
    </KeyboardAwareScrollView>
  );
}
