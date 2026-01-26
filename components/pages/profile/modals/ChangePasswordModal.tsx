import BaseModal from '@/components/shared/Modal';
import CustomInput from '@/components/shared/ui/CustomInput';
import React from 'react';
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
  onUpdate: (data: ChangePasswordFormData) => void;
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

  const onSubmit = (data: ChangePasswordFormData) => {
    onUpdate(data);
    onClose();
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

        {/* Action Buttons */}
        <View className="flex-row justify-end gap-3 mt-4">
          <TouchableOpacity
            onPress={onClose}
            className="px-6 py-2.5 rounded-lg bg-default/10"
            activeOpacity={0.7}
          >
            <Text className="font-subheading text-default text-sm">Cancel</Text>
          </TouchableOpacity>

          <TouchableOpacity
            onPress={handleSubmit(onSubmit)}
            className="px-6 py-2.5 rounded-lg bg-accent"
            activeOpacity={0.8}
          >
            <Text className="font-subheading text-white text-sm">Update Password</Text>
          </TouchableOpacity>
        </View>
      </View>
    </BaseModal>
  );
}