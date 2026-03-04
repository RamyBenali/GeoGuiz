'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import { createClient } from '@/lib/supabase/client';
import { useAuthStore } from '@/stores/authStore';
import ArcadeButton from '@/components/ui/ArcadeButton';
import NeonPanel from '@/components/ui/NeonPanel';
import { AVATAR_COLORS } from '@/types/game';

export default function ProfilePage() {
    const router = useRouter();
    const { profile, user, setProfile, reset: resetAuth } = useAuthStore();
    const [editing, setEditing] = useState(false);
    const [username, setUsername] = useState(profile?.username || '');
    const [avatarColor, setAvatarColor] = useState<(typeof AVATAR_COLORS)[number]>((profile?.avatar_color as (typeof AVATAR_COLORS)[number]) || AVATAR_COLORS[6]);
    const [saving, setSaving] = useState(false);

    const supabase = createClient();

    const handleSave = async () => {
        if (!user) return;
        setSaving(true);

        const { data, error } = await supabase
            .from('profiles')
            .update({ username, avatar_color: avatarColor })
            .eq('id', user.id)
            .select()
            .single();

        if (!error && data) {
            setProfile(data);
            setEditing(false);
        }
        setSaving(false);
    };

    const handleLogout = async () => {
        await supabase.auth.signOut();
        resetAuth();
        router.push('/');
    };

    if (!user || !profile) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                <NeonPanel color="blue" className="text-center">
                    <p className="text-white/60 font-display mb-4">Not logged in</p>
                    <ArcadeButton variant="primary" onClick={() => router.push('/auth')}>
                        Login
                    </ArcadeButton>
                </NeonPanel>
            </div>
        );
    }

    return (
        <div className="min-h-[calc(100vh-3.5rem)] flex flex-col items-center justify-center px-4 py-12">
            <motion.div
                className="max-w-md w-full"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
            >
                <NeonPanel color="purple">
                    <div className="text-center">
                        {/* Avatar */}
                        <motion.div
                            className="w-24 h-24 rounded-full mx-auto mb-4 flex items-center justify-center text-white text-4xl font-display font-bold border-4 border-white/10"
                            style={{ backgroundColor: editing ? avatarColor : profile.avatar_color }}
                            whileHover={{ scale: 1.1 }}
                        >
                            {(editing ? username : profile.username)?.[0]?.toUpperCase() || '?'}
                        </motion.div>

                        {editing ? (
                            <div className="space-y-4">
                                {/* Username edit */}
                                <div>
                                    <label className="block text-xs font-display text-white/50 uppercase tracking-wider mb-2">
                                        Username
                                    </label>
                                    <input
                                        type="text"
                                        value={username}
                                        onChange={(e) => setUsername(e.target.value)}
                                        maxLength={20}
                                        className="w-full bg-arcade-bg border-2 border-white/10 rounded-lg px-4 py-3 text-white font-body text-center focus:border-neon-purple/60 focus:outline-none transition-colors"
                                    />
                                </div>

                                {/* Color picker */}
                                <div>
                                    <label className="block text-xs font-display text-white/50 uppercase tracking-wider mb-2">
                                        Avatar Color
                                    </label>
                                    <div className="flex flex-wrap gap-2 justify-center">
                                        {AVATAR_COLORS.map((color) => (
                                            <motion.button
                                                key={color}
                                                className={`w-8 h-8 rounded-full border-2 transition-all cursor-pointer ${avatarColor === color ? 'border-white scale-110' : 'border-transparent'
                                                    }`}
                                                style={{ backgroundColor: color }}
                                                onClick={() => setAvatarColor(color)}
                                                whileHover={{ scale: 1.2 }}
                                                whileTap={{ scale: 0.9 }}
                                            />
                                        ))}
                                    </div>
                                </div>

                                <div className="flex gap-2">
                                    <ArcadeButton
                                        variant="success"
                                        size="md"
                                        fullWidth
                                        onClick={handleSave}
                                        disabled={saving}
                                    >
                                        {saving ? 'Saving...' : '✓ Save'}
                                    </ArcadeButton>
                                    <ArcadeButton
                                        variant="ghost"
                                        size="md"
                                        onClick={() => {
                                            setEditing(false);
                                            setUsername(profile.username);
                                            setAvatarColor(profile.avatar_color as (typeof AVATAR_COLORS)[number]);
                                        }}
                                    >
                                        Cancel
                                    </ArcadeButton>
                                </div>
                            </div>
                        ) : (
                            <>
                                <h2 className="font-display text-2xl font-bold text-white mb-1">
                                    {profile.username}
                                </h2>
                                <p className="text-white/30 text-sm font-mono mb-6">{user.email}</p>

                                {/* Stats */}
                                <div className="grid grid-cols-2 gap-4 mb-6">
                                    <div className="p-3 rounded-lg bg-arcade-bg">
                                        <div className="text-xl font-display font-bold text-neon-blue">
                                            {(profile.total_score || 0).toLocaleString()}
                                        </div>
                                        <div className="text-xs text-white/30 font-display uppercase">Total Score</div>
                                    </div>
                                    <div className="p-3 rounded-lg bg-arcade-bg">
                                        <div className="text-xl font-display font-bold text-neon-purple">
                                            {profile.games_played || 0}
                                        </div>
                                        <div className="text-xs text-white/30 font-display uppercase">Games Played</div>
                                    </div>
                                </div>

                                <div className="flex flex-col gap-2">
                                    <ArcadeButton variant="secondary" size="md" fullWidth onClick={() => setEditing(true)}>
                                        ✏️ Edit Profile
                                    </ArcadeButton>
                                    <ArcadeButton variant="danger" size="md" fullWidth onClick={handleLogout}>
                                        Logout
                                    </ArcadeButton>
                                </div>
                            </>
                        )}
                    </div>
                </NeonPanel>
            </motion.div>
        </div>
    );
}
