import { useQuery } from '@tanstack/react-query';

export function useApiQuery<TData = unknown>(
    queryKey: readonly unknown[],
    queryFn: () => Promise<TData>,
    options?: {
        enabled?: boolean;
        staleTime?: number;
        refetchOnMount?: boolean;
    }
) {
    return useQuery({
        queryKey,
        queryFn,
        retry: 2,
        staleTime: 5 * 60 * 1000,
        ...options,
    });
}