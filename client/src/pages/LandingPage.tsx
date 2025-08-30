import PublicHeader from "@/components/PublicHeader";
import { useLanguage } from "@/components/LanguageProvider";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { 
  MapPin, 
  Calendar, 
  Archive, 
  Users, 
  Package, 
  CreditCard,
  ArrowRight
} from "lucide-react";
import { Link } from "wouter";

const modules = [
  {
    icon: MapPin,
    titleKey: "module.traffic.title",
    descriptionKey: "module.traffic.description",
  },
  {
    icon: Calendar,
    titleKey: "module.commercial.title",
    descriptionKey: "module.commercial.description",
  },
  {
    icon: Archive,
    titleKey: "module.storage.title",
    descriptionKey: "module.storage.description",
  },
  {
    icon: Users,
    titleKey: "module.admin.title",
    descriptionKey: "module.admin.description",
  },
  {
    icon: Package,
    titleKey: "module.stock.title",
    descriptionKey: "module.stock.description",
  },
  {
    icon: CreditCard,
    titleKey: "module.treasury.title",
    descriptionKey: "module.treasury.description",
  },
];

export default function LandingPage() {
  const { t } = useLanguage();

  return (
    <div className="min-h-screen bg-background">
      <PublicHeader />
      
      <main>
        {/* Hero Section */}
        <section className="hero-bg py-20 lg:py-32">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-4xl mx-auto">
              <h1 className="text-4xl lg:text-6xl font-bold text-foreground mb-6" data-testid="text-hero-title">
                {t("hero.title").split("facilidade")[0]}
                <span className="text-primary">facilidade</span>
              </h1>
              <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto" data-testid="text-hero-subtitle">
                {t("hero.subtitle")}
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link href="/plans">
                  <Button size="lg" className="text-lg" data-testid="button-hero-cta">
                    {t("hero.cta")}
                    <ArrowRight className="ml-2 h-5 w-5" />
                  </Button>
                </Link>
                <Button 
                  variant="outline" 
                  size="lg" 
                  className="text-lg"
                  data-testid="button-hero-demo"
                >
                  {t("hero.demo")}
                </Button>
              </div>
            </div>
            
            {/* Hero Image */}
            <div className="mt-16 max-w-5xl mx-auto">
              <img 
                src="https://images.unsplash.com/photo-1556075798-4825dfaaf498?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1200&h=600" 
                alt="Dashboard de gestão de transportes" 
                className="rounded-xl shadow-2xl w-full h-auto border border-border"
                data-testid="img-hero"
              />
            </div>
          </div>
        </section>

        {/* Modules Section */}
        <section className="py-20 bg-muted/30" id="about">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-4" data-testid="text-modules-title">
                {t("modules.title")}
              </h2>
              <p className="text-xl text-muted-foreground max-w-2xl mx-auto" data-testid="text-modules-subtitle">
                {t("modules.subtitle")}
              </p>
            </div>
            
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {modules.map((module, index) => {
                const Icon = module.icon;
                return (
                  <Card key={index} className="hover:shadow-lg transition-shadow" data-testid={`card-module-${index}`}>
                    <CardContent className="p-6">
                      <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                        <Icon className="w-6 h-6 text-primary" />
                      </div>
                      <h3 className="text-xl font-semibold text-card-foreground mb-2" data-testid={`text-module-title-${index}`}>
                        {t(module.titleKey)}
                      </h3>
                      <p className="text-muted-foreground" data-testid={`text-module-description-${index}`}>
                        {t(module.descriptionKey)}
                      </p>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="bg-primary rounded-2xl p-12 text-center">
              <h2 className="text-3xl lg:text-4xl font-bold text-primary-foreground mb-4" data-testid="text-cta-title">
                {t("cta.title")}
              </h2>
              <p className="text-xl text-primary-foreground/80 mb-8 max-w-2xl mx-auto" data-testid="text-cta-subtitle">
                {t("cta.subtitle")}
              </p>
              <Link href="/plans">
                <Button 
                  variant="secondary" 
                  size="lg" 
                  className="text-lg"
                  data-testid="button-cta"
                >
                  {t("cta.button")}
                </Button>
              </Link>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-muted py-12 border-t border-border">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-8">
            <div>
              <h3 className="font-bold text-foreground mb-4" data-testid="text-footer-title">
                {t("app.name")}
              </h3>
              <p className="text-muted-foreground text-sm">
                Soluções de transporte inteligentes para sua empresa
              </p>
            </div>
            <div>
              <h4 className="font-semibold text-foreground mb-4">Links Úteis</h4>
              <ul className="space-y-2 text-sm">
                <li>
                  <a href="#" className="text-muted-foreground hover:text-foreground transition-colors">
                    Sobre
                  </a>
                </li>
                <li>
                  <Link href="/plans">
                    <a className="text-muted-foreground hover:text-foreground transition-colors">
                      Preços
                    </a>
                  </Link>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-foreground mb-4">Contato</h4>
              <ul className="space-y-2 text-sm">
                <li className="text-muted-foreground">contato@apptransport.com</li>
                <li className="text-muted-foreground">(11) 9999-9999</li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-foreground mb-4">Redes Sociais</h4>
              <ul className="space-y-2 text-sm">
                <li>
                  <a href="#" className="text-muted-foreground hover:text-foreground transition-colors">
                    LinkedIn
                  </a>
                </li>
                <li>
                  <a href="#" className="text-muted-foreground hover:text-foreground transition-colors">
                    Instagram
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
