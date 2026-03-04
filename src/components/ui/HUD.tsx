'use client';

import { motion, AnimatePresence } from 'framer-motion';
import TimerRing from './TimerRing';
import { formatScore } from '@/lib/scoring';

interface HUDProps {
    score: number;
    streak: number;
    questionIndex: number;
    totalQuestions: number;
    timeRemainingMs: number;
    totalTimeMs: number;
    onTimeout: () => void;
    lastPoints?: number | null;
}

export default function HUD({
    score,
    streak,
    questionIndex,
    totalQuestions,
    timeRemainingMs,
    totalTimeMs,
    onTimeout,
    lastPoints,
}: HUDProps) {
    return (
        <div className="flex items-center justify-between px-4 py-3">
            {/* Left: Score + Streak */}
            <div className="flex items-center gap-4">
                <div>
                    <div className="text-xs text-white/50 font-display uppercase tracking-wider">Score</div>
                    <motion.div
                        className="text-2xl font-display font-bold text-neon-blue"
                        key={score}
                        initial={{ scale: 1.3 }}
                        animate={{ scale: 1 }}
                        transition={{ type: 'spring', stiffness: 300 }}
                    >
                        {formatScore(score)}
                    </motion.div>
                </div>

                {/* Score pop animation */}
                <AnimatePresence>
                    {lastPoints && lastPoints > 0 && (
                        <motion.div
                            className="text-neon-green font-display font-bold text-lg"
                            initial={{ opacity: 1, y: 0, scale: 0.5 }}
                            animate={{ opacity: 0, y: -30, scale: 1.2 }}
                            exit={{ opacity: 0 }}
                            transition={{ duration: 1 }}
                            key={`points-${score}`}
                        >
                            +{lastPoints}
                        </motion.div>
                    )}
                </AnimatePresence>

                {/* Streak */}
                {streak > 1 && (
                    <motion.div
                        className="flex items-center gap-1 px-3 py-1 rounded-full bg-neon-orange/20 border border-neon-orange/40"
                        initial={{ scale: 0, rotate: -10 }}
                        animate={{ scale: 1, rotate: 0 }}
                        transition={{ type: 'spring' }}
                    >
                        <span className="text-lg">🔥</span>
                        <span className="font-display text-sm text-neon-orange font-bold">x{streak}</span>
                    </motion.div>
                )}
            </div>

            {/* Center: Timer */}
            <TimerRing
                totalMs={totalTimeMs}
                remainingMs={timeRemainingMs}
                onTimeout={onTimeout}
            />

            {/* Right: Question progress */}
            <div className="text-right">
                <div className="text-xs text-white/50 font-display uppercase tracking-wider">Question</div>
                <div className="text-2xl font-display font-bold text-white">
                    <span className="text-neon-purple">{questionIndex + 1}</span>
                    <span className="text-white/30 mx-1">/</span>
                    <span className="text-white/50">{totalQuestions}</span>
                </div>
            </div>
        </div>
    );
}
