'use client';

import { motion } from 'framer-motion';
import type { RoomPlayer } from '@/types/database';

interface LobbySlotsProps {
    players: RoomPlayer[];
    maxPlayers?: number;
    currentUserId?: string;
}

export default function LobbySlots({
    players,
    maxPlayers = 8,
    currentUserId,
}: LobbySlotsProps) {
    const emptySlots = Math.max(0, maxPlayers - players.length);

    return (
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {players.map((player, index) => (
                <motion.div
                    key={player.user_id}
                    className={`
            relative rounded-xl border-2 p-4 text-center transition-all
            ${player.is_ready
                            ? 'border-neon-green/60 bg-neon-green/5 shadow-neon-green'
                            : 'border-neon-blue/30 bg-arcade-surface/60'}
            ${player.user_id === currentUserId ? 'ring-2 ring-neon-purple/50' : ''}
          `}
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: index * 0.1, type: 'spring' }}
                >
                    {/* Avatar */}
                    <div
                        className="w-12 h-12 rounded-full mx-auto mb-2 flex items-center justify-center text-white font-display font-bold text-lg"
                        style={{ backgroundColor: player.profile?.avatar_color || '#6366f1' }}
                    >
                        {(player.profile?.username?.[0] || '?').toUpperCase()}
                    </div>

                    {/* Username */}
                    <div className="font-display text-sm text-white truncate">
                        {player.profile?.username || 'Player'}
                    </div>

                    {/* Ready badge */}
                    <motion.div
                        className={`
              mt-2 text-xs font-display uppercase tracking-wider
              ${player.is_ready ? 'text-neon-green' : 'text-white/30'}
            `}
                        animate={player.is_ready ? { scale: [1, 1.1, 1] } : undefined}
                        transition={player.is_ready ? { repeat: Infinity, duration: 1.5 } : undefined}
                    >
                        {player.is_ready ? '● READY' : '○ Waiting'}
                    </motion.div>

                    {/* "You" indicator */}
                    {player.user_id === currentUserId && (
                        <div className="absolute -top-2 -right-2 bg-neon-purple text-white text-[10px] font-bold px-2 py-0.5 rounded-full">
                            YOU
                        </div>
                    )}
                </motion.div>
            ))}

            {/* Empty slots */}
            {Array.from({ length: emptySlots }).map((_, i) => (
                <motion.div
                    key={`empty-${i}`}
                    className="rounded-xl border-2 border-dashed border-white/10 p-4 text-center"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 0.5 }}
                    transition={{ delay: (players.length + i) * 0.1 }}
                >
                    <div className="w-12 h-12 rounded-full mx-auto mb-2 bg-white/5 flex items-center justify-center">
                        <span className="text-white/20 text-2xl">+</span>
                    </div>
                    <div className="font-display text-xs text-white/20">Open Slot</div>
                </motion.div>
            ))}
        </div>
    );
}
