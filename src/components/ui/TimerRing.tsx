'use client';

import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

interface TimerRingProps {
    totalMs: number;
    remainingMs: number;
    size?: number;
    strokeWidth?: number;
    onTimeout?: () => void;
}

export default function TimerRing({
    totalMs,
    remainingMs,
    size = 80,
    strokeWidth = 4,
    onTimeout,
}: TimerRingProps) {
    const radius = (size - strokeWidth) / 2;
    const circumference = 2 * Math.PI * radius;
    const progress = remainingMs / totalMs;
    const offset = circumference * (1 - progress);

    const seconds = Math.ceil(remainingMs / 1000);
    const isUrgent = seconds <= 5;

    useEffect(() => {
        if (remainingMs <= 0 && onTimeout) {
            onTimeout();
        }
    }, [remainingMs, onTimeout]);

    const color = isUrgent ? '#ef4444' : seconds <= 10 ? '#facc15' : '#00d4ff';

    return (
        <div className="relative" style={{ width: size, height: size }}>
            <svg
                width={size}
                height={size}
                viewBox={`0 0 ${size} ${size}`}
                className="transform -rotate-90"
            >
                {/* Background circle */}
                <circle
                    cx={size / 2}
                    cy={size / 2}
                    r={radius}
                    fill="none"
                    stroke="rgba(255,255,255,0.1)"
                    strokeWidth={strokeWidth}
                />
                {/* Progress circle */}
                <motion.circle
                    cx={size / 2}
                    cy={size / 2}
                    r={radius}
                    fill="none"
                    stroke={color}
                    strokeWidth={strokeWidth}
                    strokeLinecap="round"
                    strokeDasharray={circumference}
                    strokeDashoffset={offset}
                    style={{
                        filter: `drop-shadow(0 0 6px ${color})`,
                    }}
                />
            </svg>
            {/* Timer text */}
            <motion.div
                className="absolute inset-0 flex items-center justify-center font-display font-bold"
                style={{ color }}
                animate={isUrgent ? { scale: [1, 1.1, 1] } : undefined}
                transition={isUrgent ? { repeat: Infinity, duration: 0.5 } : undefined}
            >
                <span className="text-xl">{seconds}</span>
            </motion.div>
        </div>
    );
}
