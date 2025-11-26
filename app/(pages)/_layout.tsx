import { AppHeader, Breadcrumb } from '@/components/shared';
import { Stack } from 'expo-router';
import { Image } from 'react-native';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';

export default function PagesLayout() {
    const insets = useSafeAreaInsets();

    return (
        <SafeAreaView edges={['top']} style={{ flex: 1, backgroundColor: '#f5f5f5', paddingBottom: insets.bottom }}>
            <Image
                source={require('@/assets/images/croppedLogo.png')}
                resizeMode="contain"
                className="object-cover max-w-24 max-h-10 mx-auto"
            />
            <AppHeader onSearch={() => { }} />
            <Breadcrumb />
            <Stack
                screenOptions={{
                    headerShown: false,
                    contentStyle: { backgroundColor: 'transparent' },
                }}
            />
        </SafeAreaView>
    );
}