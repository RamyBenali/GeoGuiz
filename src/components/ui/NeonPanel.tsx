'use client';

import { motion } from 'framer-motion';
import { type ReactNode } from 'react';

interface NeonPanelProps {
    children: ReactNode;
    color?: 'blue' | 'purple' | 'green' | 'red' | 'yellow';
    className?: string;
    animate?: boolean;
}

const colorMap = {
    blue: 'border-neon-blue/30 shadow-[0_0_15px_rgba(0,212,255,0.1)]',
    purple: 'border-neon-purple/30 shadow-[0_0_15px_rgba(168,85,247,0.1)]',
    green: 'border-neon-green/30 shadow-[0_0_15px_rgba(34,197,94,0.1)]',
    red: 'border-neon-red/30 shadow-[0_0_15px_rgba(239,68,68,0.1)]',
    yellow: 'border-neon-yellow/30 shadow-[0_0_15px_rgba(250,204,21,0.1)]',
};

export default function NeonPanel({
    children,
    color = 'blue',
    className = '',
    animate = true,
}: NeonPanelProps) {
    const Component = animate ? motion.div : 'div';
    const animateProps = animate
        ? {
            initial: { opacity: 0, y: 20 },
            animate: { opacity: 1, y: 0 },
            transition: { duration: 0.4, ease: 'easeOut' },
        }
        : {};

    return (
        <Component
            className={`
        relative rounded-xl border bg-arcade-surface/80 backdrop-blur-md p-6
        ${colorMap[color]}
        ${className}
      `}
            {...animateProps}
        >
            {/* Corner accents */}
            <div className="absolute top-0 left-0 w-4 h-4 border-t-2 border-l-2 border-current rounded-tl-xl opacity-50" />
            <div className="absolute top-0 right-0 w-4 h-4 border-t-2 border-r-2 border-current rounded-tr-xl opacity-50" />
            <div className="absolute bottom-0 left-0 w-4 h-4 border-b-2 border-l-2 border-current rounded-bl-xl opacity-50" />
            <div className="absolute bottom-0 right-0 w-4 h-4 border-b-2 border-r-2 border-current rounded-br-xl opacity-50" />
            {children}
        </Component>
    );
}
