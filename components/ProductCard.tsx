import { Ionicons } from '@expo/vector-icons';
import { Image, Text, TouchableOpacity, View } from 'react-native';

interface ProductCardProps {
    id: string;
    name: string;
    model: string;
    specs: string[];
    description: string;
    image?: string;
    onView: () => void;
    onAddToCart: () => void;
}

export function ProductCard({
    name,
    model,
    specs,
    description,
    image,
    onView,
    onAddToCart,
}: ProductCardProps) {
    return (
        <View className="flex-1 bg-surface border border-default/10 rounded-2xl overflow-hidden mx-2 mb-4">
            {/* Product Image with Floating Action Buttons */}
            <View className="bg-default/5 h-40 items-center justify-center relative">
                {image ? (
                    <Image
                        source={{ uri: image }}
                        className="w-full h-full"
                        resizeMode="cover"
                    />
                ) : (
                    <Ionicons name="cube-outline" size={48} color="#CCCCCC" />
                )}

                {/* Floating Action Buttons - Right Side */}
                <View className="absolute top-2 right-2 gap-2">
                    {/* View Button */}
                    <TouchableOpacity
                        onPress={onView}
                        className="bg-surface/95 w-9 h-9 rounded-full items-center justify-center shadow-sm border border-default/10"
                        activeOpacity={0.7}>
                        <Ionicons name="eye-outline" size={18} color="#3fbbc0" />
                    </TouchableOpacity>
                </View>
            </View>

            {/* Product Info */}
            <View className="p-3">
                {/* Model Number */}
                <Text className="font-heading text-heading text-xl mb-1" numberOfLines={1}>
                    {model}
                </Text>

                {/* Name */}
                <Text className="font-body text-default text-xs mb-2" numberOfLines={1}>
                    {name}
                </Text>

                {/* Specs */}
                {specs.slice(0, 2).map((spec, index) => (
                    <Text key={index} className="font-body text-default text-xs mb-1" numberOfLines={1}>
                        {spec}
                    </Text>
                ))}

                {/* Description */}
                <Text className="font-body text-default text-xs mt-2 mb-3" numberOfLines={2}>
                    {description}
                </Text>

                {/* Add to Cart Button */}
                <TouchableOpacity
                    onPress={onAddToCart}
                    className="bg-accent rounded-lg py-2.5 items-center flex-row justify-center gap-1"
                    activeOpacity={0.7}>
                    <Ionicons name="cart-outline" size={16} color="#ffffff" />
                    <Text className="font-subheading text-contrast text-sm">
                        Add to Cart
                    </Text>
                </TouchableOpacity>
            </View>
        </View>
    );
}