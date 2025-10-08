import { useEffect, useState } from 'react';
import { supabase } from '@/integrations/supabase/client';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Plus, Edit, Trash2, BookOpen } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

interface Exercise {
  id: string;
  title: string;
  subject: string;
  difficulty: number;
  points: number;
  question: string;
  options: any;
  correct_answer: number;
}

const ExerciseManagement = () => {
  const [exercises, setExercises] = useState<Exercise[]>([]);
  const [loading, setLoading] = useState(true);
  const { toast } = useToast();

  useEffect(() => {
    fetchExercises();
  }, []);

  const fetchExercises = async () => {
    try {
      const { data, error } = await supabase
        .from('exercises')
        .select('*')
        .order('created_at', { ascending: false });

      if (error) throw error;
      setExercises(data || []);
    } catch (error) {
      console.error('Error fetching exercises:', error);
      toast({
        title: "Erro",
        description: "Erro ao carregar exercícios",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  const deleteExercise = async (id: string) => {
    if (!confirm('Tem certeza que deseja excluir este exercício?')) return;

    try {
      const { error } = await supabase
        .from('exercises')
        .delete()
        .eq('id', id);

      if (error) throw error;

      setExercises(prev => prev.filter(ex => ex.id !== id));
      toast({
        title: "Sucesso",
        description: "Exercício excluído com sucesso",
      });
    } catch (error) {
      console.error('Error deleting exercise:', error);
      toast({
        title: "Erro",
        description: "Erro ao excluir exercício",
        variant: "destructive",
      });
    }
  };

  const getDifficultyColor = (difficulty: number) => {
    switch (difficulty) {
      case 1: return 'bg-success text-success-foreground';
      case 2: return 'bg-warning text-warning-foreground';
      case 3: return 'bg-destructive text-destructive-foreground';
      default: return 'bg-muted text-muted-foreground';
    }
  };

  const getDifficultyText = (difficulty: number) => {
    switch (difficulty) {
      case 1: return 'Fácil';
      case 2: return 'Médio';
      case 3: return 'Difícil';
      default: return 'N/A';
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Gerenciar Exercícios</h1>
          <p className="text-muted-foreground">Adicione, edite ou remova exercícios</p>
        </div>
        <Button className="gap-2">
          <Plus className="h-4 w-4" />
          Novo Exercício
        </Button>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {exercises.map((exercise) => (
          <Card key={exercise.id} className="shadow-card hover:shadow-elevated transition-smooth">
            <CardHeader>
              <div className="flex justify-between items-start">
                <CardTitle className="text-lg line-clamp-2">{exercise.title}</CardTitle>
                <div className="flex gap-2">
                  <Button size="sm" variant="ghost">
                    <Edit className="h-4 w-4" />
                  </Button>
                  <Button 
                    size="sm" 
                    variant="ghost" 
                    onClick={() => deleteExercise(exercise.id)}
                    className="text-destructive hover:text-destructive"
                  >
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex gap-2 flex-wrap">
                <Badge variant="outline">{exercise.subject}</Badge>
                <Badge className={getDifficultyColor(exercise.difficulty)}>
                  {getDifficultyText(exercise.difficulty)}
                </Badge>
                <Badge variant="secondary">{exercise.points} pts</Badge>
              </div>
              <p className="text-sm text-muted-foreground line-clamp-3">
                {exercise.question}
              </p>
              <div className="text-xs text-muted-foreground">
                {Array.isArray(exercise.options) ? exercise.options.length : 0} opções disponíveis
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {exercises.length === 0 && (
        <Card className="text-center py-16">
          <CardContent>
            <BookOpen className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
            <h3 className="text-lg font-semibold">Nenhum exercício encontrado</h3>
            <p className="text-muted-foreground">Comece criando seu primeiro exercício</p>
            <Button className="mt-4 gap-2">
              <Plus className="h-4 w-4" />
              Criar Exercício
            </Button>
          </CardContent>
        </Card>
      )}
    </div>
  );
};

export default ExerciseManagement;