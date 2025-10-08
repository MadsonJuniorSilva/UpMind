import React, { useState, useEffect } from 'react';
import { supabase } from '@/integrations/supabase/client';
import { useAuth } from '@/hooks/useAuth';
import { toast } from 'sonner';

interface UserPreferences {
  id: string;
  user_id: string;
  learning_goal: string;
  preferred_difficulty: number;
  study_time_preference: string;
  notification_enabled: boolean;
}

interface LearningPath {
  id: string;
  name: string;
  description: string;
  goal_type: string;
  recommended_difficulty: number;
  exercises_per_week: number;
}

interface UserLearningPath {
  id: string;
  user_id: string;
  learning_path_id: string;
  progress_percentage: number;
  current_difficulty: number;
  is_active: boolean;
  learning_paths: LearningPath;
}

interface AdaptiveMessage {
  id: string;
  message_type: string;
  content: string;
  goal_type: string | null;
  trigger_condition: string | null;
}

export function useAdaptiveLearning() {
  const [preferences, setPreferences] = useState<UserPreferences | null>(null);
  const [currentPath, setCurrentPath] = useState<UserLearningPath | null>(null);
  const [availablePaths, setAvailablePaths] = useState<LearningPath[]>([]);
  const [adaptiveMessages, setAdaptiveMessages] = useState<AdaptiveMessage[]>([]);
  const [loading, setLoading] = useState(true);
  const { user } = useAuth();

  const fetchUserPreferences = async () => {
    if (!user) return;

    try {
      const { data, error } = await supabase
        .from('user_preferences')
        .select('*')
        .eq('user_id', user.id)
        .maybeSingle();

      if (error && error.code !== 'PGRST116') {
        console.error('Error fetching preferences:', error);
      } else {
        setPreferences(data);
      }
    } catch (error) {
      console.error('Error:', error);
    }
  };

  const fetchLearningPaths = async () => {
    try {
      const { data, error } = await supabase
        .from('learning_paths')
        .select('*');

      if (error) {
        console.error('Error fetching learning paths:', error);
      } else {
        setAvailablePaths(data || []);
      }
    } catch (error) {
      console.error('Error:', error);
    }
  };

  const fetchCurrentLearningPath = async () => {
    if (!user) return;

    try {
      const { data, error } = await supabase
        .from('user_learning_paths')
        .select(`
          *,
          learning_paths (
            id,
            name,
            description,
            goal_type,
            recommended_difficulty,
            exercises_per_week
          )
        `)
        .eq('user_id', user.id)
        .eq('is_active', true)
        .maybeSingle();

      if (error && error.code !== 'PGRST116') {
        console.error('Error fetching current path:', error);
      } else {
        setCurrentPath(data);
      }
    } catch (error) {
      console.error('Error:', error);
    }
  };

  const fetchAdaptiveMessages = async (goalType?: string) => {
    try {
      let query = supabase
        .from('adaptive_messages')
        .select('*');

      if (goalType) {
        query = query.or(`goal_type.eq.${goalType},goal_type.is.null`);
      }

      const { data, error } = await query;

      if (error) {
        console.error('Error fetching adaptive messages:', error);
      } else {
        setAdaptiveMessages(data || []);
      }
    } catch (error) {
      console.error('Error:', error);
    }
  };

  const createUserPreferences = async (preferences: {
    learning_goal: string;
    preferred_difficulty: number;
    study_time_preference: string;
    notification_enabled: boolean;
  }) => {
    if (!user) return;

    try {
      const { data, error } = await supabase
        .from('user_preferences')
        .insert({
          user_id: user.id,
          ...preferences
        })
        .select()
        .single();

      if (error) {
        console.error('Error creating preferences:', error);
        toast.error('Erro ao salvar preferências');
        return null;
      }

      setPreferences(data);
      toast.success('Preferências salvas com sucesso!');
      return data;
    } catch (error) {
      console.error('Error:', error);
      return null;
    }
  };

  const assignLearningPath = async (learningPathId: string) => {
    if (!user) return;

    try {
      const { data, error } = await supabase
        .from('user_learning_paths')
        .insert({
          user_id: user.id,
          learning_path_id: learningPathId,
          current_difficulty: preferences?.preferred_difficulty || 1
        })
        .select(`
          *,
          learning_paths (
            id,
            name,
            description,
            goal_type,
            recommended_difficulty,
            exercises_per_week
          )
        `)
        .single();

      if (error) {
        console.error('Error assigning learning path:', error);
        toast.error('Erro ao definir trilha de aprendizado');
        return null;
      }

      setCurrentPath(data);
      toast.success('Trilha de aprendizado definida!');
      return data;
    } catch (error) {
      console.error('Error:', error);
      return null;
    }
  };

  const updateDifficulty = async (newDifficulty: number) => {
    if (!user || !currentPath) return;

    try {
      const { data, error } = await supabase
        .from('user_learning_paths')
        .update({ current_difficulty: newDifficulty })
        .eq('id', currentPath.id)
        .select(`
          *,
          learning_paths (
            id,
            name,
            description,
            goal_type,
            recommended_difficulty,
            exercises_per_week
          )
        `)
        .single();

      if (error) {
        console.error('Error updating difficulty:', error);
        return null;
      }

      setCurrentPath(data);
      return data;
    } catch (error) {
      console.error('Error:', error);
      return null;
    }
  };

  const getAdaptativeMessage = (triggerCondition: string) => {
    const goalType = preferences?.learning_goal;
    const applicableMessages = adaptiveMessages.filter(msg => 
      msg.trigger_condition === triggerCondition && 
      (msg.goal_type === goalType || msg.goal_type === null)
    );

    if (applicableMessages.length === 0) return null;
    
    // Return random message from applicable ones
    return applicableMessages[Math.floor(Math.random() * applicableMessages.length)];
  };

  useEffect(() => {
    if (user) {
      const fetchData = async () => {
        setLoading(true);
        await Promise.all([
          fetchUserPreferences(),
          fetchLearningPaths(),
          fetchCurrentLearningPath()
        ]);
        setLoading(false);
      };
      fetchData();
    }
  }, [user]);

  useEffect(() => {
    if (preferences?.learning_goal) {
      fetchAdaptiveMessages(preferences.learning_goal);
    }
  }, [preferences]);

  return {
    preferences,
    currentPath,
    availablePaths,
    adaptiveMessages,
    loading,
    createUserPreferences,
    assignLearningPath,
    updateDifficulty,
    getAdaptativeMessage,
    refreshData: () => {
      fetchUserPreferences();
      fetchCurrentLearningPath();
    }
  };
}