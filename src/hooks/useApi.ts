// src/hooks/useApi.ts
import {
  useQuery,
  keepPreviousData,
  type UseQueryOptions,
  type QueryKey,
} from '@tanstack/react-query'
import { fetchJSON } from '../lib/api'

export function useApi<TQueryFnData, TData = TQueryFnData>(
  queryKey: QueryKey,
  path: string,
  options?: Omit<
    UseQueryOptions<TQueryFnData, Error, TData, QueryKey>,
    'queryKey' | 'queryFn' | 'placeholderData'
  >
) {
  return useQuery<TQueryFnData, Error, TData, QueryKey>({
    queryKey,
    queryFn: () => fetchJSON<TQueryFnData>(path),
    // keeps old data on screen during refetch (properly typed)
    placeholderData: keepPreviousData,
    // sensible defaults; override per-call in options if needed
    staleTime: 5 * 60 * 1000,
    refetchOnMount: 'always',
    refetchOnWindowFocus: true,
    ...options,
  })
}
