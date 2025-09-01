// src/queries/frontendArticles.ts
import { useQuery, keepPreviousData, type UseQueryOptions } from "@tanstack/react-query";
import { listFrontendArticles } from "../api/frontendArticles";

export const faKeys = {
  list: (p: Record<string, unknown>) => ["frontend-articles", "list", p] as const,
};

type QueryData = Awaited<ReturnType<typeof listFrontendArticles>>;

export function useFrontendArticles(
  params: Parameters<typeof listFrontendArticles>[0] = {},
  options?: Omit<
    UseQueryOptions<QueryData, Error, QueryData, ReturnType<typeof faKeys.list>>,
    "queryKey" | "queryFn" | "placeholderData"
  >
) {
  return useQuery({
    queryKey: faKeys.list(params),
    queryFn: () => listFrontendArticles(params),
    placeholderData: keepPreviousData,
    ...options,
  });
}
