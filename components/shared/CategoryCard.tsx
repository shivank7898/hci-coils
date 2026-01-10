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
    
    // Use fixedHeight if provided, otherwise default to 144px (h-36 equivalent)
    const cardHeight = fixedHeight ?? 120;

    return (
        <TouchableOpacity
            onPress={onPress}
            className="w-full"
            activeOpacity={0.7}>
            <LinearGradient
                colors={colors}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 1 }}
                style={{
                    borderRadius: 16,
                    overflow: 'hidden',
                    borderWidth: 1,
                    borderColor: 'rgba(68, 68, 68, 0.1)',
                    height: cardHeight,
                    padding: 20,
                }}>
                <View style={{ flex: 1, justifyContent: 'space-between' }}>
                    {/* Title - starts from top with flex-1, allows wrapping */}
                    <View style={{ flex: 1 }}>
                        <Text
                            className="font-subheading text-default text-sm leading-tight"
                            style={{ flexWrap: 'wrap' }}>
                            {title}
                        </Text>
                    </View>

                    {/* Arrow indicator - just required height at bottom */}
                    <View className="flex-row items-center justify-end mt-2">
                        <View 
                            className="w-7 h-7 rounded-full items-center justify-center"
                            style={{ backgroundColor: 'rgba(63, 187, 192, 0.1)' }}>
                            <Ionicons name="chevron-forward" size={16} color="#3fbbc0" />
                        </View>
                    </View>
                </View>
            </LinearGradient>
        </TouchableOpacity>
    );
}