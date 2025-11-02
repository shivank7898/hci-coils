import { View, Text } from 'react-native';
import { SearchBar } from './SearchBar';

interface AppHeaderProps {
    onSearch: (text: string) => void;
}

export function AppHeader({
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