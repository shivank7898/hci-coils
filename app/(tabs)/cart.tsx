import { View, Text } from 'react-native';

export default function CartScreen() {
    return (
        <View className="flex-1 items-center justify-center bg-background">
            <Text className="font-heading text-heading text-heading">
                Cart
            </Text>
            <Text className="font-body text-default text-body mt-2">
                Your selected products will appear here
            </Text>
        </View>
    );
}