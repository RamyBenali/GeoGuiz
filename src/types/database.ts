// Database types matching the Supabase schema

export interface Profile {
    id: string;
    username: string;
    avatar_color: string;
    total_score: number;
    games_played: number;
    created_at: string;
    updated_at: string;
}

export interface Question {
    id: string;
    type: 'flag' | 'capital' | 'map_pin';
    prompt: string;
    choices: string[];
    answer: string;
    difficulty: 'easy' | 'medium' | 'hard';
    region: string;
    image_url?: string;
    created_at: string;
}

export interface Room {
    id: string;
    code: string;
    host_id: string;
    mode: 'flags' | 'capitals' | 'map_pin';
    settings: RoomSettings;
    status: 'waiting' | 'playing' | 'finished';
    created_at: string;
    updated_at: string;
}

export interface RoomSettings {
    questions_count: number;
    time_per_question: number;
    difficulty?: 'easy' | 'medium' | 'hard' | 'mixed';
    region?: string;
}

export interface RoomPlayer {
    id: string;
    room_id: string;
    user_id: string;
    is_ready: boolean;
    joined_at: string;
    profile?: Profile;
}

export interface Match {
    id: string;
    room_id: string | null;
    mode: 'flags' | 'capitals' | 'map_pin';
    started_at: string;
    ended_at: string | null;
    status: 'active' | 'completed' | 'abandoned';
    created_at: string;
}

export interface MatchPlayer {
    id: string;
    match_id: string;
    user_id: string;
    score: number;
    accuracy: number;
    avg_time_ms: number;
    profile?: Profile;
}

export interface Round {
    id: string;
    match_id: string;
    question_id: string;
    order_index: number;
    question?: Question;
}

export interface RoundAnswer {
    id: string;
    round_id: string;
    user_id: string;
    answer: string;
    is_correct: boolean;
    time_ms: number;
    created_at: string;
}
