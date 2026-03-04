'use client';

import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { createClient } from '@/lib/supabase/client';
import NeonPanel from '@/components/ui/NeonPanel';
import ArcadeButton from '@/components/ui/ArcadeButton';
import { useRouter } from 'next/navigation';
import type { LeaderboardEntry } from '@/types/game';

export default function LeaderboardPage() {
    const router = useRouter();
    const [entries, setEntries] = useState<LeaderboardEntry[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchLeaderboard = async () => {
            const supabase = createClient();

            const { data, error } = await supabase
                .from('profiles')
                .select('id, username, avatar_color, total_score, games_played')
                .order('total_score', { ascending: false })
                .limit(50);

            if (data && !error) {
                setEntries(
                    data.map((p, i) => ({
                        rank: i + 1,
                        userId: p.id,
                        username: p.username,
                        avatarColor: p.avatar_color,
                        totalScore: p.total_score || 0,
                        gamesPlayed: p.games_played || 0,
                    }))
                );
            }
            setLoading(false);
        };

        fetchLeaderboard();
    }, []);

    const getRankDisplay = (rank: number) => {
        if (rank === 1) return <span className="text-2xl">🥇</span>;
        if (rank === 2) return <span className="text-2xl">🥈</span>;
        if (rank === 3) return <span className="text-2xl">🥉</span>;
        return <span className="font-display text-white/40 text-sm">{rank}</span>;
    };

    return (
        <div className="min-h-[calc(100vh-3.5rem)] flex flex-col items-center px-4 py-12">
            <motion.div
                className="text-center mb-8"
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
            >
                <h1 className="text-3xl font-display font-bold text-white mb-2">
                    🏆 Leaderboard
                </h1>
                <p className="text-white/40 font-display text-sm">Top Geography Masters</p>
            </motion.div>

            <div className="max-w-2xl w-full">
                <NeonPanel color="yellow">
                    {loading ? (
                        <div className="text-center py-8">
                            <motion.p
                                className="text-neon-blue font-display"
                                animate={{ opacity: [0.5, 1, 0.5] }}
                                transition={{ repeat: Infinity, duration: 1.5 }}
                            >
                                Loading...
                            </motion.p>
                        </div>
                    ) : entries.length === 0 ? (
                        <div className="text-center py-8">
                            <p className="text-6xl mb-4">🌍</p>
                            <p className="text-white/50 font-display">No players yet. Be the first!</p>
                            <div className="mt-4">
                                <ArcadeButton variant="primary" onClick={() => router.push('/mode')}>
                                    Start Playing
                                </ArcadeButton>
                            </div>
                        </div>
                    ) : (
                        <div className="space-y-2">
                            {/* Header */}
                            <div className="flex items-center px-4 py-2 text-xs font-display text-white/30 uppercase tracking-wider">
                                <div className="w-12 text-center">#</div>
                                <div className="flex-1">Player</div>
                                <div className="w-24 text-right">Score</div>
                                <div className="w-20 text-right">Games</div>
                            </div>

                            {entries.map((entry, index) => (
                                <motion.div
                                    key={entry.userId}
                                    className={`
                    flex items-center px-4 py-3 rounded-lg transition-colors
                    ${index < 3 ? 'bg-white/[0.03]' : 'hover:bg-white/[0.02]'}
                  `}
                                    initial={{ opacity: 0, x: -20 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    transition={{ delay: index * 0.05 }}
                                >
                                    <div className="w-12 text-center">
                                        {getRankDisplay(entry.rank)}
                                    </div>
                                    <div className="flex-1 flex items-center gap-3">
                                        <div
                                            className="w-8 h-8 rounded-full flex items-center justify-center text-white text-sm font-bold"
                                            style={{ backgroundColor: entry.avatarColor }}
                                        >
                                            {entry.username[0]?.toUpperCase()}
                                        </div>
                                        <span className="font-display text-sm text-white">{entry.username}</span>
                                    </div>
                                    <div className="w-24 text-right font-display text-sm text-neon-blue">
                                        {entry.totalScore.toLocaleString()}
                                    </div>
                                    <div className="w-20 text-right text-sm text-white/40">
                                        {entry.gamesPlayed}
                                    </div>
                                </motion.div>
                            ))}
                        </div>
                    )}
                </NeonPanel>
            </div>
        </div>
    );
}
