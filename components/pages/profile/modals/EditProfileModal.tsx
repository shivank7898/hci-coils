import CustomInput from '@/components/shared/ui/CustomInput';
import BaseModal from '@/components/shared/Modal';
import AnimatedButton, { ButtonState } from '@/components/shared/AnimatedButton';
import { useForm } from 'react-hook-form';
import React, { useRef, useState } from 'react';
import { Text, TouchableOpacity, View } from 'react-native';

interface EditProfileFormData {
  fullName: string;
  phone: string;
}

interface EditProfileModalProps {
  visible: boolean;
  onClose: () => void;
  initialData: {
    fullName: string;
    phone: string;
  };
  onSave: (data: EditProfileFormData) => Promise<{ success: boolean; message?: string }>;
}

export default function EditProfileModal({
  visible,
  onClose,
  initialData,
  onSave,
}: EditProfileModalProps) {
  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<EditProfileFormData>({
    defaultValues: {
      fullName: initialData.fullName,
      phone: initialData.phone,
    },
  });

  const [buttonState, setButtonState] = useState<ButtonState>('idle');
  const buttonStateRef = useRef<ButtonState>('idle');
  const [errorMessage, setErrorMessage] = useState<string>('');

  const onSubmit = async (data: EditProfileFormData) => {
    buttonStateRef.current = 'loading';
    setButtonState('loading');
    setErrorMessage('');

    try {
      const result = await onSave(data);

      if (!result || !result.success) {
        const message =
          result?.message || 'Something went wrong while updating your profile.';
        setErrorMessage(message);
        buttonStateRef.current = 'error';
        setButtonState('error');
        return;
      }

      buttonStateRef.current = 'success';
      setButtonState('success');
    } catch (error) {
      console.error('EditProfileModal submit error:', error);
      const message =
        error instanceof Error
          ? error.message
          : 'Something went wrong while updating your profile.';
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

  return (
    <BaseModal visible={visible} onClose={onClose} title="Edit Profile">
      <View>
        <CustomInput
          control={control}
          name="fullName"
          label="Full Name"
          placeholder="Enter your full name"
          rules={{
            required: 'Full name is required',
            minLength: {
              value: 2,
              message: 'Full name must be at least 2 characters',
            },
          }}
        />

        <CustomInput
          control={control}
          name="phone"
          label="Phone"
          placeholder="Enter your phone number"
          keyboardType="phone-pad"
          rules={{
            required: 'Phone number is required',
            pattern: {
              value: /^\+?[1-9]\d{1,14}$/,
              message: 'Please enter a valid phone number',
            },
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
            idleText="Save Changes"
            loadingText="Saving..."
            style={{ paddingHorizontal: 24, height: 40, minWidth: 160 }}
            textSize="sm"
            onAnimationFinish={handleAnimationFinish}
          />
        </View>
      </View>
    </BaseModal>
  );
}