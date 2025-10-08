-- Create exercises table
CREATE TABLE public.exercises (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  title TEXT NOT NULL,
  description TEXT,
  question TEXT NOT NULL,
  options JSONB NOT NULL, -- Array of answer options
  correct_answer INTEGER NOT NULL, -- Index of correct answer
  difficulty INTEGER DEFAULT 1 CHECK (difficulty >= 1 AND difficulty <= 5),
  subject TEXT NOT NULL,
  points INTEGER DEFAULT 10,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Create user_exercises table to track completed exercises
CREATE TABLE public.user_exercises (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID NOT NULL,
  exercise_id UUID NOT NULL REFERENCES public.exercises(id) ON DELETE CASCADE,
  completed_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  is_correct BOOLEAN NOT NULL,
  time_taken INTEGER, -- in seconds
  points_earned INTEGER DEFAULT 0,
  UNIQUE(user_id, exercise_id)
);

-- Create daily_messages table
CREATE TABLE public.daily_messages (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  title TEXT NOT NULL,
  content TEXT NOT NULL,
  message_type TEXT DEFAULT 'motivational' CHECK (message_type IN ('motivational', 'educational', 'verse')),
  date DATE NOT NULL DEFAULT CURRENT_DATE,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  UNIQUE(date)
);

-- Create user_progress table for tracking overall progress
CREATE TABLE public.user_progress (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID NOT NULL UNIQUE,
  total_exercises_completed INTEGER DEFAULT 0,
  total_points INTEGER DEFAULT 0,
  current_streak INTEGER DEFAULT 0,
  longest_streak INTEGER DEFAULT 0,
  last_activity_date DATE,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Enable RLS on all tables
ALTER TABLE public.exercises ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.user_exercises ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.daily_messages ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.user_progress ENABLE ROW LEVEL SECURITY;

-- RLS Policies for exercises (public read)
CREATE POLICY "Exercises are viewable by everyone" 
ON public.exercises 
FOR SELECT 
USING (true);

-- RLS Policies for user_exercises
CREATE POLICY "Users can view their own exercise completions" 
ON public.user_exercises 
FOR SELECT 
USING (auth.uid() = user_id);

CREATE POLICY "Users can insert their own exercise completions" 
ON public.user_exercises 
FOR INSERT 
WITH CHECK (auth.uid() = user_id);

-- RLS Policies for daily_messages (public read)
CREATE POLICY "Daily messages are viewable by everyone" 
ON public.daily_messages 
FOR SELECT 
USING (true);

-- RLS Policies for user_progress
CREATE POLICY "Users can view their own progress" 
ON public.user_progress 
FOR SELECT 
USING (auth.uid() = user_id);

CREATE POLICY "Users can insert their own progress" 
ON public.user_progress 
FOR INSERT 
WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update their own progress" 
ON public.user_progress 
FOR UPDATE 
USING (auth.uid() = user_id);

-- Create triggers for timestamp updates
CREATE TRIGGER update_exercises_updated_at
BEFORE UPDATE ON public.exercises
FOR EACH ROW
EXECUTE FUNCTION public.update_updated_at_column();

CREATE TRIGGER update_user_progress_updated_at
BEFORE UPDATE ON public.user_progress
FOR EACH ROW
EXECUTE FUNCTION public.update_updated_at_column();

-- Create function to update user progress when exercise is completed
CREATE OR REPLACE FUNCTION public.update_user_progress_on_exercise_completion()
RETURNS TRIGGER 
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
BEGIN
  -- Insert or update user progress
  INSERT INTO public.user_progress (
    user_id, 
    total_exercises_completed, 
    total_points, 
    last_activity_date
  )
  VALUES (
    NEW.user_id,
    1,
    NEW.points_earned,
    CURRENT_DATE
  )
  ON CONFLICT (user_id) 
  DO UPDATE SET
    total_exercises_completed = user_progress.total_exercises_completed + 1,
    total_points = user_progress.total_points + NEW.points_earned,
    last_activity_date = CURRENT_DATE,
    updated_at = now();
    
  RETURN NEW;
END;
$$;

-- Create trigger for automatic progress update
CREATE TRIGGER on_exercise_completed
AFTER INSERT ON public.user_exercises
FOR EACH ROW
EXECUTE FUNCTION public.update_user_progress_on_exercise_completion();

-- Insert some sample exercises
INSERT INTO public.exercises (title, description, question, options, correct_answer, difficulty, subject, points) VALUES
('Matemática Básica', 'Exercício de adição simples', 'Quanto é 2 + 2?', '["2", "3", "4", "5"]', 2, 1, 'Matemática', 10),
('História do Brasil', 'Sobre a independência do Brasil', 'Em que ano o Brasil se tornou independente?', '["1820", "1822", "1824", "1889"]', 1, 2, 'História', 15),
('Português', 'Exercício de gramática', 'Qual é o plural de "animal"?', '["animals", "animais", "animalzinhos", "animales"]', 1, 1, 'Português', 10),
('Ciências', 'Sobre o sistema solar', 'Qual é o maior planeta do sistema solar?', '["Terra", "Marte", "Júpiter", "Saturno"]', 2, 2, 'Ciências', 15);

-- Insert sample daily message
INSERT INTO public.daily_messages (title, content, message_type, date) VALUES
('Mensagem Motivacional', 'Acredite em si mesmo e seja persistente. Cada exercício completado é um passo em direção ao seu objetivo!', 'motivational', CURRENT_DATE);