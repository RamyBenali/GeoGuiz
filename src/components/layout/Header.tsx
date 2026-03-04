'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { motion } from 'framer-motion';
import { useAuthStore } from '@/stores/authStore';

export default function Header() {
    const pathname = usePathname();
    const { profile, user } = useAuthStore();

    // Don't show header on landing and auth pages
    if (pathname === '/' || pathname === '/auth') return null;

    return (
        <motion.header
            className="sticky top-0 z-50 border-b border-white/5 bg-arcade-bg/80 backdrop-blur-md"
            initial={{ y: -60 }}
            animate={{ y: 0 }}
            transition={{ type: 'spring', stiffness: 300 }}
        >
            <div className="max-w-6xl mx-auto px-4 h-14 flex items-center justify-between">
                {/* Logo */}
                <Link href="/home" className="flex items-center gap-2">
                    <span className="text-xl">🌍</span>
                    <span className="font-display font-bold text-lg bg-gradient-to-r from-neon-blue to-neon-purple bg-clip-text text-transparent">
                        GeoGuiz
                    </span>
                </Link>

                {/* Nav */}
                <nav className="flex items-center gap-4">
                    <Link
                        href="/home"
                        className={`text-sm font-display transition-colors ${pathname === '/home' ? 'text-neon-blue' : 'text-white/50 hover:text-white/80'
                            }`}
                    >
                        Play
                    </Link>
                    <Link
                        href="/leaderboard"
                        className={`text-sm font-display transition-colors ${pathname === '/leaderboard' ? 'text-neon-blue' : 'text-white/50 hover:text-white/80'
                            }`}
                    >
                        Leaderboard
                    </Link>

                    {/* Profile */}
                    {user && (
                        <Link href="/profile" className="flex items-center gap-2">
                            <div
                                className="w-8 h-8 rounded-full flex items-center justify-center text-white text-sm font-bold border border-white/20"
                                style={{ backgroundColor: profile?.avatar_color || '#6366f1' }}
                            >
                                {(profile?.username?.[0] || '?').toUpperCase()}
                            </div>
                        </Link>
                    )}
                </nav>
            </div>
        </motion.header>
    );
}
