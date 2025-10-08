import { useEffect, useState } from 'react';
import { supabase } from '@/integrations/supabase/client';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Users, BookOpen, MessageCircle, TrendingUp } from 'lucide-react';

interface AdminStats {
  totalUsers: number;
  totalExercises: number;
  totalMessages: number;
  totalCompletions: number;
}

const AdminDashboard = () => {
  const [stats, setStats] = useState<AdminStats>({
    totalUsers: 0,
    totalExercises: 0,
    totalMessages: 0,
    totalCompletions: 0
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const [usersResult, exercisesResult, messagesResult, completionsResult] = await Promise.all([
          supabase.from('profiles').select('id', { count: 'exact', head: true }),
          supabase.from('exercises').select('id', { count: 'exact', head: true }),
          supabase.from('daily_messages').select('id', { count: 'exact', head: true }),
          supabase.from('user_exercises').select('id', { count: 'exact', head: true })
        ]);

        setStats({
          totalUsers: usersResult.count || 0,
          totalExercises: exercisesResult.count || 0,
          totalMessages: messagesResult.count || 0,
          totalCompletions: completionsResult.count || 0
        });
      } catch (error) {
        console.error('Error fetching admin stats:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchStats();
  }, []);

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
      </div>
    );
  }

  const statCards = [
    {
      title: "Usuários Totais",
      value: stats.totalUsers,
      description: "Usuários registrados na plataforma",
      icon: Users,
      color: "text-primary"
    },
    {
      title: "Exercícios",
      value: stats.totalExercises,
      description: "Exercícios disponíveis",
      icon: BookOpen,
      color: "text-accent"
    },
    {
      title: "Mensagens Diárias",
      value: stats.totalMessages,
      description: "Mensagens motivacionais criadas",
      icon: MessageCircle,
      color: "text-warning"
    },
    {
      title: "Exercícios Completos",
      value: stats.totalCompletions,
      description: "Total de exercícios realizados",
      icon: TrendingUp,
      color: "text-success"
    }
  ];

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-foreground">Painel Administrativo</h1>
        <p className="text-muted-foreground">Gerencie sua plataforma educacional</p>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        {statCards.map((stat, index) => (
          <Card key={index} className="shadow-card hover:shadow-elevated transition-smooth">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">{stat.title}</CardTitle>
              <stat.icon className={`h-4 w-4 ${stat.color}`} />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stat.value}</div>
              <p className="text-xs text-muted-foreground">{stat.description}</p>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
};

export default AdminDashboard;