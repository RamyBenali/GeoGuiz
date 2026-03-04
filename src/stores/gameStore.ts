import { create } from 'zustand';
import type { GameMode, GamePhase, GameQuestion, PlayerAnswer, ScoreBreakdown } from '@/types/game';
import { calculateScore } from '@/lib/scoring';

interface GameState {
    // Match info
    matchId: string | null;
    mode: GameMode;
    phase: GamePhase;

    // Questions
    questions: GameQuestion[];
    currentQuestionIndex: number;
    currentQuestion: GameQuestion | null;

    // Timing
    timeRemainingMs: number;
    questionStartTime: number;

    // Score
    score: number;
    streak: number;
    lastScoreBreakdown: ScoreBreakdown | null;

    // Answers
    answers: PlayerAnswer[];
    selectedAnswer: string | null;

    // Actions
    setMatch: (matchId: string, mode: GameMode, questions: GameQuestion[]) => void;
    startQuestion: () => void;
    selectAnswer: (answer: string) => void;
    submitAnswer: () => PlayerAnswer | null;
    nextQuestion: () => void;
    setTimeRemaining: (ms: number) => void;
    setPhase: (phase: GamePhase) => void;
    reset: () => void;
}

const initialState = {
    matchId: null,
    mode: 'flags' as GameMode,
    phase: 'idle' as GamePhase,
    questions: [],
    currentQuestionIndex: 0,
    currentQuestion: null,
    timeRemainingMs: 15000,
    questionStartTime: 0,
    score: 0,
    streak: 0,
    lastScoreBreakdown: null,
    answers: [],
    selectedAnswer: null,
};

export const useGameStore = create<GameState>((set, get) => ({
    ...initialState,

    setMatch: (matchId, mode, questions) =>
        set({
            matchId,
            mode,
            questions,
            phase: 'countdown',
            currentQuestionIndex: 0,
            currentQuestion: questions[0] || null,
            score: 0,
            streak: 0,
            answers: [],
        }),

    startQuestion: () =>
        set({
            phase: 'question',
            questionStartTime: Date.now(),
            timeRemainingMs: 15000,
            selectedAnswer: null,
        }),

    selectAnswer: (answer) => set({ selectedAnswer: answer }),

    submitAnswer: () => {
        const state = get();
        const { currentQuestion, selectedAnswer, questionStartTime, streak } = state;

        if (!currentQuestion) return null;

        const timeMs = Date.now() - questionStartTime;
        const answer = selectedAnswer || '';
        const isCorrect = answer === currentQuestion.answer;
        const newStreak = isCorrect ? streak + 1 : 0;
        const breakdown = calculateScore(isCorrect, timeMs, newStreak);

        const playerAnswer: PlayerAnswer = {
            questionId: currentQuestion.id,
            answer,
            isCorrect,
            timeMs,
            pointsEarned: breakdown.totalPoints,
        };

        set({
            phase: 'feedback',
            streak: newStreak,
            score: state.score + breakdown.totalPoints,
            lastScoreBreakdown: breakdown,
            answers: [...state.answers, playerAnswer],
        });

        return playerAnswer;
    },

    nextQuestion: () => {
        const state = get();
        const nextIndex = state.currentQuestionIndex + 1;

        if (nextIndex >= state.questions.length) {
            set({ phase: 'results' });
        } else {
            set({
                currentQuestionIndex: nextIndex,
                currentQuestion: state.questions[nextIndex],
                phase: 'question',
                questionStartTime: Date.now(),
                timeRemainingMs: 15000,
                selectedAnswer: null,
            });
        }
    },

    setTimeRemaining: (ms) => set({ timeRemainingMs: ms }),

    setPhase: (phase) => set({ phase }),

    reset: () => set(initialState),
}));
