import React, { useEffect, useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { useAdaptiveLearning } from '@/hooks/useAdaptiveLearning';
import { useUserProgress } from '@/hooks/useUserProgress';
import { Brain, Target, TrendingUp, Star, Award, Zap } from 'lucide-react';
import DailyMessage from './DailyMessage';

interface AdaptiveDashboardProps {
  onStartExercises: () => void;
}

export function AdaptiveDashboard({ onStartExercises }: AdaptiveDashboardProps) {
  const { preferences, currentPath, getAdaptativeMessage } = useAdaptiveLearning();
  const { progress } = useUserProgress();
  const [adaptiveMessage, setAdaptiveMessage] = useState<string>('');

  const goalIcons = {
    'diminuir_ansiedade': '🧘‍♀️',
    'aprender_mais_rapido': '🚀',
    'melhorar_foco': '🎯'
  };

  const goalNames = {
    'diminuir_ansiedade': 'Diminuir Ansiedade',
    'aprender_mais_rapido': 'Aprender Mais Rápido',
    'melhorar_foco': 'Melhorar Foco'
  };

  const getDifficultyColor = (difficulty: number) => {
    const colors = {
      1: 'bg-green-500',
      2: 'bg-blue-500',
      3: 'bg-yellow-500',
      4: 'bg-orange-500',
      5: 'bg-red-500'
    };
    return colors[difficulty as keyof typeof colors] || 'bg-gray-500';
  };

  const getDifficultyLabel = (difficulty: number) => {
    const labels = {
      1: 'Iniciante',
      2: 'Intermediário',
      3: 'Avançado',
      4: 'Expert',
      5: 'Mestre'
    };
    return labels[difficulty as keyof typeof labels] || 'Desconhecido';
  };

  useEffect(() => {
    if (progress && getAdaptativeMessage) {
      // Check user performance to show appropriate message
      if (progress.current_streak > 5) {
        const message = getAdaptativeMessage('high_performance');
        if (message) setAdaptiveMessage(message.content);
      } else if (progress.current_streak === 0) {
        const message = getAdaptativeMessage('streak_broken');
        if (message) setAdaptiveMessage(message.content);
      } else {
        const message = getAdaptativeMessage('milestone');
        if (message) setAdaptiveMessage(message.content);
      }
    }
  }, [progress, getAdaptativeMessage]);

  if (!preferences || !currentPath) {
    return null;
  }

  const goalType = preferences.learning_goal as keyof typeof goalIcons;
  const currentDifficulty = currentPath.current_difficulty;
  const pathProgress = currentPath.progress_percentage;

  return (
    <div className="space-y-6">
      {/* Adaptive Message */}
      {adaptiveMessage && (
        <Card className="border-primary bg-primary/5">
          <CardContent className="pt-6">
            <div className="flex items-start gap-3">
              <Brain className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
              <p className="text-sm font-medium">{adaptiveMessage}</p>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Current Learning Path */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Target className="h-5 w-5" />
            Sua Trilha de Aprendizado
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center gap-3">
            <span className="text-3xl">{goalIcons[goalType]}</span>
            <div className="flex-1">
              <h3 className="font-semibold text-lg">{currentPath.learning_paths.name}</h3>
              <p className="text-sm text-muted-foreground">{currentPath.learning_paths.description}</p>
            </div>
            <Badge variant="secondary" className="flex items-center gap-1">
              <Star className="h-3 w-3" />
              {goalNames[goalType]}
            </Badge>
          </div>

          <div className="space-y-2">
            <div className="flex justify-between text-sm">
              <span>Progresso da Trilha</span>
              <span>{Math.round(pathProgress)}%</span>
            </div>
            <Progress value={pathProgress} className="h-2" />
          </div>

          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="text-sm font-medium">Nível Atual:</span>
              <Badge variant="outline" className="flex items-center gap-1">
                <div className={`w-2 h-2 rounded-full ${getDifficultyColor(currentDifficulty)}`} />
                {getDifficultyLabel(currentDifficulty)}
              </Badge>
            </div>
            <div className="text-sm text-muted-foreground">
              {currentPath.learning_paths.exercises_per_week} exercícios/semana
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Performance Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center gap-2">
              <TrendingUp className="h-5 w-5 text-green-500" />
              <div>
                <p className="text-2xl font-bold">{progress?.total_exercises_completed || 0}</p>
                <p className="text-sm text-muted-foreground">Exercícios Concluídos</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center gap-2">
              <Zap className="h-5 w-5 text-yellow-500" />
              <div>
                <p className="text-2xl font-bold">{progress?.current_streak || 0}</p>
                <p className="text-sm text-muted-foreground">Sequência Atual</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center gap-2">
              <Award className="h-5 w-5 text-purple-500" />
              <div>
                <p className="text-2xl font-bold">{progress?.total_points || 0}</p>
                <p className="text-sm text-muted-foreground">Pontos Totais</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Daily Message */}
      <DailyMessage />

      {/* Action Button */}
      <Card>
        <CardContent className="pt-6">
          <div className="text-center space-y-4">
            <h3 className="text-lg font-semibold">Pronto para continuar sua jornada?</h3>
            <p className="text-sm text-muted-foreground">
              Os exercícios se adaptarão ao seu nível atual: {getDifficultyLabel(currentDifficulty)}
            </p>
            <Button onClick={onStartExercises} size="lg" className="px-8">
              Fazer Exercícios Adaptativos
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}