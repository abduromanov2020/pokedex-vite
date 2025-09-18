import { QueryClient } from '@tanstack/react-query'

// Single shared QueryClient for the entire app.
// Keep retries small to avoid hammering the public API.
export const queryClient = new QueryClient({
    defaultOptions: {
        queries: {
            staleTime: 1000 * 30, // 30s: reduces refetch noise while developing
            gcTime: 1000 * 60 * 5, // 5m: keep data around for quick back/forth
            retry: 1,
            refetchOnWindowFocus: false,
        },
    },
})

