import { SearchBar } from '@/components/shared';
import { clearAuthData } from '@/helper/authHelper';
import { useCartStore } from '@/store';
import { useUserStore } from '@/store/userStore';
import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { Alert, TouchableOpacity, View } from 'react-native';

interface AppHeaderProps {
    onSearch: (text: string) => void;
}

export default function AppHeader({
    onSearch,
}: AppHeaderProps) {
    const userData = useUserStore((s) => s.userData);
    const clearCart = useCartStore((s) => s.clearCart);

    const handleLogout = () => {
        Alert.alert(
            'Logout',
            'Are you sure you want to logout?',
            [
                { text: 'Cancel', style: 'cancel' },
                {
                    text: 'Logout',
                    style: 'destructive',
                    onPress: async () => {
                        await clearAuthData();
                        await clearCart();
                        router.replace('/(auth)/sign-in');
                    },
                },
            ]
        );
    };

    const rightComponent = userData ? (
        <TouchableOpacity
            onPress={handleLogout}
            className="h-9 w-9 items-center justify-center"
            activeOpacity={0.7}
        >
            <Ionicons name="log-out-outline" size={22} color="#444444" />
        </TouchableOpacity>
    ) : null;

    return (
        <View className="bg-background">
            <SearchBar onSearch={onSearch} rightComponent={rightComponent} />
        </View>
    );
}