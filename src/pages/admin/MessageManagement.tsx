import { useEffect, useState } from 'react';
import { supabase } from '@/integrations/supabase/client';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Plus, Edit, Trash2, MessageCircle } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { format } from 'date-fns';
import { ptBR } from 'date-fns/locale';

interface DailyMessage {
  id: string;
  title: string;
  content: string;
  message_type: string | null;
  date: string;
  created_at: string;
}

const MessageManagement = () => {
  const [messages, setMessages] = useState<DailyMessage[]>([]);
  const [loading, setLoading] = useState(true);
  const { toast } = useToast();

  useEffect(() => {
    fetchMessages();
  }, []);

  const fetchMessages = async () => {
    try {
      const { data, error } = await supabase
        .from('daily_messages')
        .select('*')
        .order('date', { ascending: false });

      if (error) throw error;
      setMessages(data || []);
    } catch (error) {
      console.error('Error fetching messages:', error);
      toast({
        title: "Erro",
        description: "Erro ao carregar mensagens",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  const deleteMessage = async (id: string) => {
    if (!confirm('Tem certeza que deseja excluir esta mensagem?')) return;

    try {
      const { error } = await supabase
        .from('daily_messages')
        .delete()
        .eq('id', id);

      if (error) throw error;

      setMessages(prev => prev.filter(msg => msg.id !== id));
      toast({
        title: "Sucesso",
        description: "Mensagem excluída com sucesso",
      });
    } catch (error) {
      console.error('Error deleting message:', error);
      toast({
        title: "Erro",
        description: "Erro ao excluir mensagem",
        variant: "destructive",
      });
    }
  };

  const getMessageTypeColor = (type: string | null) => {
    switch (type) {
      case 'motivational': return 'bg-accent text-accent-foreground';
      case 'tip': return 'bg-primary text-primary-foreground';
      case 'challenge': return 'bg-warning text-warning-foreground';
      default: return 'bg-muted text-muted-foreground';
    }
  };

  const getMessageTypeText = (type: string | null) => {
    switch (type) {
      case 'motivational': return 'Motivacional';
      case 'tip': return 'Dica';
      case 'challenge': return 'Desafio';
      default: return 'Padrão';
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
          <h1 className="text-3xl font-bold text-foreground">Gerenciar Mensagens</h1>
          <p className="text-muted-foreground">Crie e gerencie mensagens diárias motivacionais</p>
        </div>
        <Button className="gap-2">
          <Plus className="h-4 w-4" />
          Nova Mensagem
        </Button>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {messages.map((message) => (
          <Card key={message.id} className="shadow-card hover:shadow-elevated transition-smooth">
            <CardHeader>
              <div className="flex justify-between items-start">
                <CardTitle className="text-lg line-clamp-2">{message.title}</CardTitle>
                <div className="flex gap-2">
                  <Button size="sm" variant="ghost">
                    <Edit className="h-4 w-4" />
                  </Button>
                  <Button 
                    size="sm" 
                    variant="ghost" 
                    onClick={() => deleteMessage(message.id)}
                    className="text-destructive hover:text-destructive"
                  >
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex gap-2 flex-wrap">
                <Badge className={getMessageTypeColor(message.message_type)}>
                  {getMessageTypeText(message.message_type)}
                </Badge>
                <Badge variant="outline">
                  {format(new Date(message.date), 'dd/MM/yyyy', { locale: ptBR })}
                </Badge>
              </div>
              <p className="text-sm text-muted-foreground line-clamp-4">
                {message.content}
              </p>
              <div className="text-xs text-muted-foreground">
                Criado em {format(new Date(message.created_at), 'dd/MM/yyyy', { locale: ptBR })}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {messages.length === 0 && (
        <Card className="text-center py-16">
          <CardContent>
            <MessageCircle className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
            <h3 className="text-lg font-semibold">Nenhuma mensagem encontrada</h3>
            <p className="text-muted-foreground">Comece criando sua primeira mensagem diária</p>
            <Button className="mt-4 gap-2">
              <Plus className="h-4 w-4" />
              Criar Mensagem
            </Button>
          </CardContent>
        </Card>
      )}
    </div>
  );
};

export default MessageManagement;