'use client';

import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { useState } from 'react';
import MuiProvider from './mui-provider';

export default function QueryProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [client] = useState(
    () =>
      new QueryClient({
        defaultOptions: {
          queries: {
            staleTime: 20 * 1000,
          },
        },
      }),
  );

  return (
    <QueryClientProvider client={client}>
      <MuiProvider>
        {children}
      </MuiProvider>
    </QueryClientProvider>
  );
}
