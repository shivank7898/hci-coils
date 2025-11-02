import { ReactNode } from 'react';
import { QueryProvider } from './QueryProvider';
import { SafeAreaProvider } from 'react-native-safe-area-context';

interface MainProviderProps {
    children: ReactNode;
}

export function MainProvider({ children }: MainProviderProps) {
    return (
        <SafeAreaProvider>
            <QueryProvider>
                {children}
            </QueryProvider>
        </SafeAreaProvider>
    );
}