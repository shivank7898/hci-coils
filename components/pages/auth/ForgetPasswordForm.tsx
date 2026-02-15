// components/pages/auth/ForgetPasswordForm.tsx
import { forgotPassword } from '@/api/mutation';
import { CustomInput } from '@/components/shared';
import AnimatedButton, { ButtonState } from '@/components/shared/AnimatedButton';
import { router } from 'expo-router';
import React, { useRef, useState } from 'react';
import { useForm } from 'react-hook-form';
import { Text, TouchableOpacity, View } from 'react-native';
import { KeyboardAwareScrollView } from 'react-native-keyboard-aware-scroll-view';

const AUTH_FORM_MAX_WIDTH = 420;

export type ForgetPasswordFormData = {
  email: string;
};

interface FormState {
  buttonState: ButtonState;
  message: string;
  messageType: 'success' | 'error' | null;
}

export default function ForgetPasswordForm() {
  const [formState, setFormState] = useState<FormState>({
    buttonState: 'idle',
    message: '',
    messageType: null,
  });
  const buttonStateRef = useRef<ButtonState>('idle');
  const { control, handleSubmit } = useForm<ForgetPasswordFormData>({
    defaultValues: {
      email: '',
    },
  });

  const onSubmit = async (data: ForgetPasswordFormData) => {
    // Single state update - reduces re-renders
    setFormState({
      buttonState: 'loading',
      message: '',
      messageType: null,
    });
    
    try {
      const response = await forgotPassword({
        email: data.email,
      });

      if (response?.success) {
        buttonStateRef.current = 'success';
        setFormState({
          buttonState: 'success',
          message: `Reset link has been sent to ${data.email}. Please check your email.`,
          messageType: 'success',
        });
      } else {
        // API returned error response (success: false)
        const errorMsg = response?.message || response?.error?.message || 'An error occurred. Please try again.';
        buttonStateRef.current = 'error';
        setFormState({
          buttonState: 'error',
          message: errorMsg,
          messageType: 'error',
        });
      }
    } catch (error) {
      console.error('Forget password error:', error);
      buttonStateRef.current = 'error';
      setFormState({
        buttonState: 'error',
        message: 'Network error. Please check your connection and try again.',
        messageType: 'error',
      });
    }
  };

  const handleAnimationFinish = () => {
    const currentState = buttonStateRef.current;
    if (currentState === 'success') {
      // Keep success message visible for 3 seconds before navigating back
      setTimeout(() => {
        router.back();
        buttonStateRef.current = 'idle';
        setFormState({
          buttonState: 'idle',
          message: '',
          messageType: null,
        });
      }, 3000);
    } else if (currentState === 'error') {
      // Reset to idle after error animation completes
      buttonStateRef.current = 'idle';
      setFormState(prev => ({
        ...prev,
        buttonState: 'idle',
        // Keep message visible until user tries again
      }));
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
            Forgot Password?
          </Text>
          <Text className="font-body text-default text-sm text-center">
            Enter your email address and we'll send you a code to reset your password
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

        {/* Submit Button */}
        <AnimatedButton
          state={formState.buttonState}
          onPress={handleSubmit(onSubmit)}
          idleText="Send Reset Link"
          loadingText="Sending..."
          idleIcon="mail-outline"
          style={{ height: 50, marginTop: 8 }}
          textSize="base"
          iconSize={20}
          onAnimationFinish={handleAnimationFinish}
        />

        {/* Message Display */}
        {formState.message && formState.messageType && (
          <View 
            className={`mt-3 p-3 rounded-lg border ${
              formState.messageType === 'success' 
                ? 'bg-green-50 border-green-200' 
                : 'bg-red-50 border-red-200'
            }`}>
            <Text 
              className={`font-body text-sm text-center ${
                formState.messageType === 'success' 
                  ? 'text-green-700' 
                  : 'text-red-600'
              }`}>
              {formState.message}
            </Text>
          </View>
        )}

        {/* Back to Sign In Link */}
        <View className="flex-row items-center justify-center mt-6">
          <Text className="font-body text-default text-sm">
            Remember your password?{' '}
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
