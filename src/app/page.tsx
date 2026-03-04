'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import ArcadeButton from '@/components/ui/ArcadeButton';

export default function LandingPage() {
    return (
        <div className="min-h-screen flex flex-col items-center justify-center px-4">
            {/* Background orbs */}
            <div className="fixed inset-0 pointer-events-none">
                <motion.div
                    className="absolute top-1/3 left-1/4 w-64 h-64 rounded-full bg-neon-blue/10 blur-[100px]"
                    animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.5, 0.3] }}
                    transition={{ duration: 4, repeat: Infinity }}
                />
                <motion.div
                    className="absolute bottom-1/3 right-1/4 w-72 h-72 rounded-full bg-neon-purple/10 blur-[100px]"
                    animate={{ scale: [1.2, 1, 1.2], opacity: [0.3, 0.5, 0.3] }}
                    transition={{ duration: 5, repeat: Infinity }}
                />
            </div>

            <div className="relative z-10 text-center max-w-2xl">
                {/* Logo */}
                <motion.div
                    initial={{ scale: 0, rotate: -180 }}
                    animate={{ scale: 1, rotate: 0 }}
                    transition={{ type: 'spring', stiffness: 200, delay: 0.2 }}
                    className="text-8xl mb-6"
                >
                    🌍
                </motion.div>

                {/* Title */}
                <motion.h1
                    className="text-5xl md:text-7xl font-display font-black mb-4"
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.4 }}
                >
                    <span className="bg-gradient-to-r from-neon-blue via-neon-purple to-neon-pink bg-clip-text text-transparent">
                        GeoGuiz
                    </span>
                </motion.h1>

                {/* Subtitle */}
                <motion.p
                    className="text-lg md:text-xl text-white/50 font-body mb-12 max-w-md mx-auto"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.6 }}
                >
                    The arcade geography quiz.
                    <br />
                    <span className="text-white/30">Flags • Capitals • Map Pins</span>
                </motion.p>

                {/* CTAs */}
                <motion.div
                    className="flex flex-col sm:flex-row items-center justify-center gap-4"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.8 }}
                >
                    <Link href="/auth">
                        <ArcadeButton variant="primary" size="xl">
                            ⚡ Start Playing
                        </ArcadeButton>
                    </Link>
                </motion.div>

                {/* Features */}
                <motion.div
                    className="mt-16 grid grid-cols-3 gap-6 text-center"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 1 }}
                >
                    {[
                        { icon: '🏳️', label: 'Flags' },
                        { icon: '🏛️', label: 'Capitals' },
                        { icon: '📍', label: 'Map Pins' },
                    ].map((feature) => (
                        <motion.div
                            key={feature.label}
                            className="p-4 rounded-xl bg-white/[0.02] border border-white/5"
                            whileHover={{ scale: 1.05, borderColor: 'rgba(0,212,255,0.3)' }}
                        >
                            <div className="text-3xl mb-2">{feature.icon}</div>
                            <div className="text-sm font-display text-white/60">{feature.label}</div>
                        </motion.div>
                    ))}
                </motion.div>

                {/* Footer text */}
                <motion.p
                    className="mt-12 text-xs text-white/20 font-mono"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 1.2 }}
                >
                    Multiplayer • Real-time • Free to play
                </motion.p>
            </div>
        </div>
    );
}
