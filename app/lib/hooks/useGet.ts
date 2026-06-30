"use client";

import useSWR, { type SWRConfiguration } from "swr";
import { BASE_URL } from "../constants";

const fetcher = async (url: string) => {
  const res = await fetch(url);
  if (!res.ok) throw new Error(`Request failed with status ${res.status}`);
  return res.json();
};

export function useGet<T = unknown>(
  url: string | null,
  options?: SWRConfiguration<T>
) {
  const { data, error, isLoading, mutate } = useSWR<T>(
    url ? BASE_URL + url : null,
    fetcher,
    options
  );

  return {
    data: data ?? null,
    isLoading,
    isError: error ?? null,
    mutate,
  };
}
