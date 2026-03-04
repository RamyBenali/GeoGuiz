'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import ArcadeButton from '@/components/ui/ArcadeButton';
import NeonPanel from '@/components/ui/NeonPanel';
import { useAuthStore } from '@/stores/authStore';
import { createClient } from '@/lib/supabase/client';
import { generateRoomCode } from '@/lib/questions';

export default function HomePage() {
    const router = useRouter();
    const { profile } = useAuthStore();
    const [joinCode, setJoinCode] = useState('');
    const [showJoinInput, setShowJoinInput] = useState(false);

    const handleCasualPlay = () => {
        router.push('/mode');
    };

    const handleCreateRoom = async () => {
        const supabase = createClient();
        const { data: { user } } = await supabase.auth.getUser();
        if (!user) return;

        const code = generateRoomCode();

        const { error } = await supabase.from('rooms').insert({
            code,
            host_id: user.id,
            mode: 'flags',
            settings: { questions_count: 10, time_per_question: 15 },
            status: 'waiting',
        });

        if (error) {
            console.error('Failed to create room:', error);
            return;
        }

        // Join the room as a player
        const { data: room } = await supabase
            .from('rooms')
            .select('id')
            .eq('code', code)
            .single();

        if (room) {
            await supabase.from('room_players').insert({
                room_id: room.id,
                user_id: user.id,
                is_ready: false,
            });
        }

        router.push(`/room/${code}`);
    };

    const handleJoinRoom = () => {
        if (joinCode.trim().length >= 4) {
            router.push(`/room/${joinCode.trim().toUpperCase()}`);
        }
    };

    return (
        <div className="min-h-[calc(100vh-3.5rem)] flex flex-col items-center justify-center px-4 py-12">
            {/* Welcome */}
            <motion.div
                className="text-center mb-12"
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
            >
                <h1 className="text-3xl md:text-4xl font-display font-bold text-white mb-2">
                    Welcome back,{' '}
                    <span className="bg-gradient-to-r from-neon-blue to-neon-purple bg-clip-text text-transparent">
                        {profile?.username || 'Player'}
                    </span>
                </h1>
                <p className="text-white/40 font-display text-sm">
                    Choose your game mode
                </p>
            </motion.div>

            {/* Game mode cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-3xl w-full mb-8">
                {/* Casual Play */}
                <motion.div
                    initial={{ opacity: 0, x: -30 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.2 }}
                >
                    <NeonPanel color="blue" className="h-full cursor-pointer group" animate={false}>
                        <div className="text-center">
                            <div className="text-5xl mb-4">🎮</div>
                            <h2 className="font-display text-xl font-bold text-white mb-2">Casual Play</h2>
                            <p className="text-white/40 text-sm mb-6">
                                Solo practice — pick a mode and start playing instantly
                            </p>
                            <ArcadeButton variant="primary" size="lg" fullWidth onClick={handleCasualPlay}>
                                Quick Play
                            </ArcadeButton>
                        </div>
                    </NeonPanel>
                </motion.div>

                {/* Private Room */}
                <motion.div
                    initial={{ opacity: 0, x: 30 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.3 }}
                >
                    <NeonPanel color="purple" className="h-full" animate={false}>
                        <div className="text-center">
                            <div className="text-5xl mb-4">🏟️</div>
                            <h2 className="font-display text-xl font-bold text-white mb-2">Private Room</h2>
                            <p className="text-white/40 text-sm mb-6">
                                Challenge friends — create or join a room with a code
                            </p>
                            <div className="flex flex-col gap-3">
                                <ArcadeButton variant="secondary" size="lg" fullWidth onClick={handleCreateRoom}>
                                    Create Room
                                </ArcadeButton>

                                {!showJoinInput ? (
                                    <ArcadeButton variant="ghost" size="md" fullWidth onClick={() => setShowJoinInput(true)}>
                                        Join with Code
                                    </ArcadeButton>
                                ) : (
                                    <motion.div
                                        className="flex gap-2"
                                        initial={{ opacity: 0, y: 10 }}
                                        animate={{ opacity: 1, y: 0 }}
                                    >
                                        <input
                                            type="text"
                                            value={joinCode}
                                            onChange={(e) => setJoinCode(e.target.value.toUpperCase())}
                                            placeholder="ROOM CODE"
                                            maxLength={6}
                                            className="flex-1 bg-arcade-bg border-2 border-white/10 rounded-lg px-4 py-2 text-white font-mono text-center tracking-[0.3em] uppercase focus:border-neon-purple/60 focus:outline-none"
                                            onKeyDown={(e) => e.key === 'Enter' && handleJoinRoom()}
                                        />
                                        <ArcadeButton variant="secondary" size="md" onClick={handleJoinRoom}>
                                            GO
                                        </ArcadeButton>
                                    </motion.div>
                                )}
                            </div>
                        </div>
                    </NeonPanel>
                </motion.div>
            </div>

            {/* Stats bar */}
            {profile && (
                <motion.div
                    className="flex items-center gap-8 text-center"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.5 }}
                >
                    <div>
                        <div className="text-2xl font-display font-bold text-neon-blue">
                            {profile.total_score?.toLocaleString() || '0'}
                        </div>
                        <div className="text-xs text-white/30 font-display uppercase">Total Score</div>
                    </div>
                    <div className="w-px h-8 bg-white/10" />
                    <div>
                        <div className="text-2xl font-display font-bold text-neon-purple">
                            {profile.games_played || 0}
                        </div>
                        <div className="text-xs text-white/30 font-display uppercase">Games</div>
                    </div>
                </motion.div>
            )}
        </div>
    );
}
