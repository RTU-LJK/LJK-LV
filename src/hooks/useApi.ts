// src/hooks/useApi.ts
import { useQuery, keepPreviousData, type UseQueryOptions, type QueryKey } from '@tanstack/react-query';
import { fetchJSON } from '../lib/api';

export function useApi<TQueryFnData, TData = TQueryFnData>(
  queryKey: QueryKey,
  path: string,
  options?: Omit<UseQueryOptions<TQueryFnData, Error, TData, QueryKey>, 'queryKey'|'queryFn'|'placeholderData'>
) {
  return useQuery({
    queryKey,
    queryFn: () => fetchJSON<TQueryFnData>(path),
    placeholderData: keepPreviousData,
    staleTime: 5 * 60_000,
    refetchOnMount: 'always',
    refetchOnWindowFocus: true,
    ...options,
  });
}
