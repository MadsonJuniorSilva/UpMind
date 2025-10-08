-- Create user preferences table for adaptive learning
CREATE TABLE public.user_preferences (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID NOT NULL UNIQUE,
  learning_goal TEXT NOT NULL, -- 'diminuir_ansiedade', 'aprender_mais_rapido', 'melhorar_foco'
  preferred_difficulty INTEGER DEFAULT 1, -- 1-5 scale
  study_time_preference TEXT DEFAULT 'noite', -- 'manha', 'tarde', 'noite'
  notification_enabled BOOLEAN DEFAULT true,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Enable RLS
ALTER TABLE public.user_preferences ENABLE ROW LEVEL SECURITY;

-- RLS policies
CREATE POLICY "Users can view their own preferences" 
ON public.user_preferences 
FOR SELECT 
USING (auth.uid() = user_id);

CREATE POLICY "Users can insert their own preferences" 
ON public.user_preferences 
FOR INSERT 
WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update their own preferences" 
ON public.user_preferences 
FOR UPDATE 
USING (auth.uid() = user_id);

-- Create learning paths table
CREATE TABLE public.learning_paths (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  name TEXT NOT NULL,
  description TEXT,
  goal_type TEXT NOT NULL, -- matches learning_goal from preferences
  recommended_difficulty INTEGER DEFAULT 1,
  exercises_per_week INTEGER DEFAULT 5,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Enable RLS (public read access for learning paths)
ALTER TABLE public.learning_paths ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Learning paths are viewable by everyone" 
ON public.learning_paths 
FOR SELECT 
USING (true);

-- Create user learning path assignments
CREATE TABLE public.user_learning_paths (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID NOT NULL,
  learning_path_id UUID NOT NULL REFERENCES public.learning_paths(id),
  progress_percentage FLOAT DEFAULT 0.0,
  current_difficulty INTEGER DEFAULT 1,
  started_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  completed_at TIMESTAMP WITH TIME ZONE,
  is_active BOOLEAN DEFAULT true,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Enable RLS
ALTER TABLE public.user_learning_paths ENABLE ROW LEVEL SECURITY;

-- RLS policies
CREATE POLICY "Users can view their own learning paths" 
ON public.user_learning_paths 
FOR SELECT 
USING (auth.uid() = user_id);

CREATE POLICY "Users can insert their own learning paths" 
ON public.user_learning_paths 
FOR INSERT 
WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update their own learning paths" 
ON public.user_learning_paths 
FOR UPDATE 
USING (auth.uid() = user_id);

-- Create adaptive messages table
CREATE TABLE public.adaptive_messages (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  message_type TEXT NOT NULL, -- 'motivational', 'tip', 'reminder', 'achievement'
  content TEXT NOT NULL,
  goal_type TEXT, -- matches learning_goal, null means applies to all
  trigger_condition TEXT, -- 'streak_broken', 'high_performance', 'low_performance', 'milestone'
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Enable RLS (public read access)
ALTER TABLE public.adaptive_messages ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Adaptive messages are viewable by everyone" 
ON public.adaptive_messages 
FOR SELECT 
USING (true);

-- Add triggers for timestamp updates
CREATE TRIGGER update_user_preferences_updated_at
BEFORE UPDATE ON public.user_preferences
FOR EACH ROW
EXECUTE FUNCTION public.update_updated_at_column();

CREATE TRIGGER update_user_learning_paths_updated_at
BEFORE UPDATE ON public.user_learning_paths
FOR EACH ROW
EXECUTE FUNCTION public.update_updated_at_column();

-- Insert sample learning paths
INSERT INTO public.learning_paths (name, description, goal_type, recommended_difficulty, exercises_per_week) VALUES
('Trilha Anti-Ansiedade', 'Técnicas e exercícios para reduzir ansiedade e encontrar paz mental', 'diminuir_ansiedade', 2, 4),
('Trilha Aprendizado Acelerado', 'Métodos para otimizar o aprendizado e absorver conhecimento mais rapidamente', 'aprender_mais_rapido', 3, 6),
('Trilha Foco e Concentração', 'Exercícios para melhorar foco, concentração e produtividade', 'melhorar_foco', 2, 5);

-- Insert sample adaptive messages
INSERT INTO public.adaptive_messages (message_type, content, goal_type, trigger_condition) VALUES
('motivational', 'Você está no caminho certo! Cada exercício te leva mais perto da paz mental que busca. 🧘‍♀️', 'diminuir_ansiedade', 'milestone'),
('motivational', 'Sua mente está cada vez mais rápida! Continue praticando e veja os resultados. 🚀', 'aprender_mais_rapido', 'high_performance'),
('motivational', 'Foco é uma habilidade que se desenvolve. Você está ficando mais forte a cada dia! 🎯', 'melhorar_foco', 'milestone'),
('reminder', 'Que tal praticar alguns exercícios hoje? Sua mente agradece! 💪', null, 'streak_broken'),
('tip', 'Dica: Respire fundo antes de começar os exercícios. Isso ajuda a reduzir a ansiedade.', 'diminuir_ansiedade', null),
('tip', 'Dica: Tente resolver os exercícios sem pressão de tempo. A qualidade é mais importante.', 'aprender_mais_rapido', null),
('achievement', 'Parabéns! Você completou mais uma semana de exercícios. Continue assim! 🎉', null, 'milestone');