import { ReactNode } from 'react';
import { QueryProvider } from './QueryProvider';
// import Toast from 'react-native-toast-message';

interface MainProviderProps {
    children: ReactNode;
}

export function MainProvider({ children }: MainProviderProps) {
    return (
        <QueryProvider>
            {children}
            {/* <Toast /> */}
        </QueryProvider>
    );
}