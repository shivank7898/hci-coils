import { CATEGORY_GRADIENTS } from '@/constants';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { Text, TouchableOpacity, View } from 'react-native';

interface CategoryCardProps {
    title: string;
    icon?: string;
    onPress?: () => void;
    categoryId?: string;
    fixedHeight?: number; // Optional fixed height for uniform cards (used in categories page)
}

export default function CategoryCard({ 
    title, 
    onPress, 
    categoryId,
    fixedHeight
}: CategoryCardProps) {
    const colors =  (categoryId && CATEGORY_GRADIENTS[categoryId as keyof typeof CATEGORY_GRADIENTS]) || 
                   ['#F0F8FF', '#E6F3FF'];

    return (
        <TouchableOpacity
            onPress={onPress}
            className="w-full"
            activeOpacity={0.7}
            style={fixedHeight ? { height: fixedHeight } : undefined}>
            <LinearGradient
                colors={colors}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 1 }}
                className={`p-5 border border-default/10 ${fixedHeight ? 'h-full' : 'h-36'}`}
                style={{
                    borderRadius: 16,
                    overflow: 'hidden',
                }}>
                <View className="flex-1 justify-between">
                    {/* Title - starts from top with flex-1, allows wrapping */}
                    <View className="flex-1">
                        <Text
                            className="font-subheading text-default text-sm leading-tight"
                            style={{ flexWrap: 'wrap' }}>
                            {title}
                        </Text>
                    </View>

                    {/* Arrow indicator - just required height at bottom */}
                    <View className="flex-row items-center justify-end mt-2">
                        <View className="w-7 h-7 rounded-full bg-accent/10 items-center justify-center">
                            <Ionicons name="chevron-forward" size={16} color="#3fbbc0" />
                        </View>
                    </View>
                </View>
            </LinearGradient>
        </TouchableOpacity>
    );
}