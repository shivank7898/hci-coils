import { PageHero } from '@/components';
import React from 'react';
import { ScrollView, View } from 'react-native';
import ContactForm from './ContactForm';
import ContactInfo from './ContactInfo';

export default function ContactScreen() {
    return (
        <ScrollView
            className="flex-1 bg-background"
            contentContainerClassName="pb-8"
            showsVerticalScrollIndicator={false}
        >
            {/* Hero Section */}
            <PageHero
                icon="mail"
                title="Contact Us"
                subtitle="Get in touch with us for any inquiries about our products or services. We're here to help!"
            />

            {/* Contact Info Cards */}
            <View className="px-4 mb-6">
                <ContactInfo />
            </View>

            {/* Contact Form */}
            <View className="px-4">
                <ContactForm />
            </View>
        </ScrollView>
    );
}
