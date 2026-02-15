import { Ionicons } from '@expo/vector-icons';
import { useState } from 'react';
import { TextInput, TouchableOpacity, View } from 'react-native';

interface SearchBarProps {
    placeholder?: string;
    onSearch?: (text: string) => void;
    rightComponent?: React.ReactNode;
}

export default function SearchBar({
    placeholder = 'Search...',
    onSearch,
    rightComponent,
}: SearchBarProps) {
    const [searchText, setSearchText] = useState('');

    const handleSearch = (text: string) => {
        setSearchText(text);
        if (onSearch) {
            onSearch(text);
        }
    };

    const handleClear = () => {
        setSearchText('');
        if (onSearch) {
            onSearch('');
        }
    };

    return (
        <View className="px-4 py-2 bg-background border-b border-default/10">
            <View className="flex-row items-center gap-2">
                {/* Search Input */}
                <View className="flex-1 flex-row items-center bg-surface border border-default/20 rounded-lg px-3 py-2">
                    <Ionicons name="search-outline" size={20} color="#444444" />
                    <TextInput
                        className="flex-1 ml-2 font-body text-default text-base"
                        placeholder={placeholder}
                        placeholderTextColor="#444444"
                        value={searchText}
                        onChangeText={handleSearch}
                        returnKeyType="search"
                    />
                    {searchText.length > 0 && (
                        <TouchableOpacity onPress={handleClear} className="ml-2">
                            <Ionicons name="close-circle" size={20} color="#444444" />
                        </TouchableOpacity>
                    )}
                </View>
                {rightComponent}
            </View>
        </View>
    );
}