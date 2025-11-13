import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { ScrollView, Text, TouchableOpacity, View } from 'react-native';

export default function MoreScreen() {
    const menuItems = [
        {
            id: 'profile',
            title: 'Profile',
            icon: 'person-outline',
            route: '/(pages)/profile',
        },
        {
            id: 'about',
            title: 'About Us',
            icon: 'information-circle-outline',
            route: '/(pages)/about',
        },
        {
            id: 'contact',
            title: 'Contact Us',
            icon: 'mail-outline',
            route: '/(pages)/contact',
        },
        {
            id: 'gallery',
            title: 'Gallery',
            icon: 'images-outline',
            route: '/(pages)/gallery',
        },
    ];

    return (
        <ScrollView className="flex-1 bg-background" contentContainerClassName="pb-32">
            <View className="p-4">
                {/* <Text className="font-heading text-heading text-2xl mb-6">
                    More Options
                </Text> */}

                {menuItems.map((item) => (
                    <TouchableOpacity
                        key={item.id}
                        className="flex-row items-center justify-between bg-surface border border-default/10 rounded-lg p-4 mb-3"
                        onPress={() => router.push(item.route as never)}>
                        <View className="flex-row items-center gap-3">
                            <View className="w-10 h-10 bg-accent/10 rounded-lg items-center justify-center">
                                <Ionicons name={item.icon as never} size={22} color="#3fbbc0" />
                            </View>
                            <Text className="font-subheading text-default text-base">
                                {item.title}
                            </Text>
                        </View>
                        <Ionicons name="chevron-forward" size={20} color="#999999" />
                    </TouchableOpacity>
                ))}
            </View>
        </ScrollView>
    );
}
