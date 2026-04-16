-- SQL Schema for CBT SMK Prima Unggul
-- Run this in your Supabase SQL Editor

-- 1. Exams Table
CREATE TABLE exams (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  title TEXT NOT NULL,
  subject TEXT NOT NULL,
  duration_minutes INTEGER NOT NULL DEFAULT 60,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 2. Questions Table
CREATE TABLE questions (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  exam_id UUID REFERENCES exams(id) ON DELETE CASCADE,
  text TEXT NOT NULL,
  options JSONB NOT NULL, -- Array of strings: ["Option A", "Option B", ...]
  correct_answer INTEGER NOT NULL, -- Index of correct option (0-3)
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 3. User Exams (Results) Table
CREATE TABLE user_exams (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
  exam_id UUID REFERENCES exams(id) ON DELETE CASCADE,
  score INTEGER NOT NULL,
  answers JSONB NOT NULL, -- Map of question_id -> selected_index
  submitted_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Enable Row Level Security (RLS)
ALTER TABLE exams ENABLE ROW LEVEL SECURITY;
ALTER TABLE questions ENABLE ROW LEVEL SECURITY;
ALTER TABLE user_exams ENABLE ROW LEVEL SECURITY;

-- Policies
-- Exams: Everyone authenticated can read
CREATE POLICY "Allow authenticated read exams" ON exams FOR SELECT TO authenticated USING (true);

-- Questions: Everyone authenticated can read
CREATE POLICY "Allow authenticated read questions" ON questions FOR SELECT TO authenticated USING (true);

-- User Exams: Users can read and write their own results
CREATE POLICY "Allow users to read own results" ON user_exams FOR SELECT TO authenticated USING (auth.uid() = user_id);
CREATE POLICY "Allow users to insert own results" ON user_exams FOR INSERT TO authenticated WITH CHECK (auth.uid() = user_id);

-- Insert Dummy Data
INSERT INTO exams (title, subject, duration_minutes) VALUES 
('Ujian Akhir Semester', 'Matematika', 90),
('Try Out UNBK', 'Bahasa Indonesia', 120);

-- Note: You'll need to get the exam_id to insert questions
