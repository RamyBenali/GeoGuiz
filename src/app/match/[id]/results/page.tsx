'use client';

import { useEffect, useState } from 'react';
import { useParams, useRouter, useSearchParams } from 'next/navigation';
import { motion } from 'framer-motion';
import { useGameStore } from '@/stores/gameStore';
import { useAuthStore } from '@/stores/authStore';
import { calculateAccuracy } from '@/lib/scoring';
import ArcadeButton from '@/components/ui/ArcadeButton';
import NeonPanel from '@/components/ui/NeonPanel';
import Podium from '@/components/game/Podium';
import type { MatchResult } from '@/types/game';

export default function ResultsPage() {
    const params = useParams();
    const searchParams = useSearchParams();
    const router = useRouter();
    const matchId = params.id as string;
    const isCasual = matchId === 'casual';

    const { answers, score, questions } = useGameStore();
    const { profile } = useAuthStore();

    const mode = searchParams.get('mode') || 'flags';
    const urlScore = searchParams.get('score');

    const finalScore = urlScore ? parseInt(urlScore) : score;
    const correctAnswers = answers.filter((a) => a.isCorrect).length;
    const totalQuestions = answers.length || questions.length || 10;
    const accuracy = calculateAccuracy(correctAnswers, totalQuestions);
    const avgTime = answers.length > 0
        ? Math.round(answers.reduce((sum, a) => sum + a.timeMs, 0) / answers.length)
        : 0;

    // Build results for podium (solo = just you)
    const results: MatchResult[] = [
        {
            userId: profile?.id || 'you',
            username: profile?.username || 'You',
            avatarColor: profile?.avatar_color || '#6366f1',
            score: finalScore,
            accuracy,
            avgTimeMs: avgTime,
            rank: 1,
        },
    ];

    const getBadge = () => {
        if (accuracy >= 90) return { emoji: '🏆', label: 'Geography Master', color: 'text-neon-yellow' };
        if (accuracy >= 70) return { emoji: '⭐', label: 'Well Done', color: 'text-neon-green' };
        if (accuracy >= 50) return { emoji: '🎯', label: 'Not Bad', color: 'text-neon-blue' };
        return { emoji: '📚', label: 'Keep Learning', color: 'text-neon-purple' };
    };

    const badge = getBadge();

    return (
        <div className="min-h-[calc(100vh-3.5rem)] flex flex-col items-center justify-center px-4 py-12">
            {/* Podium */}
            <Podium results={results} />

            {/* Stats */}
            <motion.div
                className="mt-8 max-w-lg w-full"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6 }}
            >
                <NeonPanel color="blue">
                    <div className="text-center mb-4">
                        <span className="text-4xl">{badge.emoji}</span>
                        <p className={`font-display font-bold text-lg mt-2 ${badge.color}`}>
                            {badge.label}
                        </p>
                    </div>

                    <div className="grid grid-cols-3 gap-4 text-center">
                        <div>
                            <div className="text-2xl font-display font-bold text-neon-blue">
                                {finalScore.toLocaleString()}
                            </div>
                            <div className="text-xs text-white/40 font-display uppercase">Score</div>
                        </div>
                        <div>
                            <div className="text-2xl font-display font-bold text-neon-green">
                                {accuracy}%
                            </div>
                            <div className="text-xs text-white/40 font-display uppercase">Accuracy</div>
                        </div>
                        <div>
                            <div className="text-2xl font-display font-bold text-neon-purple">
                                {correctAnswers}/{totalQuestions}
                            </div>
                            <div className="text-xs text-white/40 font-display uppercase">Correct</div>
                        </div>
                    </div>

                    {avgTime > 0 && (
                        <div className="text-center mt-4 text-sm text-white/40">
                            Avg. response time: <span className="text-white/70">{(avgTime / 1000).toFixed(1)}s</span>
                        </div>
                    )}
                </NeonPanel>
            </motion.div>

            {/* Answer breakdown */}
            {answers.length > 0 && (
                <motion.div
                    className="mt-6 max-w-lg w-full"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.8 }}
                >
                    <NeonPanel color="purple">
                        <h3 className="font-display text-sm text-white/50 uppercase tracking-wider mb-3 text-center">
                            Answer Breakdown
                        </h3>
                        <div className="space-y-2">
                            {answers.map((a, i) => (
                                <div
                                    key={i}
                                    className={`flex items-center justify-between px-3 py-2 rounded-lg ${a.isCorrect ? 'bg-neon-green/5' : 'bg-neon-red/5'
                                        }`}
                                >
                                    <span className="text-sm text-white/70">Q{i + 1}</span>
                                    <span className={`text-sm font-display ${a.isCorrect ? 'text-neon-green' : 'text-neon-red'}`}>
                                        {a.isCorrect ? '✓' : '✗'} {a.answer || 'No answer'}
                                    </span>
                                    <span className="text-xs text-white/30">
                                        {(a.timeMs / 1000).toFixed(1)}s
                                        {a.pointsEarned > 0 && (
                                            <span className="text-neon-green ml-1">+{a.pointsEarned}</span>
                                        )}
                                    </span>
                                </div>
                            ))}
                        </div>
                    </NeonPanel>
                </motion.div>
            )}

            {/* Actions */}
            <motion.div
                className="mt-8 flex flex-col sm:flex-row gap-3"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1 }}
            >
                <ArcadeButton variant="primary" size="lg" onClick={() => router.push(`/match/casual?mode=${mode}`)}>
                    🔄 Play Again
                </ArcadeButton>
                <ArcadeButton variant="ghost" size="lg" onClick={() => router.push('/mode')}>
                    Switch Mode
                </ArcadeButton>
                <ArcadeButton variant="ghost" size="lg" onClick={() => router.push('/home')}>
                    Home
                </ArcadeButton>
            </motion.div>
        </div>
    );
}
