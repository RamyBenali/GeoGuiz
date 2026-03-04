'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import { createClient } from '@/lib/supabase/client';
import ArcadeButton from '@/components/ui/ArcadeButton';
import NeonPanel from '@/components/ui/NeonPanel';
import { AVATAR_COLORS } from '@/types/game';

type AuthMode = 'login' | 'register';

export default function AuthPage() {
    const router = useRouter();
    const [mode, setMode] = useState<AuthMode>('login');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');

    // Registration only
    const [username, setUsername] = useState('');
    const [selectedColor, setSelectedColor] = useState<(typeof AVATAR_COLORS)[number]>(AVATAR_COLORS[6]);

    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);
    const [magicLinkSent, setMagicLinkSent] = useState(false);

    const supabase = createClient();

    const handleEmailLogin = async () => {
        if (!email || !password) {
            setError('Please enter both email and password');
            return;
        }

        if (loading) return;
        setLoading(true);
        setError('');

        try {
            const { data, error } = await supabase.auth.signInWithPassword({
                email: email.trim(),
                password,
            });

            if (error) {
                setError(error.message);
                setLoading(false);
                return;
            }

            console.log('Login successful, routing to home', data);
            router.refresh();
            router.push('/home');
        } catch (err: any) {
            console.error('Login exception:', err);
            setError('An unexpected error occurred during login.');
            setLoading(false);
        }
    };

    const handleRegister = async () => {
        if (!email || !password) {
            setError('Please enter both email and password');
            return;
        }
        if (password.length < 6) {
            setError('Password must be at least 6 characters');
            return;
        }

        if (loading) return;
        setLoading(true);
        setError('');

        try {
            const { data, error } = await supabase.auth.signUp({
                email: email.trim(),
                password,
                options: {
                    data: {
                        username: username.trim() || email.split('@')[0],
                        avatar_color: selectedColor
                    }
                }
            });

            if (error) {
                setError(error.message);
                setLoading(false);
                return;
            }

            if (data.user && data.user.identities && data.user.identities.length === 0) {
                setError('This email is already taken. Please log in.');
                setLoading(false);
                return;
            }

            if (!data.session) {
                // Email confirmation required!
                setMagicLinkSent(true); // Re-use the magic link success screen for confirmation msg
                setLoading(false);
                return;
            }

            console.log('Registration successful, routing to home', data);
            router.refresh();
            router.push('/home');
        } catch (err: any) {
            console.error('Registration exception:', err);
            setError('An unexpected error occurred during registration.');
            setLoading(false);
        }
    };

    const handleMagicLink = async () => {
        if (!email) {
            setError('Please enter your email');
            return;
        }

        if (loading) return;
        setLoading(true);
        setError('');

        try {
            const { error } = await supabase.auth.signInWithOtp({
                email: email.trim(),
                options: {
                    emailRedirectTo: `${window.location.origin}/home`,
                },
            });

            if (error) {
                setError(error.message);
                setLoading(false);
                return;
            }

            setMagicLinkSent(true);
            setLoading(false);
        } catch (err: any) {
            console.error('Magic link exception:', err);
            setError('An unexpected error occurred while sending the magic link.');
            setLoading(false);
        }
    };

    if (magicLinkSent) {
        return (
            <div className="min-h-screen flex items-center justify-center px-4">
                <NeonPanel color="green" className="max-w-md w-full text-center">
                    <div className="text-5xl mb-4">📧</div>
                    <h2 className="font-display text-xl font-bold text-white mb-2">Check Your Email</h2>
                    <p className="text-white/60 mb-6">
                        We sent a confirmation link to <span className="text-neon-blue">{email}</span>. You need to click it before you can log in!
                    </p>
                    <ArcadeButton variant="ghost" onClick={() => { setMagicLinkSent(false); setMode('login'); }}>
                        Back to Login
                    </ArcadeButton>
                </NeonPanel>
            </div>
        );
    }

    return (
        <div className="min-h-screen flex items-center justify-center px-4 py-8">
            <NeonPanel color={mode === 'login' ? 'blue' : 'purple'} className="max-w-md w-full">
                <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
                    {/* Logo */}
                    <div className="text-center mb-8">
                        <div className="text-4xl mb-2">🌍</div>
                        <h1 className="font-display text-2xl font-bold bg-gradient-to-r from-neon-blue to-neon-purple bg-clip-text text-transparent">
                            GeoGuiz
                        </h1>
                    </div>

                    {/* Tabs */}
                    <div className="flex mb-6 bg-arcade-bg rounded-lg p-1">
                        <button
                            className={`flex-1 py-2 rounded-md text-sm font-display transition-all cursor-pointer ${mode === 'login'
                                ? 'bg-neon-blue/10 text-neon-blue'
                                : 'text-white/40 hover:text-white/60'
                                }`}
                            onClick={() => { setMode('login'); setError(''); }}
                        >
                            Login
                        </button>
                        <button
                            className={`flex-1 py-2 rounded-md text-sm font-display transition-all cursor-pointer ${mode === 'register'
                                ? 'bg-neon-purple/10 text-neon-purple'
                                : 'text-white/40 hover:text-white/60'
                                }`}
                            onClick={() => { setMode('register'); setError(''); }}
                        >
                            Register
                        </button>
                    </div>

                    {/* Form */}
                    <div className="space-y-4">
                        <div>
                            <label className="block text-xs font-display text-white/50 uppercase tracking-wider mb-2">
                                Email
                            </label>
                            <input
                                type="email"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                placeholder="your@email.com"
                                className={`w-full bg-arcade-bg border-2 border-white/10 rounded-lg px-4 py-3 text-white font-body focus:outline-none transition-colors ${mode === 'login' ? 'focus:border-neon-blue/60' : 'focus:border-neon-purple/60'}`}
                            />
                        </div>

                        <div>
                            <label className="block text-xs font-display text-white/50 uppercase tracking-wider mb-2">
                                Password
                            </label>
                            <input
                                type="password"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                placeholder="••••••••"
                                className={`w-full bg-arcade-bg border-2 border-white/10 rounded-lg px-4 py-3 text-white font-body focus:outline-none transition-colors ${mode === 'login' ? 'focus:border-neon-blue/60' : 'focus:border-neon-purple/60'}`}
                            />
                        </div>

                        {mode === 'register' && (
                            <motion.div
                                initial={{ opacity: 0, height: 0 }}
                                animate={{ opacity: 1, height: 'auto' }}
                                className="space-y-4 pt-4 border-t border-white/10"
                            >
                                <div>
                                    <label className="block text-xs font-display text-white/50 uppercase tracking-wider mb-2">
                                        Username (Optional)
                                    </label>
                                    <input
                                        type="text"
                                        value={username}
                                        onChange={(e) => setUsername(e.target.value)}
                                        placeholder="Enter username..."
                                        maxLength={20}
                                        className="w-full bg-arcade-bg border-2 border-white/10 rounded-lg px-4 py-3 text-white font-body focus:border-neon-purple/60 focus:outline-none transition-colors"
                                    />
                                </div>

                                <div>
                                    <label className="block text-xs font-display text-white/50 uppercase tracking-wider mb-2">
                                        Choose Avatar Color
                                    </label>
                                    <div className="flex flex-wrap gap-2">
                                        {AVATAR_COLORS.map((color) => (
                                            <button
                                                key={color}
                                                className={`w-8 h-8 rounded-full border-2 transition-all cursor-pointer ${selectedColor === color ? 'border-white scale-110' : 'border-transparent'
                                                    }`}
                                                style={{ backgroundColor: color }}
                                                onClick={() => setSelectedColor(color)}
                                            />
                                        ))}
                                    </div>
                                </div>
                            </motion.div>
                        )}

                        {error && (
                            <p className="text-neon-red text-sm text-center">{error}</p>
                        )}

                        <ArcadeButton
                            variant={mode === 'login' ? 'primary' : 'secondary'}
                            size="lg"
                            fullWidth
                            onClick={mode === 'login' ? handleEmailLogin : handleRegister}
                            disabled={loading}
                        >
                            {loading
                                ? 'Loading...'
                                : mode === 'login'
                                    ? '⚡ Login'
                                    : '🚀 Create Account'}
                        </ArcadeButton>

                        <div className="relative my-4">
                            <div className="absolute inset-0 flex items-center">
                                <div className="w-full border-t border-white/10" />
                            </div>
                            <div className="relative flex justify-center text-xs">
                                <span className="bg-arcade-surface px-3 text-white/30 font-display">OR</span>
                            </div>
                        </div>

                        <ArcadeButton
                            variant="ghost"
                            size="md"
                            fullWidth
                            onClick={handleMagicLink}
                            disabled={loading || !email}
                        >
                            ✉️ Send Magic Link
                        </ArcadeButton>
                    </div>
                </motion.div>
            </NeonPanel>
        </div>
    );
}
