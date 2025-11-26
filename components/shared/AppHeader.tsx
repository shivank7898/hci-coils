import { SearchBar } from '@/components/shared';
import { View } from 'react-native';

interface AppHeaderProps {
    onSearch: (text: string) => void;
}

export default function AppHeader({
    onSearch,
}: AppHeaderProps) {
    return (
        <View className="bg-background">
            <SearchBar
                onSearch={onSearch}
            />
        </View>
    );
}