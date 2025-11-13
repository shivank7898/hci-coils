import { submitContactForm } from '@/api';
import { CustomInput } from '@/components/shared';
import { useApiMutation } from '@/hooks';
import { Ionicons } from '@expo/vector-icons';
import React from 'react';
import { useForm } from 'react-hook-form';
import { Alert, Text, TouchableOpacity, View } from 'react-native';

export type ContactFormData = {
    name: string;
    email: string;
    subject: string;
    message: string;
};

type Props = {
    onSubmit?: (data: ContactFormData) => void;
};

export default function ContactForm({ onSubmit }: Props) {
    const { control, handleSubmit, reset } = useForm<ContactFormData>({
        defaultValues: {
            name: '',
            email: '',
            subject: '',
            message: '',
        },
    });

    const mutation = useApiMutation(submitContactForm, {
        showSuccessToast: true,
        successMessage: 'Thank you for contacting us! We will get back to you shortly.',
        onSuccess: (data) => {
          console.log('Contact form submitted successfully:', data);
          reset(); // Clear form on success
        },
        onError: (error) => {
          console.error('Contact form submission error:', error);
          Alert.alert(
            'Submission Failed',
            error.message || 'Failed to submit contact form. Please try again.',
            [{ text: 'OK' }]
          );
        },
      });

    const handleFormSubmit = (data: ContactFormData) => {
        if (onSubmit) {
            onSubmit(data);
        } else {
            // Default behavior
            console.log('Form data:', data);
            Alert.alert(
                'Message Sent!',
                'Thank you for contacting us. We will get back to you soon.',
                [{ text: 'OK', onPress: () => reset() }]
            );
        }
    };

    return (
        <View className="bg-surface rounded-xl p-5 border border-default/10">
            <View className="flex-row items-center gap-2 mb-4">
                <View className="w-8 h-8 rounded-lg bg-accent/10 items-center justify-center">
                    <Ionicons name="chatbubble-outline" size={18} color="#3fbbc0" />
                </View>
                <Text className="font-heading text-heading text-lg">Send us a Message</Text>
            </View>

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

            <TouchableOpacity
                onPress={handleSubmit(handleFormSubmit)}
                className="bg-accent rounded-lg py-3.5 items-center"
                activeOpacity={0.8}
            >
                <Text className="font-heading text-contrast text-base">Send Message</Text>
            </TouchableOpacity>
        </View>
    );
}