import CustomInput from '@/components/shared/ui/CustomInput';
import BaseModal from '@/components/shared/Modal';
import { useForm } from 'react-hook-form';
import React from 'react';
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
  onSave: (data: EditProfileFormData) => void;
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

  const onSubmit = (data: EditProfileFormData) => {
    onSave(data);
    onClose();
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
            <Text className="font-subheading text-white text-sm">Save Changes</Text>
          </TouchableOpacity>
        </View>
      </View>
    </BaseModal>
  );
}