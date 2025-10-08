import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Switch } from '@/components/ui/switch';
import { Label } from '@/components/ui/label';
import { useAdaptiveLearning } from '@/hooks/useAdaptiveLearning';
import { Brain, Target, Clock, Bell } from 'lucide-react';

interface AdaptiveLearningSetupProps {
  onComplete: () => void;
}

export function AdaptiveLearningSetup({ onComplete }: AdaptiveLearningSetupProps) {
  const { availablePaths, createUserPreferences, assignLearningPath } = useAdaptiveLearning();
  const [learningGoal, setLearningGoal] = useState('');
  const [preferredDifficulty, setPreferredDifficulty] = useState(2);
  const [studyTimePreference, setStudyTimePreference] = useState('noite');
  const [notificationsEnabled, setNotificationsEnabled] = useState(true);
  const [isCreating, setIsCreating] = useState(false);

  const goalOptions = [
    { value: 'diminuir_ansiedade', label: 'Diminuir Ansiedade', icon: '🧘‍♀️', description: 'Técnicas para reduzir ansiedade e encontrar paz mental' },
    { value: 'aprender_mais_rapido', label: 'Aprender Mais Rápido', icon: '🚀', description: 'Métodos para otimizar o aprendizado e absorção de conhecimento' },
    { value: 'melhorar_foco', label: 'Melhorar Foco', icon: '🎯', description: 'Exercícios para melhorar concentração e produtividade' }
  ];

  const difficultyOptions = [
    { value: 1, label: 'Iniciante', description: 'Conceitos básicos e exercícios simples' },
    { value: 2, label: 'Intermediário', description: 'Exercícios moderados com mais profundidade' },
    { value: 3, label: 'Avançado', description: 'Desafios complexos e análises detalhadas' },
    { value: 4, label: 'Expert', description: 'Exercícios de alta complexidade' },
    { value: 5, label: 'Mestre', description: 'Máximo desafio e profundidade' }
  ];

  const timeOptions = [
    { value: 'manha', label: 'Manhã', icon: '🌅' },
    { value: 'tarde', label: 'Tarde', icon: '☀️' },
    { value: 'noite', label: 'Noite', icon: '🌙' }
  ];

  const handleComplete = async () => {
    if (!learningGoal) return;

    setIsCreating(true);
    
    // Create user preferences
    const preferences = await createUserPreferences({
      learning_goal: learningGoal,
      preferred_difficulty: preferredDifficulty,
      study_time_preference: studyTimePreference,
      notification_enabled: notificationsEnabled
    });

    if (preferences) {
      // Find and assign appropriate learning path
      const matchingPath = availablePaths.find(path => path.goal_type === learningGoal);
      if (matchingPath) {
        await assignLearningPath(matchingPath.id);
      }
      onComplete();
    }
    
    setIsCreating(false);
  };

  const selectedGoal = goalOptions.find(option => option.value === learningGoal);

  return (
    <div className="max-w-2xl mx-auto p-6 space-y-6">
      <div className="text-center space-y-2">
        <Brain className="mx-auto h-12 w-12 text-primary" />
        <h1 className="text-3xl font-bold">Bem-vindo ao UpMind Adaptativo!</h1>
        <p className="text-muted-foreground">
          Vamos personalizar sua experiência de aprendizado para maximizar seus resultados
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Target className="h-5 w-5" />
            Qual é o seu objetivo principal?
          </CardTitle>
          <CardDescription>
            Escolha o foco que mais se alinha com o que você quer alcançar
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid gap-3">
            {goalOptions.map((option) => (
              <div
                key={option.value}
                className={`p-4 border rounded-lg cursor-pointer transition-all ${
                  learningGoal === option.value 
                    ? 'border-primary bg-primary/5' 
                    : 'border-border hover:border-primary/50'
                }`}
                onClick={() => setLearningGoal(option.value)}
              >
                <div className="flex items-start gap-3">
                  <span className="text-2xl">{option.icon}</span>
                  <div className="flex-1">
                    <h3 className="font-semibold">{option.label}</h3>
                    <p className="text-sm text-muted-foreground">{option.description}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {learningGoal && (
        <>
          <Card>
            <CardHeader>
              <CardTitle>Nível de Dificuldade Inicial</CardTitle>
              <CardDescription>
                Escolha o nível que melhor representa seu conhecimento atual
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Select value={preferredDifficulty.toString()} onValueChange={(value) => setPreferredDifficulty(parseInt(value))}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {difficultyOptions.map((option) => (
                    <SelectItem key={option.value} value={option.value.toString()}>
                      <div>
                        <div className="font-medium">{option.label}</div>
                        <div className="text-sm text-muted-foreground">{option.description}</div>
                      </div>
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Clock className="h-5 w-5" />
                Horário Preferido de Estudo
              </CardTitle>
              <CardDescription>
                Quando você prefere estudar? Isso nos ajuda a enviar mensagens no momento certo
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-3 gap-3">
                {timeOptions.map((option) => (
                  <div
                    key={option.value}
                    className={`p-3 border rounded-lg cursor-pointer text-center transition-all ${
                      studyTimePreference === option.value 
                        ? 'border-primary bg-primary/5' 
                        : 'border-border hover:border-primary/50'
                    }`}
                    onClick={() => setStudyTimePreference(option.value)}
                  >
                    <div className="text-2xl mb-1">{option.icon}</div>
                    <div className="text-sm font-medium">{option.label}</div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Bell className="h-5 w-5" />
                Notificações
              </CardTitle>
              <CardDescription>
                Receba mensagens motivacionais e lembretes personalizados
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex items-center space-x-2">
                <Switch 
                  id="notifications" 
                  checked={notificationsEnabled}
                  onCheckedChange={setNotificationsEnabled}
                />
                <Label htmlFor="notifications">
                  Ativar notificações adaptativas
                </Label>
              </div>
            </CardContent>
          </Card>
        </>
      )}

      {learningGoal && selectedGoal && (
        <Card className="border-primary">
          <CardHeader>
            <CardTitle className="text-primary">Sua Trilha Personalizada</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-start gap-3">
              <span className="text-2xl">{selectedGoal.icon}</span>
              <div>
                <h3 className="font-semibold">{selectedGoal.label}</h3>
                <p className="text-sm text-muted-foreground mb-3">{selectedGoal.description}</p>
                <div className="text-sm space-y-1">
                  <p><strong>Nível:</strong> {difficultyOptions[preferredDifficulty - 1]?.label}</p>
                  <p><strong>Horário:</strong> {timeOptions.find(t => t.value === studyTimePreference)?.label}</p>
                  <p><strong>Notificações:</strong> {notificationsEnabled ? 'Ativadas' : 'Desativadas'}</p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      <div className="flex justify-center">
        <Button 
          onClick={handleComplete} 
          disabled={!learningGoal || isCreating}
          size="lg"
          className="px-8"
        >
          {isCreating ? 'Configurando...' : 'Começar Jornada Adaptativa'}
        </Button>
      </div>
    </div>
  );
}