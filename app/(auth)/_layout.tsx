import { Ionicons } from "@expo/vector-icons";
import { router, Stack } from "expo-router";
import { Text, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from 'react-native-safe-area-context';

export default function AuthLayout() {
    return (
       <SafeAreaView edges={['top']} style={{ flex: 1, backgroundColor: '#ffffff' }}>
            {/* Simple Back Button */}
            <View className="px-4 py-6">
                <TouchableOpacity
                    onPress={() => router.canGoBack() ? router.back() : router.replace('/(tabs)')}
                    className="flex-row items-center"
                    activeOpacity={0.7}
                >
                    <Ionicons name="chevron-back" size={22} color="#666666" />
                    <Text className="font-body text-default text-base ml-1">
                        Back
                    </Text>
                </TouchableOpacity>
            </View>

            <Stack
                screenOptions={{
                    headerShown: false,
                    contentStyle: { backgroundColor: '#ffffff' },
                }}
            />
        </SafeAreaView>
    );
}