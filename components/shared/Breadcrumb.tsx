import { Ionicons } from '@expo/vector-icons';
import { router, usePathname } from 'expo-router';
import React from 'react';
import { Text, TouchableOpacity, View } from 'react-native';

interface BreadcrumbProps {
  pageName?: string;
}

export default function Breadcrumb({ pageName }: BreadcrumbProps) {
    const pathname = usePathname();

    // Extract page name from pathname if not provided
    const getPageName = () => {
        if (pageName) return pageName;
        
        const parts = pathname.split('/').filter(Boolean);
        const lastPart = parts[parts.length - 1];

        // Capitalize and format
        return lastPart
            .split('-')
            .map(word => word.charAt(0).toUpperCase() + word.slice(1))
            .join(' ');
    };

    const handleBack = () => {
        // For products page, always go back to categories
        if (pathname.includes('/products')) {
            // Use back if possible, otherwise navigate to categories
            if (router.canGoBack()) {
                router.back();
            } else {
                router.replace('/(tabs)/categories');
            }
        } else if (router.canGoBack()) {
            router.back();
        } else {
            router.push('/(tabs)/more');
        }
    };

    return (
        <View className="px-4 py-3 border-b border-default/10 bg-[#f5f5f5]">
            <TouchableOpacity
                onPress={handleBack}
                className="flex-row items-center gap-2"
                activeOpacity={0.7}
            >
                <Ionicons name="chevron-back" size={20} color="#3fbbc0" />
                <Text className="font-body text-accent text-sm">Back</Text>
                <Text className="font-body text-muted text-sm">• {getPageName()}</Text>
            </TouchableOpacity>
        </View>
    );
}