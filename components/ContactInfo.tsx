import { CONTACT_INFO } from '@/constants';
import { Ionicons } from '@expo/vector-icons';
import React from 'react';
import { Linking, Text, TouchableOpacity, View } from 'react-native';

export default function ContactInfo() {
    const handleCall = () => {
        Linking.openURL(`tel:${CONTACT_INFO.phone}`);
    };

    const handleEmail = () => {
        Linking.openURL(`mailto:${CONTACT_INFO.email}`);
    };

    return (
        <View>
            {/* Location */}
            <View className="bg-surface rounded-xl p-4 mb-3 border border-default/10">
                <View className="flex-row items-start gap-3">
                    <View className="w-10 h-10 rounded-lg bg-accent/10 items-center justify-center">
                        <Ionicons name="location" size={20} color="#3fbbc0" />
                    </View>
                    <View className="flex-1">
                        <Text className="font-heading text-heading text-sm mb-2">Our Location</Text>
                        <Text className="font-body text-default text-xs leading-5">
                            {CONTACT_INFO.address.line1}
                        </Text>
                        <Text className="font-body text-default text-xs leading-5">
                            {CONTACT_INFO.address.line2}
                        </Text>
                        <Text className="font-body text-default text-xs leading-5">
                            {CONTACT_INFO.address.line3}
                        </Text>
                        <Text className="font-body text-default text-xs leading-5">
                            {CONTACT_INFO.address.line4}
                        </Text>
                    </View>
                </View>
            </View>

            {/* Contact Methods */}
            <View className="flex-row gap-3 mb-3">
                <TouchableOpacity
                    onPress={handleEmail}
                    className="flex-1 bg-surface rounded-xl p-4 border border-default/10"
                    activeOpacity={0.7}
                >
                    <View className="items-center">
                        <View className="w-10 h-10 rounded-lg bg-accent/10 items-center justify-center mb-2">
                            <Ionicons name="mail-outline" size={20} color="#3fbbc0" />
                        </View>
                        <Text className="font-heading text-heading text-xs mb-1">Email Us</Text>
                        <Text className="font-body text-muted text-xs text-center" numberOfLines={1}>
                            {CONTACT_INFO.email}
                        </Text>
                    </View>
                </TouchableOpacity>

                <TouchableOpacity
                    onPress={handleCall}
                    className="flex-1 bg-surface rounded-xl p-4 border border-default/10"
                    activeOpacity={0.7}
                >
                    <View className="items-center">
                        <View className="w-10 h-10 rounded-lg bg-accent/10 items-center justify-center mb-2">
                            <Ionicons name="call-outline" size={20} color="#3fbbc0" />
                        </View>
                        <Text className="font-heading text-heading text-xs mb-1">Call Us</Text>
                        <Text className="font-body text-muted text-xs text-center">
                            {CONTACT_INFO.phone}
                        </Text>
                    </View>
                </TouchableOpacity>
            </View>

            {/* Working Hours */}
            <View className="bg-surface rounded-xl p-4 border border-default/10">
                <View className="flex-row items-start gap-3">
                    <View className="w-10 h-10 rounded-lg bg-accent/10 items-center justify-center">
                        <Ionicons name="time-outline" size={20} color="#3fbbc0" />
                    </View>
                    <View className="flex-1">
                        <Text className="font-heading text-heading text-sm mb-2">Working Hours</Text>
                        <Text className="font-body text-default text-xs leading-5">
                            {CONTACT_INFO.workingHours.weekdays}
                        </Text>
                        <Text className="font-body text-default text-xs leading-5">
                            {CONTACT_INFO.workingHours.weekend}
                        </Text>
                    </View>
                </View>
            </View>
        </View>
    );
}