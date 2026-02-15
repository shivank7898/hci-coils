import { CertificateCategory, buildCertUrl } from '@/constants/certificate';
import { useResponsiveGrid } from '@/hooks';
import React from 'react';
import { FlatList, Image, Text, View } from 'react-native';

const CERT_GAP = 12;

type Props = { category: CertificateCategory };

export default function CertCategory({ category }: Props) {
    const { numColumns, itemWidth } = useResponsiveGrid(32);

    return (
        <View className="mt-6 px-4">
            <Text className="font-heading text-default text-base mb-3">{category.name}</Text>
            <FlatList
                data={category.items}
                keyExtractor={(item) => item.title}
                numColumns={numColumns}
                scrollEnabled={false}
                columnWrapperStyle={numColumns > 1 ? { gap: CERT_GAP, marginBottom: CERT_GAP } : undefined}
                contentContainerStyle={{ gap: CERT_GAP }}
                renderItem={({ item }) => (
                    <View style={numColumns > 1 ? { width: itemWidth } : undefined} className={numColumns === 1 ? 'flex-1' : ''}>
                        <View className="rounded-lg overflow-hidden border border-default/10 bg-white shadow-sm">
                            <Image
                                source={{ uri: buildCertUrl(item.endpoint) }}
                                style={{ width: '100%', aspectRatio: 1 }}
                                resizeMode="contain"
                                accessible
                                accessibilityLabel={item.title}
                            />
                        </View>
                        <Text className="font-heading text-default text-xs mt-2" numberOfLines={2}>
                            {item.title}
                        </Text>
                        <Text className="font-body text-muted text-xs mt-0.5" numberOfLines={1}>
                            {item.description}
                        </Text>
                    </View>
                )}
            />
        </View>
    );
}