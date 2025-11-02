import { View, Text } from 'react-native';

export default function HomeScreen() {
  return (
    <View className="flex-1 items-center justify-center bg-background">
      <Text className="font-heading text-heading text-heading">
        HCI Coils
      </Text>
      <Text className="font-body text-default text-body mt-4">
        Start building your UI here
      </Text>
    </View>
  );
}