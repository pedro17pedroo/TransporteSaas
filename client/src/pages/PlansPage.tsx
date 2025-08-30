import PublicHeader from "@/components/PublicHeader";
import { useLanguage } from "@/components/LanguageProvider";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Check } from "lucide-react";
import { Link } from "wouter";

const plans = [
  {
    name: "plan.basic",
    price: "€50",
    description: "Perfeito para pequenas empresas iniciando sua transformação digital",
    features: [
      "Painel de Tráfego",
      "Agenda Comercial",
      "Gestão de Stock",
      "Backup Diário",
      "Suporte por Email",
      "Acesso Básico à API"
    ],
    popular: false,
    planId: "basic"
  },
  {
    name: "plan.professional",
    price: "€100",
    description: "Ideal para empresas em crescimento com necessidades operacionais aumentadas",
    features: [
      "Todos os recursos do Básico",
      "Agenda de Serviços",
      "Gestão de Armazenamento",
      "Suporte Prioritário",
      "API de Integração",
      "Relatórios Avançados"
    ],
    popular: true,
    planId: "professional"
  },
  {
    name: "plan.enterprise",
    price: "€200",
    description: "Solução completa para empresas estabelecidas com operações complexas",
    features: [
      "Todos os recursos do Profissional",
      "Tesouraria",
      "Suporte Prioritário",
      "API de Integração",
      "Relatórios Avançados",
      "Personalização de Marca"
    ],
    popular: false,
    planId: "enterprise"
  }
];

export default function PlansPage() {
  const { t } = useLanguage();

  return (
    <div className="min-h-screen bg-background">
      <PublicHeader />
      
      <main>
        <section className="py-20">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h1 className="text-4xl lg:text-5xl font-bold text-foreground mb-4" data-testid="text-plans-title">
                {t("plans.title")}
              </h1>
              <p className="text-xl text-muted-foreground max-w-2xl mx-auto" data-testid="text-plans-subtitle">
                {t("plans.subtitle")}
              </p>
            </div>
            
            <div className="grid lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
              {plans.map((plan, index) => (
                <Card 
                  key={plan.planId} 
                  className={`relative ${plan.popular ? 'border-2 border-primary' : ''}`}
                  data-testid={`card-plan-${plan.planId}`}
                >
                  {plan.popular && (
                    <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                      <Badge className="bg-primary text-primary-foreground" data-testid="badge-recommended">
                        {t("plan.recommended")}
                      </Badge>
                    </div>
                  )}
                  
                  <CardContent className="p-8">
                    <div className="text-center mb-8">
                      <h3 className="text-2xl font-bold text-card-foreground mb-2" data-testid={`text-plan-name-${plan.planId}`}>
                        {t(plan.name)}
                      </h3>
                      <div className="text-4xl font-bold text-card-foreground mb-2" data-testid={`text-plan-price-${plan.planId}`}>
                        {plan.price}
                        <span className="text-lg font-normal text-muted-foreground">/mês</span>
                      </div>
                      <p className="text-muted-foreground" data-testid={`text-plan-description-${plan.planId}`}>
                        {plan.description}
                      </p>
                    </div>
                    
                    <ul className="space-y-3 mb-8">
                      {plan.features.map((feature, featureIndex) => (
                        <li 
                          key={featureIndex} 
                          className="flex items-center text-card-foreground"
                          data-testid={`text-plan-feature-${plan.planId}-${featureIndex}`}
                        >
                          <Check className="w-5 h-5 text-green-600 mr-3 flex-shrink-0" />
                          {feature}
                        </li>
                      ))}
                    </ul>
                    
                    <Link href={`/checkout/review?plan=${plan.planId}`}>
                      <Button 
                        className={`w-full ${plan.popular ? 'bg-primary hover:bg-primary/90' : ''}`}
                        variant={plan.popular ? "default" : "secondary"}
                        data-testid={`button-select-plan-${plan.planId}`}
                      >
                        {t("plan.select")}
                      </Button>
                    </Link>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
