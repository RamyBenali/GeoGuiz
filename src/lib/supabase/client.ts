import { createBrowserClient } from '@supabase/ssr';
// Removed Database import since we don't have strictly typed models defined yet.

export function createClient() {
    return createBrowserClient(
        process.env.NEXT_PUBLIC_SUPABASE_URL!,
        process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
    );
}
