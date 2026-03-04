import { createClient } from '@/lib/supabase/client';
import type { Question } from '@/types/database';
import type { GameMode, GameQuestion } from '@/types/game';

/**
 * Fetch random questions for a game mode
 */
export async function fetchQuestions(
    mode: GameMode,
    count: number = 10
): Promise<GameQuestion[]> {
    const supabase = createClient();

    const { data, error } = await supabase
        .from('questions')
        .select('*')
        .eq('type', mode === 'map_pin' ? 'map_pin' : mode === 'flags' ? 'flag' : 'capital')
        .limit(count * 3); // Fetch more to allow shuffling

    if (error) throw error;
    if (!data || data.length === 0) {
        throw new Error(`No questions found for mode: ${mode}`);
    }

    // Shuffle and pick the required count
    const shuffled = shuffleArray(data as Question[]);
    const selected = shuffled.slice(0, Math.min(count, shuffled.length));

    return selected.map(mapToGameQuestion);
}

/**
 * Map database question to game question format
 */
function mapToGameQuestion(q: Question): GameQuestion {
    return {
        id: q.id,
        type: q.type === 'flag' ? 'flags' : q.type === 'capital' ? 'capitals' : 'map_pin',
        prompt: q.prompt,
        choices: shuffleArray([...q.choices]),
        answer: q.answer,
        imageUrl: q.image_url,
    };
}

/**
 * Fisher-Yates shuffle
 */
function shuffleArray<T>(array: T[]): T[] {
    const arr = [...array];
    for (let i = arr.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    return arr;
}

/**
 * Generate a random room code
 */
export function generateRoomCode(length: number = 6): string {
    const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'; // No I/O/0/1 for clarity
    let code = '';
    for (let i = 0; i < length; i++) {
        code += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    return code;
}
