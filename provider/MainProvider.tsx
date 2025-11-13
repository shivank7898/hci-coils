import { ReactNode } from 'react';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import Toast from 'react-native-toast-message';
import { QueryProvider } from './QueryProvider';

interface MainProviderProps {
    children: ReactNode;
}

export function MainProvider({ children }: MainProviderProps) {
    return (
        <SafeAreaProvider>
            <QueryProvider>
                {children}
                <Toast 
                    position="top"
                    topOffset={50}
                />
            </QueryProvider>
        </SafeAreaProvider>
    );
}