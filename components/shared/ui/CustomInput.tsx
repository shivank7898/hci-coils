import { Ionicons } from '@expo/vector-icons';
import React, { useState } from 'react';
import { Control, Controller, FieldValues, Path } from 'react-hook-form';
import { Text, TextInput, TextInputProps, TouchableOpacity, View } from 'react-native';

type CustomInputProps<T extends FieldValues> = {
    control: Control<T>;
    name: Path<T>;
    label: string;
    placeholder?: string;
    rules?: object;
    multiline?: boolean;
    numberOfLines?: number;
    keyboardType?: TextInputProps['keyboardType'];
    autoCapitalize?: TextInputProps['autoCapitalize'];
    secureTextEntry?: boolean;
};

export default function CustomInput<T extends FieldValues>({
    control,
    name,
    label,
    placeholder,
    rules,
    multiline = false,
    numberOfLines = 1,
    keyboardType = 'default',
    autoCapitalize = 'sentences',
    secureTextEntry = false,
}: CustomInputProps<T>) {
    const [isPasswordVisible, setIsPasswordVisible] = useState(false);
    const isPasswordField = secureTextEntry;

    return (
        <Controller
            control={control}
            name={name}
            rules={rules}
            render={({ field: { onChange, onBlur, value }, fieldState: { error } }) => (
                <View className="mb-4">
                    <Text className="font-subheading text-default text-sm mb-2">{label}</Text>
                    <View className="relative">
                        <TextInput
                            value={value}
                            onChangeText={onChange}
                            onBlur={onBlur}
                            placeholder={placeholder}
                            placeholderTextColor="#999999"
                            multiline={multiline}
                            numberOfLines={multiline ? numberOfLines : 1}
                            keyboardType={keyboardType}
                            autoCapitalize={autoCapitalize}
                            secureTextEntry={isPasswordField && !isPasswordVisible}
                            className={`bg-surface border ${error ? 'border-red-500' : 'border-default/20'
                                } rounded-lg px-4 ${isPasswordField ? 'pr-12' : ''} ${multiline ? 'py-3 min-h-[100px]' : 'py-3'
                                } font-body text-default text-sm`}
                            style={{ textAlignVertical: multiline ? 'top' : 'center' }}
                        />
                        {isPasswordField && (
                            <TouchableOpacity
                                onPress={() => setIsPasswordVisible(!isPasswordVisible)}
                                className="absolute right-3 top-3"
                            >
                                <Ionicons
                                    name={isPasswordVisible ? 'eye-off-outline' : 'eye-outline'}
                                    size={20}
                                    color="#999999"
                                />
                            </TouchableOpacity>
                        )}
                    </View>
                    {error && (
                        <Text className="font-body text-red-500 text-xs mt-1">
                            {error.message}
                        </Text>
                    )}
                </View>
            )}
        />
    );
}