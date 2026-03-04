'use client';

import { motion, type HTMLMotionProps } from 'framer-motion';
import { type ReactNode } from 'react';

interface ArcadeButtonProps extends Omit<HTMLMotionProps<'button'>, 'children'> {
    children: ReactNode;
    variant?: 'primary' | 'secondary' | 'danger' | 'success' | 'ghost';
    size?: 'sm' | 'md' | 'lg' | 'xl';
    glow?: boolean;
    fullWidth?: boolean;
    disabled?: boolean;
}

const variantStyles = {
    primary:
        'bg-gradient-to-b from-neon-blue/20 to-neon-blue/5 border-neon-blue/60 text-neon-blue hover:border-neon-blue hover:shadow-neon',
    secondary:
        'bg-gradient-to-b from-neon-purple/20 to-neon-purple/5 border-neon-purple/60 text-neon-purple hover:border-neon-purple hover:shadow-neon-purple',
    danger:
        'bg-gradient-to-b from-neon-red/20 to-neon-red/5 border-neon-red/60 text-neon-red hover:border-neon-red hover:shadow-neon-red',
    success:
        'bg-gradient-to-b from-neon-green/20 to-neon-green/5 border-neon-green/60 text-neon-green hover:border-neon-green hover:shadow-neon-green',
    ghost:
        'bg-transparent border-white/20 text-white/70 hover:border-white/40 hover:text-white',
};

const sizeStyles = {
    sm: 'px-4 py-2 text-xs',
    md: 'px-6 py-3 text-sm',
    lg: 'px-8 py-4 text-base',
    xl: 'px-10 py-5 text-lg',
};

export default function ArcadeButton({
    children,
    variant = 'primary',
    size = 'md',
    glow = true,
    fullWidth = false,
    disabled = false,
    className = '',
    ...props
}: ArcadeButtonProps) {
    return (
        <motion.button
            className={`
        relative overflow-hidden rounded-lg border-2 font-display font-bold uppercase tracking-wider
        transition-all duration-300 cursor-pointer
        ${variantStyles[variant]}
        ${sizeStyles[size]}
        ${fullWidth ? 'w-full' : ''}
        ${disabled ? 'opacity-40 cursor-not-allowed' : ''}
        ${className}
      `}
            whileHover={disabled ? undefined : { scale: 1.03, y: -2 }}
            whileTap={disabled ? undefined : { scale: 0.97 }}
            disabled={disabled}
            {...props}
        >
            {/* Shine effect */}
            {glow && !disabled && (
                <motion.div
                    className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent"
                    initial={{ x: '-100%' }}
                    whileHover={{ x: '100%' }}
                    transition={{ duration: 0.6 }}
                />
            )}
            <span className="relative z-10">{children}</span>
        </motion.button>
    );
}
