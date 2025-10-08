import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { BookOpen, Trophy, TrendingUp, MessageCircle, Bell, User } from "lucide-react";
import progressImage from "@/assets/progress-feature.jpg";
import exercisesImage from "@/assets/exercises-feature.jpg";
import rankingImage from "@/assets/ranking-feature.jpg";

const Features = () => {
  const features = [
    {
      icon: BookOpen,
      title: "Exercícios Interativos",
      description: "Pratique após cada aula com exercícios personalizados que se adaptam ao seu ritmo de aprendizado.",
      image: exercisesImage,
      color: "text-primary"
    },
    {
      icon: TrendingUp,
      title: "Acompanhamento de Progresso",
      description: "Visualize seu desempenho, tempo de estudo e conquistas em dashboards intuitivos.",
      image: progressImage,
      color: "text-accent"
    },
    {
      icon: Trophy,
      title: "Ranking Motivacional",
      description: "Compete de forma saudável com outros estudantes e alcance o topo do ranking.",
      image: rankingImage,
      color: "text-warning"
    },
    {
      icon: MessageCircle,
      title: "Mensagens Diárias",
      description: "Receba dicas motivacionais, versículos inspiradores e conteúdo educativo todos os dias.",
      color: "text-primary"
    },
    {
      icon: Bell,
      title: "Notificações Inteligentes",
      description: "Lembretes personalizados para manter sua rotina de estudos sempre em dia.",
      color: "text-accent"
    },
    {
      icon: User,
      title: "Perfil Personalizado",
      description: "Acompanhe suas estatísticas pessoais e customize sua experiência de aprendizado.",
      color: "text-warning"
    }
  ];

  return (
    <section className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16 space-y-4">
          <h2 className="text-4xl lg:text-5xl font-bold text-foreground">
            Funcionalidades que
            <span className="block text-primary">aceleram seu aprendizado</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Descubra como o UpMind combina tecnologia e pedagogia para criar 
            uma experiência de aprendizado única e eficaz.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <Card key={index} className="group hover:shadow-elevated transition-smooth border-border/50 hover:border-primary/20">
              <CardHeader className="space-y-4">
                {feature.image && (
                  <div className="relative overflow-hidden rounded-lg">
                    <img 
                      src={feature.image} 
                      alt={feature.title}
                      className="w-full h-48 object-cover group-hover:scale-105 transition-smooth"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent"></div>
                  </div>
                )}
                <div className="flex items-center gap-3">
                  <div className={`p-3 rounded-xl bg-muted ${feature.color}`}>
                    <feature.icon className="w-6 h-6" />
                  </div>
                  <CardTitle className="text-xl">{feature.title}</CardTitle>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground leading-relaxed">
                  {feature.description}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="text-center mt-16">
          <Button size="lg" variant="premium" className="text-lg px-8 py-4">
            Explorar Todas as Funcionalidades
          </Button>
        </div>
      </div>
    </section>
  );
};

export default Features;