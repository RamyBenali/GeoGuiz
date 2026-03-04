'use client';
import { useEffect } from 'react';
import { usePathname } from 'next/navigation';
import { AuthChangeEvent, Session } from '@supabase/supabase-js';
import AnimatedGrid from '@/components/layout/AnimatedGrid';
import Header from '@/components/layout/Header';
import { useAuthStore } from '@/stores/authStore';
import { createClient } from '@/lib/supabase/client';

export default function ClientLayout({ children }: { children: React.ReactNode }) {
    const { setUser, setProfile, setLoading } = useAuthStore();
    const pathname = usePathname();

    useEffect(() => {
        let isSubscribed = true;
        const supabase = createClient();

        // Get initial session
        const initAuth = async () => {
            if (!isSubscribed) return;
            try {
                const { data: { user } } = await supabase.auth.getUser();
                if (user) {
                    setUser({ id: user.id, email: user.email || '' });

                    // Fetch profile
                    const { data: profile } = await supabase
                        .from('profiles')
                        .select('*')
                        .eq('id', user.id)
                        .maybeSingle();

                    if (profile) {
                        setProfile(profile);
                    }
                }
            } catch {
                // No session
            } finally {
                setLoading(false);
            }
        };

        initAuth();

        // Listen for auth changes
        const { data: { subscription } } = supabase.auth.onAuthStateChange(
            async (event: AuthChangeEvent, session: Session | null) => {
                try {
                    if (session?.user) {
                        setUser({ id: session.user.id, email: session.user.email || '' });

                        const { data: profile } = await supabase
                            .from('profiles')
                            .select('*')
                            .eq('id', session.user.id)
                            .maybeSingle();

                        if (profile) {
                            setProfile(profile);
                        }
                    } else {
                        setUser(null);
                        setProfile(null);
                    }
                } catch (err) {
                    console.error('Error handling auth state change:', err);
                }
            }
        );

        return () => {
            isSubscribed = false;
            subscription.unsubscribe();
        };
    }, [setUser, setProfile, setLoading]);

    return (
        <>
            <AnimatedGrid />
            <div className="relative z-10 flex flex-col min-h-screen">
                <Header />
                <main className="flex-1">{children}</main>
            </div>
        </>
    );
}
