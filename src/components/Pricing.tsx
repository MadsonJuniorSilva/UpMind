import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Check, Star } from "lucide-react";

const Pricing = () => {
  const navigate = useNavigate();
  const plans = [
    {
      name: "Gratuito",
      price: "R$ 0",
      period: "/mês",
      description: "Perfeito para começar sua jornada de aprendizado",
      features: [
        "Acesso a aulas básicas",
        "Exercícios limitados",
        "Mensagens diárias",
        "Perfil básico",
        "Suporte por email"
      ],
      limitations: [
        "Máximo 5 aulas por mês",
        "10 exercícios por semana",
        "Sem acesso ao ranking"
      ],
      buttonText: "Começar Gratuitamente",
      buttonVariant: "outline" as const,
      popular: false
    },
    {
      name: "Premium Mensal",
      price: "R$ 29,90",
      period: "/mês",
      description: "Acesso completo para estudantes dedicados",
      features: [
        "Acesso ilimitado a todas as aulas",
        "Exercícios personalizados ilimitados",
        "Mensagens diárias premium",
        "Acompanhamento completo de progresso",
        "Ranking competitivo",
        "Notificações inteligentes",
        "Perfil personalizado completo",
        "Suporte prioritário 24/7",
        "Relatórios detalhados de desempenho"
      ],
      buttonText: "Assinar Premium",
      buttonVariant: "premium" as const,
      popular: true
    },
    {
      name: "Premium Anual",
      price: "R$ 299,90",
      period: "/ano",
      originalPrice: "R$ 358,80",
      description: "Máximo valor com desconto exclusivo",
      features: [
        "Tudo do Premium Mensal",
        "2 meses gratuitos",
        "Recompensas especiais no ranking",
        "Acesso antecipado a novos conteúdos",
        "Certificados de conclusão",
        "Sessões de mentoria mensais",
        "Backup automático do progresso",
        "Modo offline para exercícios"
      ],
      buttonText: "Economizar 17%",
      buttonVariant: "success" as const,
      popular: false,
      savings: "Economize R$ 58,90"
    }
  ];

  return (
    <section className="py-20 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16 space-y-4">
          <h2 className="text-4xl lg:text-5xl font-bold text-foreground">
            Escolha o plano ideal
            <span className="block text-primary">para seu aprendizado</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Comece gratuitamente e evolua conforme suas necessidades. 
            Todos os planos incluem nossa garantia de satisfação de 30 dias.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {plans.map((plan, index) => (
            <Card 
              key={index} 
              className={`relative group hover:shadow-elevated transition-smooth ${
                plan.popular 
                  ? 'border-primary shadow-card scale-105' 
                  : 'border-border/50 hover:border-primary/20'
              }`}
            >
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                  <div className="bg-gradient-primary text-primary-foreground px-4 py-2 rounded-full text-sm font-medium flex items-center gap-2">
                    <Star className="w-4 h-4" />
                    Mais Popular
                  </div>
                </div>
              )}

              {plan.savings && (
                <div className="absolute -top-4 right-4">
                  <div className="bg-gradient-success text-success-foreground px-3 py-1 rounded-full text-sm font-medium">
                    {plan.savings}
                  </div>
                </div>
              )}

              <CardHeader className="text-center space-y-4 pb-8">
                <CardTitle className="text-2xl font-bold">{plan.name}</CardTitle>
                <div className="space-y-2">
                  <div className="flex items-baseline justify-center gap-2">
                    <span className="text-4xl font-bold text-primary">{plan.price}</span>
                    <span className="text-muted-foreground">{plan.period}</span>
                  </div>
                  {plan.originalPrice && (
                    <div className="text-sm text-muted-foreground">
                      <span className="line-through">{plan.originalPrice}</span>
                    </div>
                  )}
                </div>
                <CardDescription className="text-base">
                  {plan.description}
                </CardDescription>
              </CardHeader>

              <CardContent className="space-y-6">
                <div className="space-y-3">
                  {plan.features.map((feature, featureIndex) => (
                    <div key={featureIndex} className="flex items-start gap-3">
                      <Check className="w-5 h-5 text-success mt-0.5 flex-shrink-0" />
                      <span className="text-sm text-foreground">{feature}</span>
                    </div>
                  ))}
                </div>

                {plan.limitations && (
                  <div className="pt-4 border-t border-border">
                    <div className="text-sm text-muted-foreground space-y-2">
                      <div className="font-medium">Limitações:</div>
                      {plan.limitations.map((limitation, limitIndex) => (
                        <div key={limitIndex} className="text-xs">
                          • {limitation}
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                <Button 
                  size="lg" 
                  variant={plan.buttonVariant}
                  className="w-full text-base py-6"
                  onClick={() => {
                    if (plan.name === "Gratuito") {
                      navigate('/dashboard');
                    }
                  }}
                >
                  {plan.buttonText}
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="text-center mt-16 space-y-4">
          <p className="text-muted-foreground">
            💳 Aceitamos cartão de crédito, PIX e boleto bancário
          </p>
          <p className="text-sm text-muted-foreground">
            🔒 Seus dados estão seguros com criptografia de ponta a ponta
          </p>
        </div>
      </div>
    </section>
  );
};

export default Pricing;