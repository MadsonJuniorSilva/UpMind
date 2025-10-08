import { useState, useEffect } from 'react';
import { supabase } from '@/integrations/supabase/client';
import { useAuth } from '@/hooks/useAuth';

interface UserProgress {
  id: string;
  user_id: string;
  total_exercises_completed: number;
  total_points: number;
  current_streak: number;
  longest_streak: number;
  last_activity_date: string | null;
}

export function useUserProgress() {
  const [progress, setProgress] = useState<UserProgress | null>(null);
  const [loading, setLoading] = useState(true);
  const { user } = useAuth();

  const fetchProgress = async () => {
    if (!user) return;

    try {
      setLoading(true);
      const { data, error } = await supabase
        .from('user_progress')
        .select('*')
        .eq('user_id', user.id)
        .single();

      if (error && error.code !== 'PGRST116') {
        console.error('Error fetching user progress:', error);
      } else {
        setProgress(data);
      }
    } catch (error) {
      console.error('Error:', error);
    } finally {
      setLoading(false);
    }
  };

  const fetchRanking = async () => {
    if (!user) return null;

    try {
      const { data, error } = await supabase
        .from('user_progress')
        .select(`
          user_id,
          total_points,
          total_exercises_completed,
          profiles!inner(full_name)
        `)
        .order('total_points', { ascending: false })
        .limit(10);

      if (error) {
        console.error('Error fetching ranking:', error);
        return null;
      }

      const userPosition = data?.findIndex(item => item.user_id === user.id) + 1;
      
      return {
        ranking: data || [],
        userPosition: userPosition || null
      };
    } catch (error) {
      console.error('Error:', error);
      return null;
    }
  };

  useEffect(() => {
    if (user) {
      fetchProgress();
    }
  }, [user]);

  return {
    progress,
    loading,
    refreshProgress: fetchProgress,
    fetchRanking
  };
}