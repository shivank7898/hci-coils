import { CertCategory } from '@/components';
import { EU_CERTS, GOVT_CERTS, ISO_CERTS } from '@/constants';
import { Ionicons } from '@expo/vector-icons';
import React from 'react';
import { ScrollView, Text, View } from 'react-native';

export default function AboutScreen() {
    return (
        <ScrollView
            className="flex-1 bg-background"
            contentContainerClassName="pb-8"
            showsVerticalScrollIndicator={false}
        >
            {/* Hero Section */}
            {/* <View className="px-4 pt-6 pb-4">
                <View className="items-center mb-6">
                    <View className="w-16 h-16 rounded-full bg-accent/10 items-center justify-center mb-4">
                        <Ionicons name="business" size={32} color="#3fbbc0" />
                    </View>
                    <Text className="font-heading text-heading text-2xl text-center mb-2">
                        About HCI COILS
                    </Text>
                    <Text className="font-body text-muted text-center text-sm max-w-xs">
                        Leading the industry in innovative cooling solutions
                    </Text>
                </View>
            </View> */}

            {/* Our Story Section */}
            <View className="px-4 mb-6 mt-6">
                <View className="bg-surface rounded-xl p-5 border border-default/10">
                    <View className="flex-row items-center gap-2 mb-4">
                        <View className="w-8 h-8 rounded-lg bg-accent/10 items-center justify-center">
                            <Ionicons name="book-outline" size={18} color="#3fbbc0" />
                        </View>
                        <Text className="font-heading text-heading text-lg">Our Story</Text>
                    </View>

                    <Text className="font-body text-default text-sm leading-6 mb-3">
                        HCI COILS is a premier manufacturer of industrial cooling solutions, specializing in custom-designed
                        evaporator coils, condenser coils, and heat exchangers.
                    </Text>
                    <Text className="font-body text-default text-sm leading-6 mb-3">
                        Our state-of-the-art manufacturing facility is equipped with advanced technology and staffed by skilled
                        professionals committed to delivering excellence in every product.
                    </Text>
                    <Text className="font-body text-default text-sm leading-6">
                        We believe in continuous innovation and improvement, developing solutions that meet evolving industry
                        needs while maintaining energy efficiency and environmental sustainability.
                    </Text>
                </View>
            </View>

            {/* Key Values */}
            <View className="px-4 mb-8">
                <View className="flex-row gap-3">
                    <View className="flex-1 bg-surface rounded-xl p-4 border border-default/10">
                        <Ionicons name="ribbon-outline" size={24} color="#3fbbc0" className="mb-2" />
                        <Text className="font-heading text-heading text-sm mt-2">Excellence</Text>
                        <Text className="font-body text-muted text-xs mt-1">Quality products</Text>
                    </View>
                    <View className="flex-1 bg-surface rounded-xl p-4 border border-default/10">
                        <Ionicons name="leaf-outline" size={24} color="#3fbbc0" className="mb-2" />
                        <Text className="font-heading text-heading text-sm mt-2">Sustainable</Text>
                        <Text className="font-body text-muted text-xs mt-1">Eco-friendly</Text>
                    </View>
                    <View className="flex-1 bg-surface rounded-xl p-4 border border-default/10">
                        <Ionicons name="people-outline" size={24} color="#3fbbc0" className="mb-2" />
                        <Text className="font-heading text-heading text-sm mt-2">Customer First</Text>
                        <Text className="font-body text-muted text-xs mt-1">Your satisfaction</Text>
                    </View>
                </View>
            </View>

            {/* Certifications Header */}
            <View className="px-4 mb-2">
                <View className="flex-row items-center gap-2 mb-3">
                    <View className="w-8 h-8 rounded-lg bg-accent/10 items-center justify-center">
                        <Ionicons name="shield-checkmark-outline" size={18} color="#3fbbc0" />
                    </View>
                    <Text className="font-heading text-heading text-xl">Our Certifications</Text>
                </View>
                <Text className="font-body text-muted text-xs">
                    Certified to meet global quality and safety standards
                </Text>
            </View>

            {/* Certificate Categories */}
            <CertCategory category={ISO_CERTS} />
            <CertCategory category={GOVT_CERTS} />
            <CertCategory category={EU_CERTS} />
        </ScrollView>
    );
}