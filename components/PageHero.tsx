import { Ionicons } from '@expo/vector-icons';
import React from 'react';
import { Text, View } from 'react-native';

type PageHeroProps = {
    icon: keyof typeof Ionicons.glyphMap;
    title: string;
    subtitle: string;
    gradientFrom?: string;
    gradientTo?: string;
};

export default function PageHero({
    icon,
    title,
    subtitle,
}: PageHeroProps) {
    return (
        <View className="px-4 pt-4 pb-6">
            <View className="bg-gradient-to-br from-accent/5 to-accent/10 rounded-2xl p-6 border border-accent/20">
                <View className="items-center">
                    <View className="w-14 h-14 rounded-2xl bg-accent items-center justify-center mb-4 shadow-lg">
                        <Ionicons name={icon} size={28} color="#ffffff" />
                    </View>
                    <Text className="font-heading text-heading text-2xl text-center mb-2">
                        {title}
                    </Text>
                    <Text className="font-body text-muted text-center text-sm leading-5 max-w-xs">
                        {subtitle}
                    </Text>
                </View>
            </View>
        </View>
    );
}