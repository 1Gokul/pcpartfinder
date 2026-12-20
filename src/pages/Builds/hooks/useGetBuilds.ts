import { useQuery } from "@tanstack/react-query";
import { doFetch } from "../../../utils/doFetch";
import type { BuildListResponse } from "../types/build";

/** Fetches a page of published builds */
export const useGetBuilds = (page: number) =>
  useQuery({
    queryKey: ["builds", page],
    queryFn: ({ signal }) => doFetch<BuildListResponse>("/build", { page }, { signal }),
    staleTime: 0,
  });
