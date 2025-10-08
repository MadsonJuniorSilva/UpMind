import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { CheckCircle, XCircle, Star } from 'lucide-react';
import { supabase } from '@/integrations/supabase/client';
import { useAuth } from '@/hooks/useAuth';
import { useToast } from '@/hooks/use-toast';

interface Exercise {
  id: string;
  title: string;
  description?: string;
  question: string;
  options: string[];
  correct_answer: number;
  difficulty: number;
  subject: string;
  points: number;
}

interface ExerciseCardProps {
  exercise: Exercise;
  onComplete: () => void;
}

export default function ExerciseCard({ exercise, onComplete }: ExerciseCardProps) {
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [startTime] = useState(Date.now());
  const { user } = useAuth();
  const { toast } = useToast();

  const handleSubmit = async () => {
    if (selectedAnswer === null || !user) return;

    setIsLoading(true);
    const timeTaken = Math.floor((Date.now() - startTime) / 1000);
    const isCorrect = selectedAnswer === exercise.correct_answer;
    const pointsEarned = isCorrect ? exercise.points : 0;

    try {
      const { error } = await supabase
        .from('user_exercises')
        .insert({
          user_id: user.id,
          exercise_id: exercise.id,
          is_correct: isCorrect,
          time_taken: timeTaken,
          points_earned: pointsEarned
        });

      if (error) {
        toast({
          title: "Erro",
          description: "Não foi possível salvar sua resposta.",
          variant: "destructive"
        });
      } else {
        toast({
          title: isCorrect ? "Correto! 🎉" : "Ops! 😔",
          description: isCorrect 
            ? `Você ganhou ${pointsEarned} pontos!`
            : "Tente novamente na próxima vez.",
          variant: isCorrect ? "default" : "destructive"
        });
        setIsSubmitted(true);
        onComplete();
      }
    } catch (error) {
      toast({
        title: "Erro",
        description: "Ocorreu um erro inesperado.",
        variant: "destructive"
      });
    } finally {
      setIsLoading(false);
    }
  };

  const getDifficultyStars = (difficulty: number) => {
    return Array.from({ length: 5 }, (_, i) => (
      <Star
        key={i}
        className={`w-4 h-4 ${
          i < difficulty ? 'text-warning fill-current' : 'text-muted-foreground'
        }`}
      />
    ));
  };

  return (
    <Card className="border-border/50 hover:shadow-elevated transition-smooth">
      <CardHeader>
        <div className="flex items-start justify-between">
          <div className="space-y-2">
            <CardTitle className="text-xl">{exercise.title}</CardTitle>
            {exercise.description && (
              <p className="text-sm text-muted-foreground">{exercise.description}</p>
            )}
          </div>
          <div className="flex flex-col items-end gap-2">
            <Badge variant="outline" className="text-xs">
              {exercise.subject}
            </Badge>
            <div className="flex items-center gap-1">
              {getDifficultyStars(exercise.difficulty)}
            </div>
            <span className="text-sm text-primary font-medium">
              {exercise.points} pts
            </span>
          </div>
        </div>
      </CardHeader>
      
      <CardContent className="space-y-6">
        <div className="bg-muted/50 p-4 rounded-lg">
          <h3 className="font-medium mb-3">{exercise.question}</h3>
          
          <div className="space-y-3">
            {exercise.options.map((option, index) => (
              <button
                key={index}
                onClick={() => !isSubmitted && setSelectedAnswer(index)}
                disabled={isSubmitted}
                className={`w-full p-3 text-left rounded-lg border transition-smooth ${
                  selectedAnswer === index
                    ? isSubmitted
                      ? index === exercise.correct_answer
                        ? 'border-green-500 bg-green-50 text-green-700'
                        : 'border-red-500 bg-red-50 text-red-700'
                      : 'border-primary bg-primary/10'
                    : isSubmitted && index === exercise.correct_answer
                    ? 'border-green-500 bg-green-50 text-green-700'
                    : 'border-border hover:border-primary/50 bg-background'
                }`}
              >
                <div className="flex items-center justify-between">
                  <span>{option}</span>
                  {isSubmitted && (
                    <>
                      {index === exercise.correct_answer && (
                        <CheckCircle className="w-5 h-5 text-green-600" />
                      )}
                      {selectedAnswer === index && index !== exercise.correct_answer && (
                        <XCircle className="w-5 h-5 text-red-600" />
                      )}
                    </>
                  )}
                </div>
              </button>
            ))}
          </div>
        </div>

        {!isSubmitted && (
          <Button
            onClick={handleSubmit}
            disabled={selectedAnswer === null || isLoading}
            className="w-full"
          >
            {isLoading ? "Enviando..." : "Enviar Resposta"}
          </Button>
        )}
      </CardContent>
    </Card>
  );
}