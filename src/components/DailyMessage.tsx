import { useEffect, useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { MessageCircle, BookOpen, Heart } from 'lucide-react';
import { supabase } from '@/integrations/supabase/client';

interface DailyMessageData {
  id: string;
  title: string;
  content: string;
  message_type: 'motivational' | 'educational' | 'verse';
  date: string;
}

export default function DailyMessage() {
  const [message, setMessage] = useState<DailyMessageData | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchDailyMessage();
  }, []);

  const fetchDailyMessage = async () => {
    try {
      const today = new Date().toISOString().split('T')[0];
      
      const { data, error } = await supabase
        .from('daily_messages')
        .select('*')
        .eq('date', today)
        .single();

      if (error && error.code !== 'PGRST116') {
        console.error('Error fetching daily message:', error);
      } else if (data) {
        setMessage(data as DailyMessageData);
      }
    } catch (error) {
      console.error('Error:', error);
    } finally {
      setLoading(false);
    }
  };

  const getIcon = () => {
    switch (message?.message_type) {
      case 'educational':
        return <BookOpen className="w-5 h-5" />;
      case 'verse':
        return <Heart className="w-5 h-5" />;
      default:
        return <MessageCircle className="w-5 h-5" />;
    }
  };

  const getTypeLabel = () => {
    switch (message?.message_type) {
      case 'educational':
        return 'Educacional';
      case 'verse':
        return 'Versículo';
      default:
        return 'Motivacional';
    }
  };

  const getTypeColor = () => {
    switch (message?.message_type) {
      case 'educational':
        return 'text-accent';
      case 'verse':
        return 'text-warning';
      default:
        return 'text-primary';
    }
  };

  if (loading) {
    return (
      <Card className="border-border/50">
        <CardHeader>
          <div className="animate-pulse space-y-2">
            <div className="h-4 bg-muted rounded w-1/3"></div>
            <div className="h-6 bg-muted rounded w-2/3"></div>
          </div>
        </CardHeader>
        <CardContent>
          <div className="animate-pulse space-y-2">
            <div className="h-4 bg-muted rounded"></div>
            <div className="h-4 bg-muted rounded w-5/6"></div>
          </div>
        </CardContent>
      </Card>
    );
  }

  if (!message) {
    return (
      <Card className="border-border/50">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <MessageCircle className="w-5 h-5 text-primary" />
            Mensagem do Dia
          </CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-muted-foreground">
            Nenhuma mensagem disponível para hoje. Volte amanhã para uma nova inspiração!
          </p>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="border-border/50 bg-gradient-to-br from-background via-background to-accent/5">
      <CardHeader>
        <div className="flex items-start justify-between">
          <CardTitle className="flex items-center gap-2">
            <span className={getTypeColor()}>{getIcon()}</span>
            {message.title}
          </CardTitle>
          <Badge variant="outline" className="text-xs">
            {getTypeLabel()}
          </Badge>
        </div>
      </CardHeader>
      <CardContent>
        <p className="text-foreground leading-relaxed">
          {message.content}
        </p>
        <div className="mt-4 pt-4 border-t border-border/30">
          <p className="text-xs text-muted-foreground">
            Mensagem de {new Date(message.date).toLocaleDateString('pt-BR', {
              weekday: 'long',
              year: 'numeric',
              month: 'long',
              day: 'numeric'
            })}
          </p>
        </div>
      </CardContent>
    </Card>
  );
}