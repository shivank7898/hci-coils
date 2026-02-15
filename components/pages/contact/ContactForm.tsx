import { submitContactForm } from '@/api';
import { SuccessAnimation } from '@/assets';
import { CustomInput, LottieAnimation } from '@/components/shared';
import { useApiMutation } from '@/hooks';
import { Ionicons } from '@expo/vector-icons';
import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { ActivityIndicator, Text, TouchableOpacity, View } from 'react-native';

export type ContactFormData = {
  name: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
};

const fullWidthButtonStyle = { alignSelf: 'stretch' as const };

export default function ContactForm() {
  const [showSuccess, setShowSuccess] = useState(false);
  const { control, handleSubmit, reset } = useForm<ContactFormData>({
    defaultValues: {
      name: '',
      email: '',
      phone: '',
      subject: '',
      message: '',
    },
  });

  const { mutate, isPending, isError, error } = useApiMutation(submitContactForm, {
    showSuccessToast: false,
    onSuccess: () => {
        setShowSuccess(true);
        reset();
      },
    onError: (err) => console.error('Contact form error:', err),
  });

  if (showSuccess) {
    return (
      <View className="bg-surface rounded-xl p-5 border border-default/10 min-h-[400px] items-center justify-center">
        <LottieAnimation
          source={SuccessAnimation}
          size={250}
          title="Message Sent!"
          message="Thank you for contacting us! We will get back to you shortly."
        />
        
        <TouchableOpacity
          onPress={() => setShowSuccess(false)}
          className="mt-6 bg-accent rounded-lg py-3 px-6"
          style={fullWidthButtonStyle}
        >
          <Text className="font-heading text-contrast text-base">Send Another Message</Text>
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <View className="bg-surface rounded-xl p-5 border border-default/10">
      {/* Header */}
      <View className="flex-row items-center gap-2 mb-4">
        <View className="w-8 h-8 rounded-lg bg-accent/10 items-center justify-center">
          <Ionicons name="chatbubble-outline" size={18} color="#3fbbc0" />
        </View>
        <Text className="font-heading text-heading text-lg">Send us a Message</Text>
      </View>

      {/* Name Field */}
      <CustomInput
        control={control}
        name="name"
        label="Your Name"
        placeholder="Enter your name"
        rules={{
          required: 'Name is required',
          minLength: { value: 2, message: 'Name must be at least 2 characters' },
        }}
      />

      {/* Email Field */}
      <CustomInput
        control={control}
        name="email"
        label="Your Email"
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

      {/* Phone Field */}
      <CustomInput
        control={control}
        name="phone"
        label="Phone Number (Optional)"
        placeholder="Enter your phone number"
        keyboardType="phone-pad"
        rules={{
          pattern: {
            value: /^[+]?[(]?[0-9]{1,4}[)]?[-\s.]?[(]?[0-9]{1,4}[)]?[-\s.]?[0-9]{1,9}$/,
            message: 'Invalid phone number',
          },
        }}
      />

      {/* Subject Field */}
      <CustomInput
        control={control}
        name="subject"
        label="Subject"
        placeholder="Enter subject"
        rules={{
          required: 'Subject is required',
          minLength: { value: 3, message: 'Subject must be at least 3 characters' },
        }}
      />

      {/* Message Field */}
      <CustomInput
        control={control}
        name="message"
        label="Message"
        placeholder="Enter your message"
        multiline
        numberOfLines={4}
        rules={{
          required: 'Message is required',
          minLength: { value: 10, message: 'Message must be at least 10 characters' },
        }}
      />

      {/* Submit Button - full width on all screens */}
      <TouchableOpacity
        onPress={handleSubmit((data) => mutate(data))}
        disabled={isPending}
        className={`bg-accent rounded-lg py-3.5 items-center flex-row justify-center gap-2 ${
          isPending ? 'opacity-50' : ''
        }`}
        style={fullWidthButtonStyle}
        activeOpacity={0.8}
      >
        {isPending ? (
          <>
            <ActivityIndicator size="small" color="#ffffff" />
            <Text className="font-heading text-contrast text-base">Sending...</Text>
          </>
        ) : (
          <>
            <Ionicons name="send" size={18} color="#ffffff" />
            <Text className="font-heading text-contrast text-base">Send Message</Text>
          </>
        )}
      </TouchableOpacity>

      {/* Error Display */}
      {isError && error && (
        <View className="mt-4 p-3 bg-red-50 border border-red-200 rounded-lg">
          <Text className="font-body text-red-600 text-sm">
            {error.message || 'Failed to send message'}
          </Text>
        </View>
      )}
    </View>
  );
}