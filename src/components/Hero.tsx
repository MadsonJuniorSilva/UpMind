import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import heroImage from "@/assets/hero-education.jpg";

const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center bg-gradient-hero overflow-hidden">
      {/* Background pattern */}
      <div className="absolute inset-0 bg-grid-pattern opacity-10"></div>
      
      <div className="container mx-auto px-4 py-20 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left content */}
          <div className="text-center lg:text-left space-y-8">
            <div className="space-y-4">
              <h1 className="text-5xl lg:text-7xl font-bold text-primary-foreground leading-tight">
                Transforme seu
                <span className="block bg-gradient-to-r from-accent-glow to-accent bg-clip-text text-transparent">
                  aprendizado
                </span>
              </h1>
              <p className="text-xl lg:text-2xl text-primary-foreground/80 max-w-2xl">
                O UpMind é a plataforma educacional que combina exercícios interativos, 
                acompanhamento de progresso e motivação diária para acelerar seus estudos.
              </p>
            </div>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <Button size="lg" variant="hero" className="text-lg px-8 py-4" asChild>
                <Link to="/auth">Começar Gratuitamente</Link>
              </Button>
              <Button size="lg" variant="outline" className="text-lg px-8 py-4 border-primary-foreground/20 text-primary-foreground hover:bg-primary-foreground/10">
                Ver Demonstração
              </Button>
            </div>
            
            <div className="flex items-center justify-center lg:justify-start gap-8 text-primary-foreground/60">
              <div className="text-center">
                <div className="text-2xl font-bold text-primary-foreground">10k+</div>
                <div className="text-sm">Estudantes ativos</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-primary-foreground">95%</div>
                <div className="text-sm">Taxa de aprovação</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-primary-foreground">4.9★</div>
                <div className="text-sm">Avaliação média</div>
              </div>
            </div>
          </div>
          
          {/* Right image */}
          <div className="relative">
            <div className="relative rounded-2xl overflow-hidden shadow-elevated">
              <img 
                src={heroImage} 
                alt="Estudantes aprendendo com UpMind" 
                className="w-full h-auto"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-primary/20 to-transparent"></div>
            </div>
            
            {/* Floating cards */}
            <div className="absolute -top-4 -right-4 bg-card rounded-xl p-4 shadow-card border">
              <div className="flex items-center gap-3">
                <div className="w-3 h-3 bg-success rounded-full animate-pulse"></div>
                <span className="text-sm font-medium">Meta diária concluída!</span>
              </div>
            </div>
            
            <div className="absolute -bottom-4 -left-4 bg-card rounded-xl p-4 shadow-card border">
              <div className="text-sm text-muted-foreground">Progresso hoje</div>
              <div className="text-2xl font-bold text-primary">87%</div>
            </div>
          </div>
        </div>
      </div>
      
      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-primary-foreground/30 rounded-full flex justify-center">
          <div className="w-1 h-3 bg-primary-foreground/50 rounded-full mt-2"></div>
        </div>
      </div>
    </section>
  );
};

export default Hero;