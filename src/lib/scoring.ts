import { GAME_CONFIG, type ScoreBreakdown } from '@/types/game';

/**
 * Calculate score for a single answer
 * - Base: 100 points for correct answer
 * - Speed bonus: up to 50 extra points based on response time
 * - Streak multiplier: increases with consecutive correct answers
 */
export function calculateScore(
    isCorrect: boolean,
    timeMs: number,
    streak: number
): ScoreBreakdown {
    if (!isCorrect) {
        return {
            basePoints: 0,
            speedBonus: 0,
            streakMultiplier: 1,
            totalPoints: 0,
        };
    }

    const basePoints = GAME_CONFIG.BASE_POINTS;

    // Speed bonus: linear scale from max bonus to 0 based on time used
    const timeRatio = Math.max(0, 1 - timeMs / GAME_CONFIG.TIME_PER_QUESTION_MS);
    const speedBonus = Math.round(GAME_CONFIG.MAX_SPEED_BONUS * timeRatio);

    // Streak multiplier: caps at 3x
    const streakIndex = Math.min(streak, GAME_CONFIG.STREAK_MULTIPLIERS.length - 1);
    const streakMultiplier = GAME_CONFIG.STREAK_MULTIPLIERS[streakIndex];

    const totalPoints = Math.round((basePoints + speedBonus) * streakMultiplier);

    return {
        basePoints,
        speedBonus,
        streakMultiplier,
        totalPoints,
    };
}

/**
 * Format score with commas for display
 */
export function formatScore(score: number): string {
    return score.toLocaleString();
}

/**
 * Calculate accuracy percentage
 */
export function calculateAccuracy(correct: number, total: number): number {
    if (total === 0) return 0;
    return Math.round((correct / total) * 100);
}

/**
 * Get rank suffix (1st, 2nd, 3rd, etc.)
 */
export function getRankSuffix(rank: number): string {
    const suffixes = ['th', 'st', 'nd', 'rd'];
    const mod100 = rank % 100;
    return rank + (suffixes[(mod100 - 20) % 10] || suffixes[mod100] || suffixes[0]);
}
