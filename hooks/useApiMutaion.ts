import { useMutation, UseMutationOptions } from '@tanstack/react-query';
import Toast from 'react-native-toast-message';

interface MutationOptions {
    showSuccessToast?: boolean;
    successMessage?: string;
    onSuccess?: (data: unknown) => void;
    onError?: (error: Error) => void;
}

export function useApiMutation<TData = unknown, TVariables = unknown>(
    mutationFn: (variables: TVariables) => Promise<TData>,
    options?: MutationOptions
) {
    const {
        showSuccessToast = true,
        successMessage = 'Operation successful',
        onSuccess,
        onError,
    } = options || {};

    return useMutation({
        mutationFn,
        onSuccess: (data) => {
            if (showSuccessToast) {
                Toast.show({
                    type: 'success',
                    text1: 'Success',
                    text2: successMessage,
                    visibilityTime: 3000,
                });
            }
            if (onSuccess) onSuccess(data);
        },
        onError: (error: Error) => {
            console.error('Mutation error:', error);
            if (onError) onError(error);
        },
    });
}