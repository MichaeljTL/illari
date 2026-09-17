import { createClient } from './client';

export interface UserProgress {
  totalXp: number;
  streakDays: number;
  lastActivityDate: string | null;
  currentLanguage: string;
  currentLevel: string;
}

export interface CourseProgressData {
  lessonsCompleted: number;
  wordsLearned: number;
  wordsMastered: number;
  gamesCompleted: number;
  totalStudyMinutes: number;
  vocabularySkill: number;
  readingSkill: number;
  conversationSkill: number;
  cultureSkill: number;
  comprehensionSkill: number;
  totalXp: number;
}

export interface GameResultPayload {
  gameType: string;
  language: string;
  scenario?: string;
  levelCode?: string;
  durationSeconds: number;
  score: number;
  xpEarned: number;
  correctAnswers: number;
  totalAnswers: number;
  accuracyPercent: number;
  vocabularyScore?: number;
  cultureScore?: number;
  comprehensionScore?: number;
  conversationScore?: number;
  wordsEncountered?: string[];
  wordsNew?: string[];
}

export async function getUserProgress(userId: string): Promise<UserProgress | null> {
  const supabase = createClient();
  const { data, error } = await supabase
    .from('user_profiles')
    .select('total_xp, streak_days, last_activity_date, current_language, current_level')
    .eq('id', userId)
    .single();

  if (error || !data) return null;

  return {
    totalXp: data.total_xp,
    streakDays: data.streak_days,
    lastActivityDate: data.last_activity_date,
    currentLanguage: data.current_language,
    currentLevel: data.current_level,
  };
}

export async function getCourseProgress(userId: string, language: string): Promise<CourseProgressData | null> {
  const supabase = createClient();

  // Get course id for language
  const { data: course } = await supabase
    .from('courses')
    .select('id')
    .eq('language', language)
    .single();

  if (!course) return null;

  const { data, error } = await supabase
    .from('course_progress')
    .select('*')
    .eq('user_id', userId)
    .eq('course_id', course.id)
    .single();

  if (error || !data) return null;

  return {
    lessonsCompleted: data.lessons_completed,
    wordsLearned: data.words_learned,
    wordsMastered: data.words_mastered,
    gamesCompleted: data.games_completed,
    totalStudyMinutes: data.total_study_minutes,
    vocabularySkill: data.vocabulary_skill,
    readingSkill: data.reading_skill,
    conversationSkill: data.conversation_skill,
    cultureSkill: data.culture_skill,
    comprehensionSkill: data.comprehension_skill,
    totalXp: data.total_xp,
  };
}

export async function saveGameResult(userId: string, payload: GameResultPayload): Promise<void> {
  const supabase = createClient();

  await supabase.from('game_sessions').insert({
    user_id: userId,
    game_type: payload.gameType,
    language: payload.language,
    scenario: payload.scenario || '',
    level_code: payload.levelCode || 'A1',
    duration_seconds: payload.durationSeconds,
    score: payload.score,
    xp_earned: payload.xpEarned,
    correct_answers: payload.correctAnswers,
    total_answers: payload.totalAnswers,
    accuracy_percent: payload.accuracyPercent,
    vocabulary_score: payload.vocabularyScore || 0,
    culture_score: payload.cultureScore || 0,
    comprehension_score: payload.comprehensionScore || 0,
    conversation_score: payload.conversationScore || 0,
    words_encountered: payload.wordsEncountered || [],
    words_new: payload.wordsNew || [],
    ended_at: new Date().toISOString(),
  });

  // Update user total XP
  await supabase.rpc('increment_user_xp', {
    p_user_id: userId,
    p_xp: payload.xpEarned,
  }).maybeSingle();

  // Update daily streak
  await updateDailyStreak(userId, payload.xpEarned);
}

export async function updateDailyStreak(userId: string, xpEarned: number): Promise<void> {
  const supabase = createClient();
  const today = new Date().toISOString().split('T')[0];

  await supabase.from('daily_streaks').upsert(
    { user_id: userId, activity_date: today, xp_earned: xpEarned },
    { onConflict: 'user_id,activity_date' }
  );
}

export async function getUserAchievements(userId: string) {
  const supabase = createClient();
  const { data } = await supabase
    .from('user_achievements')
    .select('*, achievements(*)')
    .eq('user_id', userId);
  return data || [];
}

export async function getAllAchievements() {
  const supabase = createClient();
  const { data } = await supabase.from('achievements').select('*');
  return data || [];
}

export async function getWeeklyActivity(userId: string) {
  const supabase = createClient();
  const sevenDaysAgo = new Date();
  sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 7);

  const { data } = await supabase
    .from('daily_streaks')
    .select('activity_date, xp_earned')
    .eq('user_id', userId)
    .gte('activity_date', sevenDaysAgo.toISOString().split('T')[0])
    .order('activity_date', { ascending: true });

  return data || [];
}

export async function getRecentGameSessions(userId: string, limit = 10) {
  const supabase = createClient();
  const { data } = await supabase
    .from('game_sessions')
    .select('*')
    .eq('user_id', userId)
    .order('created_at', { ascending: false })
    .limit(limit);
  return data || [];
}
