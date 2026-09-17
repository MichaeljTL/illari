'use client';

import { useState, useCallback, useEffect } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { createClient } from '@/lib/supabase/client';

export interface Achievement {
  id: string;
  title: string;
  description: string;
  emoji: string;
  xp_reward: number;
  condition_type: string;
  condition_value: number;
}

export interface UserAchievement {
  achievement_id: string;
  earned_at: string;
  achievements: Achievement;
}

export interface GamificationState {
  totalXp: number;
  streakDays: number;
  level: number;
  xpToNextLevel: number;
  xpProgress: number;
  newAchievements: Achievement[];
}

// XP thresholds per level
const XP_PER_LEVEL = 500;

export function useGamification() {
  const { user } = useAuth();
  const [totalXp, setTotalXp] = useState(0);
  const [streakDays, setStreakDays] = useState(0);
  const [userAchievements, setUserAchievements] = useState<UserAchievement[]>([]);
  const [newAchievements, setNewAchievements] = useState<Achievement[]>([]);
  const [loading, setLoading] = useState(false);

  const level = Math.floor(totalXp / XP_PER_LEVEL) + 1;
  const xpInCurrentLevel = totalXp % XP_PER_LEVEL;
  const xpToNextLevel = XP_PER_LEVEL - xpInCurrentLevel;
  const xpProgress = Math.round((xpInCurrentLevel / XP_PER_LEVEL) * 100);

  const loadUserData = useCallback(async () => {
    if (!user) return;
    setLoading(true);
    try {
      const supabase = createClient();
      const { data: profile } = await supabase
        .from('user_profiles')
        .select('total_xp, streak_days')
        .eq('id', user.id)
        .single();

      if (profile) {
        setTotalXp(profile.total_xp || 0);
        setStreakDays(profile.streak_days || 0);
      }

      const { data: achievements } = await supabase
        .from('user_achievements')
        .select('*, achievements(*)')
        .eq('user_id', user.id);

      if (achievements) {
        setUserAchievements(achievements as UserAchievement[]);
      }
    } catch (err) {
      console.error('Error loading gamification data:', err);
    } finally {
      setLoading(false);
    }
  }, [user]);

  useEffect(() => {
    loadUserData();
  }, [loadUserData]);

  const addXp = useCallback(async (amount: number, reason?: string) => {
    if (!user) return;
    const supabase = createClient();

    const newTotal = totalXp + amount;
    setTotalXp(newTotal);

    await supabase
      .from('user_profiles')
      .update({ total_xp: newTotal, last_activity_date: new Date().toISOString().split('T')[0] })
      .eq('id', user.id);

    // Update daily streak
    const today = new Date().toISOString().split('T')[0];
    await supabase.from('daily_streaks').upsert(
      { user_id: user.id, activity_date: today, xp_earned: amount },
      { onConflict: 'user_id,activity_date' }
    );

    // Check achievements
    await checkAchievements(newTotal);
  }, [user, totalXp]);

  const checkAchievements = useCallback(async (currentXp: number) => {
    if (!user) return;
    const supabase = createClient();

    const { data: allAchievements } = await supabase.from('achievements').select('*');
    const { data: earned } = await supabase
      .from('user_achievements')
      .select('achievement_id')
      .eq('user_id', user.id);

    if (!allAchievements) return;
    const earnedIds = new Set((earned || []).map((e: any) => e.achievement_id));

    const { data: profile } = await supabase
      .from('user_profiles')
      .select('streak_days')
      .eq('id', user.id)
      .single();

    const { data: progress } = await supabase
      .from('course_progress')
      .select('words_learned, games_completed, lessons_completed')
      .eq('user_id', user.id)
      .limit(1)
      .single();

    const newlyEarned: Achievement[] = [];

    for (const achievement of allAchievements) {
      if (earnedIds.has(achievement.id)) continue;

      let earned = false;
      switch (achievement.condition_type) {
        case 'words_learned':
          earned = (progress?.words_learned || 0) >= achievement.condition_value;
          break;
        case 'lessons_completed':
          earned = (progress?.lessons_completed || 0) >= achievement.condition_value;
          break;
        case 'streak_days':
          earned = (profile?.streak_days || 0) >= achievement.condition_value;
          break;
        case 'games_completed':
          earned = (progress?.games_completed || 0) >= achievement.condition_value;
          break;
      }

      if (earned) {
        const { error } = await supabase.from('user_achievements').upsert(
          {
            user_id: user.id,
            achievement_id: achievement.id,
          },
          {
            onConflict: 'user_id,achievement_id',
            ignoreDuplicates: true,
          }
        );

        if (!error) newlyEarned.push(achievement as Achievement);
      }
    }

    if (newlyEarned.length > 0) {
      setNewAchievements(newlyEarned);
      setUserAchievements(prev => [
        ...prev,
        ...newlyEarned.map(a => ({
          achievement_id: a.id,
          earned_at: new Date().toISOString(),
          achievements: a,
        })),
      ]);
    }
  }, [user]);

  const clearNewAchievements = useCallback(() => {
    setNewAchievements([]);
  }, []);

  const hasAchievement = useCallback((achievementId: string) => {
    return userAchievements.some(ua => ua.achievement_id === achievementId);
  }, [userAchievements]);

  return {
    totalXp,
    streakDays,
    level,
    xpToNextLevel,
    xpProgress,
    userAchievements,
    newAchievements,
    loading,
    addXp,
    clearNewAchievements,
    hasAchievement,
    reload: loadUserData,
  };
}
