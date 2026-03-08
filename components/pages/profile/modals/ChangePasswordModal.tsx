import BaseModal from '@/components/shared/Modal';
import CustomInput from '@/components/shared/ui/CustomInput';
import AnimatedButton, { ButtonState } from '@/components/shared/AnimatedButton';
import React, { useRef, useState } from 'react';
import { useForm } from 'react-hook-form';
import { Text, TouchableOpacity, View } from 'react-native';

interface ChangePasswordFormData {
  currentPassword: string;
  newPassword: string;
  confirmPassword: string;
}

interface ChangePasswordModalProps {
  visible: boolean;
  onClose: () => void;
  onUpdate: (
    data: ChangePasswordFormData
  ) => Promise<{ success: boolean; message?: string }>;
}

export default function ChangePasswordModal({
  visible,
  onClose,
  onUpdate,
}: ChangePasswordModalProps) {
  const {
    control,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm<ChangePasswordFormData>({
    defaultValues: {
      currentPassword: '',
      newPassword: '',
      confirmPassword: '',
    },
  });

  const newPassword = watch('newPassword');

  const [buttonState, setButtonState] = useState<ButtonState>('idle');
  const buttonStateRef = useRef<ButtonState>('idle');
  const [errorMessage, setErrorMessage] = useState<string>('');

  const onSubmit = async (data: ChangePasswordFormData) => {
    buttonStateRef.current = 'loading';
    setButtonState('loading');
    setErrorMessage('');

    try {
      const result = await onUpdate(data);

      if (!result || !result.success) {
        const message =
          result?.message || 'Something went wrong while updating your password.';
        setErrorMessage(message);
        buttonStateRef.current = 'error';
        setButtonState('error');
        return;
      }

      buttonStateRef.current = 'success';
      setButtonState('success');
    } catch (error) {
      console.error('ChangePasswordModal submit error:', error);
      const message =
        error instanceof Error
          ? error.message
          : 'Something went wrong while updating your password.';
      setErrorMessage(message);
      buttonStateRef.current = 'error';
      setButtonState('error');
    }
  };

  const handleAnimationFinish = () => {
    const currentState = buttonStateRef.current;

    if (currentState === 'success') {
      buttonStateRef.current = 'idle';
      setButtonState('idle');
      onClose();
    } else {
      buttonStateRef.current = 'idle';
      setButtonState('idle');
    }
  };

  const passwordRequirements = 'Password must be at least 8 characters long and include uppercase, lowercase, number, and special character';

  return (
    <BaseModal visible={visible} onClose={onClose} title="Change Password">
      <View>
        <CustomInput
          control={control}
          name="currentPassword"
          label="Current Password"
          placeholder="Enter current password"
          secureTextEntry
          rules={{
            required: 'Current password is required',
          }}
        />

        <CustomInput
          control={control}
          name="newPassword"
          label="New Password"
          placeholder="Enter new password"
          secureTextEntry
          rules={{
            required: 'New password is required',
            minLength: {
              value: 8,
              message: 'Password must be at least 8 characters',
            },
            pattern: {
              value: /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]/,
              message: 'Password must include uppercase, lowercase, number, and special character',
            },
          }}
        />

        {/* Password Requirements */}
        <Text className="font-body text-muted text-xs mb-4 px-1">
          {passwordRequirements}
        </Text>

        <CustomInput
          control={control}
          name="confirmPassword"
          label="Confirm New Password"
          placeholder="Confirm new password"
          secureTextEntry
          rules={{
            required: 'Please confirm your password',
            validate: (value: string) =>
              value === newPassword || 'Passwords do not match',
          }}
        />

        {/* Error message */}
        {errorMessage && buttonState === 'error' && (
          <View className="mt-3 p-3 bg-red-50 rounded-lg border border-red-200">
            <Text className="font-body text-red-600 text-xs text-center">
              {errorMessage}
            </Text>
          </View>
        )}

        {/* Action Buttons */}
        <View className="flex-row justify-end gap-3 mt-4">
          <TouchableOpacity
            onPress={onClose}
            className="px-6 py-2.5 rounded-lg bg-default/10"
            activeOpacity={0.7}
          >
            <Text className="font-subheading text-default text-sm">Cancel</Text>
          </TouchableOpacity>

          <AnimatedButton
            state={buttonState}
            onPress={handleSubmit(onSubmit)}
            idleText="Update Password"
            loadingText="Updating..."
            style={{ paddingHorizontal: 24, height: 40, minWidth: 160 }}
            textSize="sm"
            onAnimationFinish={handleAnimationFinish}
          />
        </View>
      </View>
    </BaseModal>
  );
}