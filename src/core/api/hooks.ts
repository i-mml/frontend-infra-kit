"use client";

import {
  useMutation,
  useQuery,
  type UseMutationOptions,
  type UseQueryOptions,
} from "@tanstack/react-query";
import { toast } from "sonner";
import { normalizeError } from "@/core/errors/normalize-error";

export function useApiQuery<TData, TError = unknown>(
  options: UseQueryOptions<TData, TError>
) {
  return useQuery(options);
}

export function useApiMutation<TData, TVariables, TError = unknown>(
  options: UseMutationOptions<TData, TError, TVariables>
) {
  return useMutation({
    ...options,
    onError: (error, variables, context, mutation) => {
      const normalized = normalizeError(error);
      toast.error(normalized.message);
      options.onError?.(error, variables, context, mutation);
    },
  });
}
