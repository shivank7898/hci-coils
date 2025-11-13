import { Ionicons } from '@expo/vector-icons';
import { Text, TouchableOpacity, View } from 'react-native';

interface CategoryCardProps {
    title: string;
    icon?: string;
    onPress?: () => void;
}

export default function CategoryCard({ title, icon = 'grid-outline', onPress }: CategoryCardProps) {
    return (
        <TouchableOpacity
            onPress={onPress}
            className="mr-4 w-40"
            activeOpacity={0.7}>
            <View className="bg-surface border border-default/10 rounded-2xl p-4 shadow-sm">
                <View className="w-14 h-14 bg-accent/10 rounded-xl items-center justify-center mb-3">
                    <Ionicons name={icon as never} size={28} color="#3fbbc0" />
                </View>
                <Text
                    className="font-subheading text-default text-sm leading-tight"
                    numberOfLines={1}
                    ellipsizeMode="tail">
                    {title}
                </Text>
            </View>
        </TouchableOpacity>
    );
}