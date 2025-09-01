// src/api/frontendBanners.ts
import { useQuery } from "@tanstack/react-query";
import { fetchJSON } from "../lib/api"; // ✅ use your existing fetch helper

export interface ApiBanner {
  id: number;
  name: string;   // e.g. "Capture_Logo_sam"
  image: string;  // e.g. "z0k3rDicp3HXgKlPbzB9HrCWuaPOcWzVQEEFq9n7.jpg"
}

export type BannerMap = Record<number, ApiBanner>;

async function fetchFrontendBanners(): Promise<BannerMap> {
  // Your endpoint can return a single object or an array — normalize to array
  const data = await fetchJSON<ApiBanner[] | ApiBanner>("/frontend-banners");
  const list = Array.isArray(data) ? data : [data];
  const map: BannerMap = {};
  for (const b of list) map[b.id] = b;
  return map;
}

export function useFrontendBanners() {
  return useQuery({
    queryKey: ["frontend-banners"],
    queryFn: fetchFrontendBanners,
    staleTime: 5 * 60 * 1000,
  });
}
