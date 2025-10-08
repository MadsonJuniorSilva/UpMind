import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { Heart, Mail, Phone, MapPin } from "lucide-react";

const Footer = () => {
  const footerSections = [
    {
      title: "Produto",
      links: [
        { name: "Funcionalidades", href: "#features" },
        { name: "Preços", href: "#pricing" },
        { name: "Demo", href: "#demo" },
        { name: "Aplicativo Mobile", href: "#mobile" }
      ]
    },
    {
      title: "Recursos",
      links: [
        { name: "Blog", href: "/blog" },
        { name: "Tutoriais", href: "/tutorials" },
        { name: "Webinars", href: "/webinars" },
        { name: "Comunidade", href: "/community" }
      ]
    },
    {
      title: "Suporte",
      links: [
        { name: "Central de Ajuda", href: "/help" },
        { name: "Contato", href: "/contact" },
        { name: "Status", href: "/status" },
        { name: "Feedback", href: "/feedback" }
      ]
    },
    {
      title: "Empresa",
      links: [
        { name: "Sobre Nós", href: "/about" },
        { name: "Carreiras", href: "/careers" },
        { name: "Imprensa", href: "/press" },
        { name: "Parcerias", href: "/partners" }
      ]
    }
  ];

  return (
    <footer className="bg-card border-t border-border">
      <div className="container mx-auto px-4 py-16">
        {/* Main footer content */}
        <div className="grid lg:grid-cols-6 gap-8 mb-12">
          {/* Brand section */}
          <div className="lg:col-span-2 space-y-6">
            <div>
              <h3 className="text-2xl font-bold text-primary mb-2">UpMind</h3>
              <p className="text-muted-foreground leading-relaxed">
                Transformando a educação através de tecnologia inovadora e 
                metodologias comprovadas de aprendizado.
              </p>
            </div>
            
            <div className="space-y-3">
              <div className="flex items-center gap-3 text-sm text-muted-foreground">
                <Mail className="w-4 h-4" />
                <span>contato@upmind.com.br</span>
              </div>
              <div className="flex items-center gap-3 text-sm text-muted-foreground">
                <Phone className="w-4 h-4" />
                <span>(11) 99999-9999</span>
              </div>
              <div className="flex items-center gap-3 text-sm text-muted-foreground">
                <MapPin className="w-4 h-4" />
                <span>São Paulo, SP - Brasil</span>
              </div>
            </div>

            <div className="flex gap-4">
              <Button variant="outline" size="sm">
                Instagram
              </Button>
              <Button variant="outline" size="sm">
                LinkedIn
              </Button>
              <Button variant="outline" size="sm">
                YouTube
              </Button>
            </div>
          </div>

          {/* Links sections */}
          {footerSections.map((section, index) => (
            <div key={index} className="space-y-4">
              <h4 className="font-semibold text-foreground">{section.title}</h4>
              <ul className="space-y-3">
                {section.links.map((link, linkIndex) => (
                  <li key={linkIndex}>
                    <a 
                      href={link.href} 
                      className="text-sm text-muted-foreground hover:text-primary transition-smooth"
                    >
                      {link.name}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <Separator className="mb-8" />

        {/* Bottom section */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="flex flex-col md:flex-row items-center gap-4 text-sm text-muted-foreground">
            <span>© 2024 UpMind. Todos os direitos reservados.</span>
            <div className="flex gap-4">
              <a href="/privacy" className="hover:text-primary transition-smooth">
                Política de Privacidade
              </a>
              <a href="/terms" className="hover:text-primary transition-smooth">
                Termos de Uso
              </a>
              <a href="/cookies" className="hover:text-primary transition-smooth">
                Cookies
              </a>
            </div>
          </div>
          
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <span>Feito com</span>
            <Heart className="w-4 h-4 text-red-500" />
            <span>para educadores e estudantes</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;