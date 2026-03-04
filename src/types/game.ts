// Game-specific types for state management and UI

export type GameMode = 'flags' | 'capitals' | 'map_pin';

export type GamePhase = 'idle' | 'countdown' | 'question' | 'feedback' | 'results';

export interface GameQuestion {
    id: string;
    type: GameMode;
    prompt: string;
    choices: string[];
    answer: string;
    imageUrl?: string;
}

export interface PlayerAnswer {
    questionId: string;
    answer: string;
    isCorrect: boolean;
    timeMs: number;
    pointsEarned: number;
}

export interface ScoreBreakdown {
    basePoints: number;
    speedBonus: number;
    streakMultiplier: number;
    totalPoints: number;
}

export interface MatchResult {
    userId: string;
    username: string;
    avatarColor: string;
    score: number;
    accuracy: number;
    avgTimeMs: number;
    rank: number;
}

export interface LeaderboardEntry {
    rank: number;
    userId: string;
    username: string;
    avatarColor: string;
    totalScore: number;
    gamesPlayed: number;
}

export const AVATAR_COLORS = [
    '#ef4444', // red
    '#f97316', // orange
    '#facc15', // yellow
    '#22c55e', // green
    '#06b6d4', // cyan
    '#3b82f6', // blue
    '#6366f1', // indigo
    '#a855f7', // purple
    '#ec4899', // pink
    '#f43f5e', // rose
] as const;

export const GAME_CONFIG = {
    QUESTIONS_PER_MATCH: 10,
    TIME_PER_QUESTION_MS: 15000,
    BASE_POINTS: 100,
    MAX_SPEED_BONUS: 50,
    STREAK_MULTIPLIERS: [1, 1, 1.5, 2, 2.5, 3] as const,
    MAX_PLAYERS_PER_ROOM: 8,
    ROOM_CODE_LENGTH: 6,
} as const;
