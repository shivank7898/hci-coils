import { View, Text } from 'react-native';

export default function CategoriesScreen() {
    return (
        <View className="flex-1 items-center justify-center bg-background">
            <Text className="font-heading text-heading text-heading">
                Categories
            </Text>
            <Text className="font-body text-default text-body mt-2">
                Product categories will appear here
            </Text>
        </View>
    );
}