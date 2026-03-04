'use client';

import { motion } from 'framer-motion';
import type { MatchResult } from '@/types/game';
import { formatScore, getRankSuffix } from '@/lib/scoring';

interface PodiumProps {
    results: MatchResult[];
}

export default function Podium({ results }: PodiumProps) {
    // Reorder for visual: 2nd, 1st, 3rd
    const podiumOrder = [
        results[1] || null,
        results[0] || null,
        results[2] || null,
    ];
    const podiumHeights = ['h-32', 'h-44', 'h-24'];
    const podiumDelays = [0.3, 0.1, 0.5];
    const medals = ['🥈', '🥇', '🥉'];

    return (
        <div className="w-full max-w-lg mx-auto">
            <motion.h2
                className="text-3xl font-display font-bold text-center text-white mb-8"
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
            >
                🏆 Results
            </motion.h2>

            <div className="flex items-end justify-center gap-2">
                {podiumOrder.map((result, index) => {
                    if (!result) return <div key={index} className="w-28" />;

                    return (
                        <motion.div
                            key={result.userId}
                            className="flex flex-col items-center"
                            initial={{ opacity: 0, y: 50 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{
                                delay: podiumDelays[index],
                                type: 'spring',
                                stiffness: 200,
                            }}
                        >
                            {/* Medal */}
                            <motion.div
                                className="text-4xl mb-2"
                                initial={{ scale: 0, rotate: -180 }}
                                animate={{ scale: 1, rotate: 0 }}
                                transition={{
                                    delay: podiumDelays[index] + 0.2,
                                    type: 'spring',
                                }}
                            >
                                {medals[index]}
                            </motion.div>

                            {/* Avatar */}
                            <div
                                className="w-14 h-14 rounded-full flex items-center justify-center text-white font-display font-bold text-xl mb-2 border-2 border-white/20"
                                style={{ backgroundColor: result.avatarColor }}
                            >
                                {result.username[0]?.toUpperCase() || '?'}
                            </div>

                            {/* Name */}
                            <div className="font-display text-sm text-white font-bold truncate max-w-[100px]">
                                {result.username}
                            </div>

                            {/* Score */}
                            <div className="font-display text-neon-blue text-sm mb-2">
                                {formatScore(result.score)}
                            </div>

                            {/* Podium block */}
                            <motion.div
                                className={`
                  w-28 ${podiumHeights[index]} rounded-t-lg
                  ${index === 1
                                        ? 'bg-gradient-to-b from-neon-yellow/30 to-neon-yellow/5 border-2 border-neon-yellow/40'
                                        : index === 0
                                            ? 'bg-gradient-to-b from-white/20 to-white/5 border-2 border-white/20'
                                            : 'bg-gradient-to-b from-neon-orange/20 to-neon-orange/5 border-2 border-neon-orange/30'}
                `}
                                initial={{ height: 0 }}
                                animate={{ height: 'auto' }}
                                transition={{
                                    delay: podiumDelays[index] + 0.1,
                                    duration: 0.5,
                                    ease: 'easeOut',
                                }}
                            >
                                <div className="flex items-center justify-center h-full font-display text-2xl text-white/60 font-bold">
                                    {getRankSuffix(result.rank)}
                                </div>
                            </motion.div>
                        </motion.div>
                    );
                })}
            </div>

            {/* Full results table */}
            {results.length > 3 && (
                <motion.div
                    className="mt-8 space-y-2"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.8 }}
                >
                    {results.slice(3).map((result) => (
                        <div
                            key={result.userId}
                            className="flex items-center justify-between px-4 py-3 rounded-lg bg-arcade-surface/60 border border-white/5"
                        >
                            <div className="flex items-center gap-3">
                                <span className="font-display text-white/50 w-8">
                                    {getRankSuffix(result.rank)}
                                </span>
                                <div
                                    className="w-8 h-8 rounded-full flex items-center justify-center text-white font-bold text-sm"
                                    style={{ backgroundColor: result.avatarColor }}
                                >
                                    {result.username[0]?.toUpperCase()}
                                </div>
                                <span className="text-white font-display text-sm">{result.username}</span>
                            </div>
                            <span className="font-display text-neon-blue text-sm">
                                {formatScore(result.score)}
                            </span>
                        </div>
                    ))}
                </motion.div>
            )}
        </div>
    );
}
