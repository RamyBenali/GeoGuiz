'use client';

import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import ArcadeButton from '@/components/ui/ArcadeButton';
import NeonPanel from '@/components/ui/NeonPanel';
import type { GameMode } from '@/types/game';

const modes: { mode: GameMode; icon: string; title: string; description: string; color: 'blue' | 'purple' | 'green' }[] = [
    {
        mode: 'flags',
        icon: '🏳️',
        title: 'Flags',
        description: 'Identify countries by their flag. Multiple choice.',
        color: 'blue',
    },
    {
        mode: 'capitals',
        icon: '🏛️',
        title: 'Capitals',
        description: 'Name the capital city of each country. Multiple choice.',
        color: 'purple',
    },
    {
        mode: 'map_pin',
        icon: '📍',
        title: 'Map Pin',
        description: 'Pin the country on the map. The closer, the better!',
        color: 'green',
    },
];

export default function ModePage() {
    const router = useRouter();

    const handleSelectMode = async (mode: GameMode) => {
        // For casual play, create a client-side match
        // Store the mode in URL and go to match page
        router.push(`/match/casual?mode=${mode}`);
    };

    return (
        <div className="min-h-[calc(100vh-3.5rem)] flex flex-col items-center justify-center px-4 py-12">
            <motion.div
                className="text-center mb-10"
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
            >
                <h1 className="text-3xl font-display font-bold text-white mb-2">Choose Your Mode</h1>
                <p className="text-white/40 text-sm">Select a game type to start playing</p>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl w-full">
                {modes.map((m, index) => (
                    <motion.div
                        key={m.mode}
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.15 * index }}
                    >
                        <NeonPanel color={m.color} className="h-full text-center" animate={false}>
                            <motion.div
                                className="text-6xl mb-4"
                                whileHover={{ scale: 1.2, rotate: 10 }}
                                transition={{ type: 'spring' }}
                            >
                                {m.icon}
                            </motion.div>
                            <h2 className="font-display text-xl font-bold text-white mb-2">{m.title}</h2>
                            <p className="text-white/40 text-sm mb-6">{m.description}</p>
                            <ArcadeButton
                                variant={m.color === 'blue' ? 'primary' : m.color === 'purple' ? 'secondary' : 'success'}
                                size="lg"
                                fullWidth
                                onClick={() => handleSelectMode(m.mode)}
                            >
                                Play {m.title}
                            </ArcadeButton>
                        </NeonPanel>
                    </motion.div>
                ))}
            </div>

            <motion.div
                className="mt-8"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.6 }}
            >
                <ArcadeButton variant="ghost" onClick={() => router.push('/home')}>
                    ← Back to Home
                </ArcadeButton>
            </motion.div>
        </div>
    );
}
