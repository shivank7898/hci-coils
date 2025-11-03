import React from 'react';
import { ScrollView, Text, View } from 'react-native';

export default function GalleryScreen() {
    return (
        <ScrollView
            className="flex-1 bg-background"
            contentContainerClassName="pb-8"
            showsVerticalScrollIndicator={false}
        >
            <View className="px-4 mb-6">
                <Text className="font-heading text-heading text-xl">Gallery will be here</Text>
            </View>
        </ScrollView>
    );
}