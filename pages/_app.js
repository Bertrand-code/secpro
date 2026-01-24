import React, { useState } from 'react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import Layout from '../Layout';
import '../styles/globals.css';

export default function App({ Component, pageProps }) {
  const [queryClient] = useState(() => new QueryClient());

  return (
    <QueryClientProvider client={queryClient}>
      <Layout currentPageName={Component.displayName || Component.name || 'Page'}>
        <Component {...pageProps} />
      </Layout>
    </QueryClientProvider>
  );
}
