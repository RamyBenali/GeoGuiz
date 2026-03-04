'use client';

import { useEffect, useRef, useCallback, useState } from 'react';
import { useParams, useRouter, useSearchParams } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { useGameStore } from '@/stores/gameStore';
import { useAuthStore } from '@/stores/authStore';
import { createClient } from '@/lib/supabase/client';
import { fetchQuestions } from '@/lib/questions';
import { GAME_CONFIG, type GameMode } from '@/types/game';
import HUD from '@/components/ui/HUD';
import NeonPanel from '@/components/ui/NeonPanel';
import QuestionCard from '@/components/game/QuestionCard';
import ArcadeButton from '@/components/ui/ArcadeButton';

export default function MatchPage() {
    const params = useParams();
    const searchParams = useSearchParams();
    const router = useRouter();
    const matchId = params.id as string;
    const isCasual = matchId === 'casual';
    const mode = (searchParams.get('mode') as GameMode) || 'flags';

    const {
        phase,
        questions,
        currentQuestion,
        currentQuestionIndex,
        score,
        streak,
        timeRemainingMs,
        selectedAnswer,
        lastScoreBreakdown,
        setMatch,
        startQuestion,
        selectAnswer,
        submitAnswer,
        nextQuestion,
        setTimeRemaining,
        setPhase,
        reset,
    } = useGameStore();

    const { user } = useAuthStore();
    const timerRef = useRef<NodeJS.Timeout | null>(null);
    const [countdown, setCountdown] = useState(3);
    const [isInitialized, setIsInitialized] = useState(false);

    // Initialize match
    useEffect(() => {
        const init = async () => {
            try {
                const gameQuestions = await fetchQuestions(mode, GAME_CONFIG.QUESTIONS_PER_MATCH);
                setMatch(isCasual ? 'casual' : matchId, mode, gameQuestions);
                setIsInitialized(true);
            } catch (err) {
                console.error('Failed to load questions:', err);
                // Fallback: generate dummy questions for testing
                const dummyQuestions = generateFallbackQuestions(mode);
                setMatch(isCasual ? 'casual' : matchId, mode, dummyQuestions);
                setIsInitialized(true);
            }
        };

        init();
        return () => reset();
    }, [matchId, mode, isCasual]);

    // Countdown phase
    useEffect(() => {
        if (phase !== 'countdown' || !isInitialized) return;

        setCountdown(3);
        const interval = setInterval(() => {
            setCountdown((prev) => {
                if (prev <= 1) {
                    clearInterval(interval);
                    startQuestion();
                    return 0;
                }
                return prev - 1;
            });
        }, 1000);

        return () => clearInterval(interval);
    }, [phase, isInitialized, startQuestion]);

    // Timer during question phase
    useEffect(() => {
        if (phase !== 'question') {
            if (timerRef.current) clearInterval(timerRef.current);
            return;
        }

        timerRef.current = setInterval(() => {
            setTimeRemaining(Math.max(0, timeRemainingMs - 100));
        }, 100);

        return () => {
            if (timerRef.current) clearInterval(timerRef.current);
        };
    }, [phase, timeRemainingMs, setTimeRemaining]);

    // Auto-submit when timer runs out
    useEffect(() => {
        if (phase === 'question' && timeRemainingMs <= 0) {
            handleSubmitAnswer();
        }
    }, [timeRemainingMs, phase]);

    const handleSubmitAnswer = useCallback(() => {
        const answer = submitAnswer();
        if (!answer) return;

        // Save to DB if not casual
        if (!isCasual && user) {
            const supabase = createClient();
            // Fire and forget
            supabase.from('round_answers').insert({
                round_id: currentQuestion?.id || '',
                user_id: user.id,
                answer: answer.answer,
                is_correct: answer.isCorrect,
                time_ms: answer.timeMs,
            }).then(() => { });
        }

        // Auto-advance after feedback
        setTimeout(() => {
            nextQuestion();
        }, 2000);
    }, [submitAnswer, nextQuestion, isCasual, user, currentQuestion]);

    const handleSelectAnswer = (answer: string) => {
        if (phase !== 'question') return;
        selectAnswer(answer);
        // Auto-submit after a brief delay
        setTimeout(() => {
            handleSubmitAnswer();
        }, 300);
    };

    const handleTimeout = () => {
        if (phase === 'question') {
            handleSubmitAnswer();
        }
    };

    // Results phase - redirect
    useEffect(() => {
        if (phase === 'results') {
            if (isCasual) {
                router.push(`/match/casual/results?mode=${mode}&score=${score}`);
            } else {
                router.push(`/match/${matchId}/results`);
            }
        }
    }, [phase, isCasual, matchId, mode, score, router]);

    // Loading state
    if (!isInitialized || phase === 'idle') {
        return (
            <div className="min-h-screen flex items-center justify-center">
                <motion.div
                    className="text-neon-blue font-display text-xl"
                    animate={{ opacity: [0.5, 1, 0.5] }}
                    transition={{ repeat: Infinity, duration: 1.5 }}
                >
                    Loading match...
                </motion.div>
            </div>
        );
    }

    // Countdown
    if (phase === 'countdown') {
        return (
            <div className="min-h-screen flex items-center justify-center">
                <AnimatePresence mode="wait">
                    <motion.div
                        key={countdown}
                        className="text-8xl font-display font-black text-neon-blue"
                        initial={{ scale: 2, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        exit={{ scale: 0.5, opacity: 0 }}
                        transition={{ duration: 0.5 }}
                        style={{ textShadow: '0 0 40px rgba(0,212,255,0.5)' }}
                    >
                        {countdown > 0 ? countdown : 'GO!'}
                    </motion.div>
                </AnimatePresence>
            </div>
        );
    }

    return (
        <div className="min-h-screen flex flex-col">
            {/* HUD */}
            <NeonPanel color="blue" className="mx-4 mt-4 py-2 px-4" animate={false}>
                <HUD
                    score={score}
                    streak={streak}
                    questionIndex={currentQuestionIndex}
                    totalQuestions={questions.length}
                    timeRemainingMs={timeRemainingMs}
                    totalTimeMs={GAME_CONFIG.TIME_PER_QUESTION_MS}
                    onTimeout={handleTimeout}
                    lastPoints={lastScoreBreakdown?.totalPoints}
                />
            </NeonPanel>

            {/* Question area */}
            <div className="flex-1 flex items-center justify-center px-4 py-8">
                <AnimatePresence mode="wait">
                    {currentQuestion && (
                        <QuestionCard
                            key={currentQuestion.id}
                            question={currentQuestion}
                            selectedAnswer={selectedAnswer}
                            correctAnswer={phase === 'feedback' ? currentQuestion.answer : null}
                            onSelectAnswer={handleSelectAnswer}
                            disabled={phase !== 'question'}
                        />
                    )}
                </AnimatePresence>
            </div>
        </div>
    );
}

// Fallback questions for testing without Supabase
function generateFallbackQuestions(mode: GameMode) {
    const flagQuestions = [
        { id: '1', type: 'flags' as const, prompt: '🇫🇷', choices: ['France', 'Italy', 'Belgium', 'Romania'], answer: 'France' },
        { id: '2', type: 'flags' as const, prompt: '🇯🇵', choices: ['China', 'Japan', 'South Korea', 'Taiwan'], answer: 'Japan' },
        { id: '3', type: 'flags' as const, prompt: '🇧🇷', choices: ['Portugal', 'Brazil', 'Argentina', 'Colombia'], answer: 'Brazil' },
        { id: '4', type: 'flags' as const, prompt: '🇩🇪', choices: ['Germany', 'Belgium', 'Austria', 'Netherlands'], answer: 'Germany' },
        { id: '5', type: 'flags' as const, prompt: '🇬🇧', choices: ['United Kingdom', 'Australia', 'New Zealand', 'Iceland'], answer: 'United Kingdom' },
        { id: '6', type: 'flags' as const, prompt: '🇮🇹', choices: ['Italy', 'Mexico', 'Ireland', 'Hungary'], answer: 'Italy' },
        { id: '7', type: 'flags' as const, prompt: '🇪🇸', choices: ['Spain', 'Portugal', 'Mexico', 'Chile'], answer: 'Spain' },
        { id: '8', type: 'flags' as const, prompt: '🇨🇦', choices: ['Canada', 'Switzerland', 'Peru', 'Denmark'], answer: 'Canada' },
        { id: '9', type: 'flags' as const, prompt: '🇦🇺', choices: ['Australia', 'New Zealand', 'United Kingdom', 'Fiji'], answer: 'Australia' },
        { id: '10', type: 'flags' as const, prompt: '🇰🇷', choices: ['South Korea', 'North Korea', 'Japan', 'Laos'], answer: 'South Korea' },
    ];

    const capitalQuestions = [
        { id: '1', type: 'capitals' as const, prompt: 'What is the capital of France?', choices: ['Paris', 'Lyon', 'Marseille', 'Nice'], answer: 'Paris' },
        { id: '2', type: 'capitals' as const, prompt: 'What is the capital of Japan?', choices: ['Tokyo', 'Osaka', 'Kyoto', 'Yokohama'], answer: 'Tokyo' },
        { id: '3', type: 'capitals' as const, prompt: 'What is the capital of Brazil?', choices: ['Brasília', 'São Paulo', 'Rio de Janeiro', 'Salvador'], answer: 'Brasília' },
        { id: '4', type: 'capitals' as const, prompt: 'What is the capital of Germany?', choices: ['Berlin', 'Munich', 'Frankfurt', 'Hamburg'], answer: 'Berlin' },
        { id: '5', type: 'capitals' as const, prompt: 'What is the capital of Australia?', choices: ['Canberra', 'Sydney', 'Melbourne', 'Brisbane'], answer: 'Canberra' },
        { id: '6', type: 'capitals' as const, prompt: 'What is the capital of Canada?', choices: ['Ottawa', 'Toronto', 'Vancouver', 'Montreal'], answer: 'Ottawa' },
        { id: '7', type: 'capitals' as const, prompt: 'What is the capital of Italy?', choices: ['Rome', 'Milan', 'Naples', 'Florence'], answer: 'Rome' },
        { id: '8', type: 'capitals' as const, prompt: 'What is the capital of Spain?', choices: ['Madrid', 'Barcelona', 'Seville', 'Valencia'], answer: 'Madrid' },
        { id: '9', type: 'capitals' as const, prompt: 'What is the capital of Egypt?', choices: ['Cairo', 'Alexandria', 'Luxor', 'Giza'], answer: 'Cairo' },
        { id: '10', type: 'capitals' as const, prompt: 'What is the capital of Turkey?', choices: ['Ankara', 'Istanbul', 'Izmir', 'Antalya'], answer: 'Ankara' },
    ];

    return mode === 'capitals' ? capitalQuestions : flagQuestions;
}
