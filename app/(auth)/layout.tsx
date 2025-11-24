// app/(auth)/layout.tsx
import { Stack } from "expo-router";
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';

export default function AuthLayout() {
    const insets = useSafeAreaInsets();
    return (
       <SafeAreaView edges={['top']} style={{ flex: 1, backgroundColor: '#ffffff', paddingBottom: insets.bottom }}>
            <Stack
                screenOptions={{
                    headerShown: false,
                    contentStyle: { backgroundColor: '#ffffff' },
                }}
            />
        </SafeAreaView>
    );
}