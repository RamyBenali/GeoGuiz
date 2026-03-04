-- ============================================
-- GeoGuiz Database Schema
-- Supabase Migration 001
-- ============================================

-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- ============================================
-- 1. PROFILES
-- ============================================
CREATE TABLE profiles (
  id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  username TEXT NOT NULL UNIQUE,
  avatar_color TEXT NOT NULL DEFAULT '#6366f1',
  total_score BIGINT NOT NULL DEFAULT 0,
  games_played INT NOT NULL DEFAULT 0,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- ============================================
-- 2. QUESTIONS
-- ============================================
CREATE TABLE questions (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  type TEXT NOT NULL CHECK (type IN ('flag', 'capital', 'map_pin')),
  prompt TEXT NOT NULL,
  choices JSONB NOT NULL DEFAULT '[]',
  answer TEXT NOT NULL,
  difficulty TEXT NOT NULL DEFAULT 'medium' CHECK (difficulty IN ('easy', 'medium', 'hard')),
  region TEXT NOT NULL DEFAULT 'world',
  image_url TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE INDEX idx_questions_type ON questions(type);
CREATE INDEX idx_questions_difficulty ON questions(difficulty);

-- ============================================
-- 3. ROOMS
-- ============================================
CREATE TABLE rooms (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  code TEXT NOT NULL UNIQUE,
  host_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  mode TEXT NOT NULL DEFAULT 'flags' CHECK (mode IN ('flags', 'capitals', 'map_pin')),
  settings JSONB NOT NULL DEFAULT '{"questions_count": 10, "time_per_question": 15}',
  status TEXT NOT NULL DEFAULT 'waiting' CHECK (status IN ('waiting', 'playing', 'finished')),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE INDEX idx_rooms_code ON rooms(code);
CREATE INDEX idx_rooms_status ON rooms(status);

-- ============================================
-- 4. ROOM PLAYERS
-- ============================================
CREATE TABLE room_players (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  room_id UUID NOT NULL REFERENCES rooms(id) ON DELETE CASCADE,
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  is_ready BOOLEAN NOT NULL DEFAULT false,
  joined_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  UNIQUE(room_id, user_id)
);

CREATE INDEX idx_room_players_room ON room_players(room_id);

-- ============================================
-- 5. MATCHES
-- ============================================
CREATE TABLE matches (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  room_id UUID REFERENCES rooms(id) ON DELETE SET NULL,
  mode TEXT NOT NULL DEFAULT 'flags' CHECK (mode IN ('flags', 'capitals', 'map_pin')),
  started_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  ended_at TIMESTAMPTZ,
  status TEXT NOT NULL DEFAULT 'active' CHECK (status IN ('active', 'completed', 'abandoned')),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- ============================================
-- 6. MATCH PLAYERS
-- ============================================
CREATE TABLE match_players (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  match_id UUID NOT NULL REFERENCES matches(id) ON DELETE CASCADE,
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  score INT NOT NULL DEFAULT 0,
  accuracy REAL NOT NULL DEFAULT 0,
  avg_time_ms INT NOT NULL DEFAULT 0,
  UNIQUE(match_id, user_id)
);

CREATE INDEX idx_match_players_match ON match_players(match_id);

-- ============================================
-- 7. ROUNDS
-- ============================================
CREATE TABLE rounds (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  match_id UUID NOT NULL REFERENCES matches(id) ON DELETE CASCADE,
  question_id UUID NOT NULL REFERENCES questions(id),
  order_index INT NOT NULL DEFAULT 0
);

CREATE INDEX idx_rounds_match ON rounds(match_id);

-- ============================================
-- 8. ROUND ANSWERS
-- ============================================
CREATE TABLE round_answers (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  round_id UUID NOT NULL REFERENCES rounds(id) ON DELETE CASCADE,
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  answer TEXT NOT NULL DEFAULT '',
  is_correct BOOLEAN NOT NULL DEFAULT false,
  time_ms INT NOT NULL DEFAULT 0,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  UNIQUE(round_id, user_id)
);

-- ============================================
-- ROW LEVEL SECURITY
-- ============================================

-- Enable RLS on all tables
ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE questions ENABLE ROW LEVEL SECURITY;
ALTER TABLE rooms ENABLE ROW LEVEL SECURITY;
ALTER TABLE room_players ENABLE ROW LEVEL SECURITY;
ALTER TABLE matches ENABLE ROW LEVEL SECURITY;
ALTER TABLE match_players ENABLE ROW LEVEL SECURITY;
ALTER TABLE rounds ENABLE ROW LEVEL SECURITY;
ALTER TABLE round_answers ENABLE ROW LEVEL SECURITY;

-- PROFILES policies
CREATE POLICY "Users can view all profiles" ON profiles FOR SELECT USING (true);
CREATE POLICY "Users can insert their own profile" ON profiles FOR INSERT WITH CHECK (auth.uid() = id);
CREATE POLICY "Users can update their own profile" ON profiles FOR UPDATE USING (auth.uid() = id);

-- QUESTIONS policies
CREATE POLICY "Questions are readable by authenticated users" ON questions FOR SELECT USING (auth.role() = 'authenticated');

-- ROOMS policies
CREATE POLICY "Authenticated users can create rooms" ON rooms FOR INSERT WITH CHECK (auth.uid() = host_id);
CREATE POLICY "Users can view rooms" ON rooms FOR SELECT USING (true);
CREATE POLICY "Host can update room" ON rooms FOR UPDATE USING (auth.uid() = host_id);

-- ROOM PLAYERS policies
CREATE POLICY "Users can view room players" ON room_players FOR SELECT USING (true);
CREATE POLICY "Authenticated users can join rooms" ON room_players FOR INSERT WITH CHECK (auth.uid() = user_id);
CREATE POLICY "Users can update their own ready state" ON room_players FOR UPDATE USING (auth.uid() = user_id);
CREATE POLICY "Users can leave rooms" ON room_players FOR DELETE USING (auth.uid() = user_id);

-- MATCHES policies
CREATE POLICY "Users can view matches" ON matches FOR SELECT USING (true);
CREATE POLICY "Authenticated users can create matches" ON matches FOR INSERT WITH CHECK (auth.role() = 'authenticated');
CREATE POLICY "Authenticated users can update matches" ON matches FOR UPDATE USING (auth.role() = 'authenticated');

-- MATCH PLAYERS policies
CREATE POLICY "Users can view match players" ON match_players FOR SELECT USING (true);
CREATE POLICY "Authenticated users can insert match players" ON match_players FOR INSERT WITH CHECK (auth.role() = 'authenticated');
CREATE POLICY "Users can update their own match stats" ON match_players FOR UPDATE USING (auth.uid() = user_id);

-- ROUNDS policies
CREATE POLICY "Users can view rounds" ON rounds FOR SELECT USING (true);
CREATE POLICY "Authenticated users can create rounds" ON rounds FOR INSERT WITH CHECK (auth.role() = 'authenticated');

-- ROUND ANSWERS policies
CREATE POLICY "Users can view round answers" ON round_answers FOR SELECT USING (true);
CREATE POLICY "Users can submit their own answers" ON round_answers FOR INSERT WITH CHECK (auth.uid() = user_id);

-- ============================================
-- AUTO-UPDATE FUNCTION
-- ============================================
CREATE OR REPLACE FUNCTION update_updated_at()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER profiles_updated_at BEFORE UPDATE ON profiles FOR EACH ROW EXECUTE FUNCTION update_updated_at();
CREATE TRIGGER rooms_updated_at BEFORE UPDATE ON rooms FOR EACH ROW EXECUTE FUNCTION update_updated_at();

-- ============================================
-- ENABLE REALTIME
-- ============================================
ALTER PUBLICATION supabase_realtime ADD TABLE rooms;
ALTER PUBLICATION supabase_realtime ADD TABLE room_players;
ALTER PUBLICATION supabase_realtime ADD TABLE match_players;
