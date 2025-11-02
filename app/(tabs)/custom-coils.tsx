import { View, Text } from 'react-native';

export default function CustomCoilsScreen() {
    return (
        <View className="flex-1 items-center justify-center bg-background">
            <Text className="font-heading text-heading text-heading">
                Custom Coils
            </Text>
            <Text className="font-body text-default text-body mt-2">
                Multi-step form for custom coil requirements
            </Text>
        </View>
    );
}