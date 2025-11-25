"use client";

import axios, { AxiosError } from "axios";
import {
  QueryCache,
  QueryClient,
  QueryClientProvider,
} from "@tanstack/react-query";
import { useState, type ReactNode } from "react";

export function QueryProvider({ children }: { children: ReactNode }) {
  const [queryClient] = useState(
    () =>
      new QueryClient({
        defaultOptions: {
          queries: {
            refetchOnWindowFocus: false,
            refetchOnMount: true,
            retry: (failureCount: number, error: Error | AxiosError) => {
              if (axios.isAxiosError(error)) {
                if (error && error.response && error.response.status < 500)
                  return false;
                return failureCount < 2;
              } else {
                return false;
              }
            },
          },
        },
        queryCache: new QueryCache(),
      })
  );

  return (
    <QueryClientProvider client={queryClient}>{children}</QueryClientProvider>
  );
}
