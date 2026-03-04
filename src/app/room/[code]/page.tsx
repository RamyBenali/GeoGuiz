'use client';

import { useEffect, useState, useCallback } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import { createClient } from '@/lib/supabase/client';
import { useAuthStore } from '@/stores/authStore';
import { useRoomStore } from '@/stores/roomStore';
import { subscribeToRoomPlayers, subscribeToRoomStatus, unsubscribeChannel } from '@/lib/realtime';
import ArcadeButton from '@/components/ui/ArcadeButton';
import NeonPanel from '@/components/ui/NeonPanel';
import LobbySlots from '@/components/game/LobbySlots';
import type { GameMode } from '@/types/game';

const modeOptions: { value: GameMode; label: string; icon: string }[] = [
    { value: 'flags', label: 'Flags', icon: '🏳️' },
    { value: 'capitals', label: 'Capitals', icon: '🏛️' },
    { value: 'map_pin', label: 'Map Pin', icon: '📍' },
];

export default function RoomPage() {
    const params = useParams();
    const router = useRouter();
    const code = params.code as string;
    const { user } = useAuthStore();
    const { room, players, isHost, isReady, setRoom, setPlayers, setIsHost, setIsReady, reset } = useRoomStore();
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [copied, setCopied] = useState(false);

    const supabase = createClient();

    const fetchRoomData = useCallback(async () => {
        // Fetch room
        const { data: roomData, error: roomError } = await supabase
            .from('rooms')
            .select('*')
            .eq('code', code)
            .maybeSingle();

        if (roomError || !roomData) {
            setError('Room not found');
            setLoading(false);
            return;
        }

        setRoom(roomData);
        setIsHost(roomData.host_id === user?.id);

        // Fetch players with profiles
        const { data: playersData } = await supabase
            .from('room_players')
            .select('*, profile:profiles(*)')
            .eq('room_id', roomData.id);

        if (playersData) {
            setPlayers(playersData);
            const me = playersData.find((p: any) => p.user_id === user?.id);
            if (me) setIsReady(me.is_ready);
        }

        // If user not in room, join
        if (user && !playersData?.find((p: any) => p.user_id === user.id)) {
            await supabase.from('room_players').insert({
                room_id: roomData.id,
                user_id: user.id,
                is_ready: false,
            });
            // Re-fetch players
            const { data: updated } = await supabase
                .from('room_players')
                .select('*, profile:profiles(*)')
                .eq('room_id', roomData.id);
            if (updated) setPlayers(updated);
        }

        setLoading(false);
    }, [code, user, supabase, setRoom, setIsHost, setPlayers, setIsReady]);

    useEffect(() => {
        fetchRoomData();
    }, [fetchRoomData]);

    // Realtime subscriptions
    useEffect(() => {
        if (!room) return;

        const playersChannel = subscribeToRoomPlayers(room.id, () => {
            fetchRoomData();
        });

        const statusChannel = subscribeToRoomStatus(room.id, (status) => {
            if (status === 'playing') {
                router.push(`/match/${room.id}`);
            }
        });

        return () => {
            unsubscribeChannel(playersChannel);
            unsubscribeChannel(statusChannel);
        };
    }, [room, router, fetchRoomData]);

    const handleToggleReady = async () => {
        if (!room || !user) return;
        const newReady = !isReady;

        await supabase
            .from('room_players')
            .update({ is_ready: newReady })
            .eq('room_id', room.id)
            .eq('user_id', user.id);

        setIsReady(newReady);
    };

    const handleStartMatch = async () => {
        if (!room || !isHost) return;

        // Create match
        const { data: match, error: matchError } = await supabase
            .from('matches')
            .insert({
                room_id: room.id,
                mode: room.mode,
                status: 'active',
                started_at: new Date().toISOString(),
            })
            .select()
            .single();

        if (matchError || !match) return;

        // Add all players to match
        const matchPlayers = players.map((p) => ({
            match_id: match.id,
            user_id: p.user_id,
            score: 0,
            accuracy: 0,
            avg_time_ms: 0,
        }));

        await supabase.from('match_players').insert(matchPlayers);

        // Update room status
        await supabase
            .from('rooms')
            .update({ status: 'playing' })
            .eq('id', room.id);
    };

    const handleUpdateMode = async (mode: GameMode) => {
        if (!room || !isHost) return;
        await supabase
            .from('rooms')
            .update({ mode })
            .eq('id', room.id);
        setRoom({ ...room, mode });
    };

    const handleCopyCode = () => {
        navigator.clipboard.writeText(code);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
    };

    const handleLeaveRoom = async () => {
        if (room && user) {
            await supabase
                .from('room_players')
                .delete()
                .eq('room_id', room.id)
                .eq('user_id', user.id);
        }
        reset();
        router.push('/home');
    };

    if (loading) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                <motion.div
                    className="text-neon-blue font-display text-xl"
                    animate={{ opacity: [0.5, 1, 0.5] }}
                    transition={{ repeat: Infinity, duration: 1.5 }}
                >
                    Loading room...
                </motion.div>
            </div>
        );
    }

    if (error) {
        return (
            <div className="min-h-screen flex flex-col items-center justify-center gap-4">
                <p className="text-neon-red font-display text-xl">{error}</p>
                <ArcadeButton variant="ghost" onClick={() => router.push('/home')}>
                    Back to Home
                </ArcadeButton>
            </div>
        );
    }

    const allReady = players.length >= 2 && players.every((p) => p.is_ready);

    return (
        <div className="min-h-[calc(100vh-3.5rem)] flex flex-col items-center justify-center px-4 py-8">
            {/* Room header */}
            <motion.div
                className="text-center mb-8"
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
            >
                <p className="text-white/40 font-display text-xs uppercase tracking-wider mb-2">Room Code</p>
                <div className="flex items-center gap-3 justify-center">
                    <h1 className="text-4xl md:text-5xl font-mono tracking-[0.5em] text-neon-blue font-bold">
                        {code}
                    </h1>
                    <motion.button
                        className="text-white/40 hover:text-white transition-colors cursor-pointer"
                        onClick={handleCopyCode}
                        whileTap={{ scale: 0.9 }}
                    >
                        {copied ? '✓' : '📋'}
                    </motion.button>
                </div>
            </motion.div>

            <div className="max-w-3xl w-full space-y-6">
                {/* Mode selector (host only) */}
                {isHost && (
                    <NeonPanel color="yellow" className="text-center">
                        <p className="text-xs font-display text-white/40 uppercase tracking-wider mb-3">
                            Game Mode (Host)
                        </p>
                        <div className="flex gap-2 justify-center">
                            {modeOptions.map((opt) => (
                                <ArcadeButton
                                    key={opt.value}
                                    variant={room?.mode === opt.value ? 'primary' : 'ghost'}
                                    size="sm"
                                    onClick={() => handleUpdateMode(opt.value)}
                                >
                                    {opt.icon} {opt.label}
                                </ArcadeButton>
                            ))}
                        </div>
                    </NeonPanel>
                )}

                {!isHost && room && (
                    <div className="text-center">
                        <p className="text-white/40 font-display text-sm">
                            Mode: <span className="text-neon-blue">{modeOptions.find((m) => m.value === room.mode)?.icon} {room.mode}</span>
                        </p>
                    </div>
                )}

                {/* Player slots */}
                <NeonPanel color="blue">
                    <p className="text-xs font-display text-white/40 uppercase tracking-wider mb-4 text-center">
                        Players ({players.length}/8)
                    </p>
                    <LobbySlots
                        players={players}
                        maxPlayers={8}
                        currentUserId={user?.id}
                    />
                </NeonPanel>

                {/* Actions */}
                <div className="flex flex-col sm:flex-row gap-3 justify-center">
                    <ArcadeButton
                        variant={isReady ? 'success' : 'ghost'}
                        size="lg"
                        onClick={handleToggleReady}
                    >
                        {isReady ? '✓ READY' : 'Mark Ready'}
                    </ArcadeButton>

                    {isHost && (
                        <ArcadeButton
                            variant="primary"
                            size="lg"
                            onClick={handleStartMatch}
                            disabled={!allReady}
                        >
                            {allReady ? '🚀 Start Match' : 'Waiting for players...'}
                        </ArcadeButton>
                    )}

                    <ArcadeButton variant="danger" size="lg" onClick={handleLeaveRoom}>
                        Leave Room
                    </ArcadeButton>
                </div>
            </div>
        </div>
    );
}
