import { useLanguage } from "@/components/LanguageProvider";
import { useTheme } from "@/components/ThemeProvider";
import { useAuth } from "@/components/AuthProvider";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { Badge } from "@/components/ui/badge";
import { Check, CreditCard, ArrowLeft, Moon, Sun } from "lucide-react";
import { Link, useLocation, useRoute } from "wouter";
import { useState } from "react";

const steps = [
  { id: 1, name: "checkout.review", path: "review" },
  { id: 2, name: "checkout.payment", path: "payment" },
  { id: 3, name: "checkout.confirmation", path: "confirmation" },
  { id: 4, name: "checkout.complete", path: "complete" },
];

const planDetails = {
  basic: {
    name: "Básico",
    price: "€50",
    features: [
      "Painel de Tráfego",
      "Agenda Comercial", 
      "Gestão de Stock",
      "Backup Diário",
      "Suporte por Email",
      "Acesso Básico à API"
    ]
  },
  professional: {
    name: "Profissional",
    price: "€100",
    features: [
      "Todos os recursos do Básico",
      "Agenda de Serviços",
      "Gestão de Armazenamento",
      "Suporte Prioritário",
      "API de Integração",
      "Relatórios Avançados"
    ]
  },
  enterprise: {
    name: "Empresarial",
    price: "€200",
    features: [
      "Todos os recursos do Profissional",
      "Tesouraria",
      "Suporte Prioritário",
      "API de Integração",
      "Relatórios Avançados",
      "Personalização de Marca"
    ]
  }
};

export default function CheckoutFlow() {
  const { t } = useLanguage();
  const { theme, toggleTheme } = useTheme();
  const { isAuthenticated } = useAuth();
  const [location] = useLocation();
  const [match, params] = useRoute("/checkout/:step");
  
  const urlParams = new URLSearchParams(window.location.search);
  const selectedPlan = urlParams.get('plan') || 'professional';
  const currentStep = params?.step || 'review';
  
  const getCurrentStepNumber = () => {
    const step = steps.find(s => s.path === currentStep);
    return step?.id || 1;
  };

  const plan = planDetails[selectedPlan as keyof typeof planDetails];

  const renderStepIndicator = () => (
    <div className="flex items-center space-x-8">
      {steps.map((step) => {
        const isActive = getCurrentStepNumber() === step.id;
        const isCompleted = getCurrentStepNumber() > step.id;
        
        return (
          <div key={step.id} className="flex items-center">
            <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
              isActive 
                ? 'bg-primary text-primary-foreground' 
                : isCompleted
                ? 'bg-green-600 text-white'
                : 'bg-muted text-muted-foreground'
            }`}>
              {isCompleted ? <Check className="w-4 h-4" /> : step.id}
            </div>
            <span className={`ml-2 text-sm ${
              isActive ? 'text-foreground' : 'text-muted-foreground'
            }`}>
              {t(step.name)}
            </span>
          </div>
        );
      })}
    </div>
  );

  const renderReviewStep = () => (
    <section className="py-20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-2xl">
        <div className="text-center mb-8">
          <h2 className="text-3xl font-bold text-foreground mb-4" data-testid="text-review-title">
            Revisão do Plano
          </h2>
        </div>
        
        <Card>
          <CardContent className="p-8">
            <div className="mb-6">
              <h3 className="text-2xl font-bold text-card-foreground mb-2" data-testid="text-selected-plan-name">
                {plan.name}
              </h3>
              <div className="text-3xl font-bold text-card-foreground" data-testid="text-selected-plan-price">
                {plan.price}
                <span className="text-lg font-normal text-muted-foreground">/mês</span>
              </div>
            </div>
            
            <div className="space-y-3 mb-8">
              {plan.features.map((feature, index) => (
                <div key={index} className="flex items-center text-card-foreground" data-testid={`text-plan-feature-${index}`}>
                  <Check className="w-5 h-5 text-green-600 mr-3" />
                  {feature}
                </div>
              ))}
            </div>
            
            <Link href={`/checkout/payment?plan=${selectedPlan}`}>
              <Button className="w-full" data-testid="button-continue-payment">
                Continuar para Pagamento
              </Button>
            </Link>
          </CardContent>
        </Card>
      </div>
    </section>
  );

  const renderPaymentStep = () => (
    <section className="py-20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-2xl">
        <div className="space-y-8">
          <Card>
            <CardContent className="p-6">
              <h3 className="text-xl font-semibold text-card-foreground mb-4" data-testid="text-company-info-title">
                Informações da Empresa
              </h3>
              <div className="grid gap-4">
                <div>
                  <Label htmlFor="company-name">Nome da Empresa</Label>
                  <Input 
                    id="company-name"
                    type="text" 
                    placeholder="Nome da sua empresa"
                    data-testid="input-company-name"
                  />
                </div>
                <div>
                  <Label htmlFor="nif">NIF</Label>
                  <Input 
                    id="nif"
                    type="text" 
                    placeholder="Número de Identificação Fiscal"
                    data-testid="input-nif"
                  />
                </div>
                <div>
                  <Label htmlFor="email">Email</Label>
                  <Input 
                    id="email"
                    type="email" 
                    placeholder="email@empresa.com"
                    data-testid="input-email"
                  />
                </div>
              </div>
            </CardContent>
          </Card>
          
          <Card>
            <CardContent className="p-6">
              <h3 className="text-xl font-semibold text-card-foreground mb-4" data-testid="text-payment-method-title">
                Método de Pagamento
              </h3>
              
              <div className="grid grid-cols-2 gap-4 mb-6">
                <Button 
                  variant="outline" 
                  className="p-4 h-auto border-2 border-primary bg-primary/5"
                  data-testid="button-payment-card"
                >
                  <CreditCard className="w-6 h-6 mr-2" />
                  Cartão de Crédito
                </Button>
                <Button 
                  variant="outline" 
                  className="p-4 h-auto"
                  data-testid="button-payment-transfer"
                >
                  <ArrowLeft className="w-6 h-6 mr-2" />
                  Transferência Bancária
                </Button>
              </div>
              
              <div className="space-y-4">
                <div>
                  <Label htmlFor="card-number">Número do Cartão</Label>
                  <Input 
                    id="card-number"
                    type="text" 
                    placeholder="1234 5678 9012 3456"
                    data-testid="input-card-number"
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="expiry">Data de Validade</Label>
                    <Input 
                      id="expiry"
                      type="text" 
                      placeholder="MM/AA"
                      data-testid="input-expiry"
                    />
                  </div>
                  <div>
                    <Label htmlFor="cvv">CVV</Label>
                    <Input 
                      id="cvv"
                      type="text" 
                      placeholder="123"
                      data-testid="input-cvv"
                    />
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
          
          <Link href={`/checkout/confirmation?plan=${selectedPlan}`}>
            <Button className="w-full" data-testid="button-finalize-payment">
              Finalizar Pagamento
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );

  const renderConfirmationStep = () => (
    <section className="py-20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-2xl">
        <div className="text-center">
          <div className="w-16 h-16 bg-green-100 dark:bg-green-900 rounded-full flex items-center justify-center mx-auto mb-6">
            <Check className="w-8 h-8 text-green-600" />
          </div>
          <h2 className="text-3xl font-bold text-foreground mb-4" data-testid="text-payment-confirmed">
            Pagamento Confirmado!
          </h2>
          <p className="text-muted-foreground mb-8" data-testid="text-confirmation-message">
            Obrigado por escolher nossos serviços. Você receberá um email com mais informações.
          </p>
          
          <Link href={`/checkout/complete?plan=${selectedPlan}`}>
            <Button data-testid="button-continue-complete">
              Continuar para Concluir
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );

  const renderCompleteStep = () => (
    <section className="py-20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-2xl">
        <Card>
          <CardContent className="p-8">
            <h2 className="text-2xl font-bold text-card-foreground mb-6" data-testid="text-email-verification-title">
              Verificação de Email
            </h2>
            
            <div className="space-y-4">
              <div>
                <Label htmlFor="verification-code">Código de Verificação</Label>
                <div className="flex items-center">
                  <Input 
                    id="verification-code"
                    type="email" 
                    value="admin@excelso.com" 
                    readOnly 
                    className="flex-1 rounded-r-none bg-muted"
                    data-testid="input-verification-email"
                  />
                  <Button 
                    className="rounded-l-none"
                    data-testid="button-resend-code"
                  >
                    Reenviar
                  </Button>
                </div>
              </div>
              
              <div>
                <Label htmlFor="password">Senha</Label>
                <Input 
                  id="password"
                  type="password" 
                  placeholder="••••••"
                  data-testid="input-password"
                />
              </div>
              
              <div>
                <Label htmlFor="confirm-password">Confirmar Senha</Label>
                <Input 
                  id="confirm-password"
                  type="password" 
                  placeholder="Confirme sua senha"
                  data-testid="input-confirm-password"
                />
              </div>
            </div>
            
            <Link href="/admin">
              <Button className="w-full mt-6" data-testid="button-finalize-registration">
                Finalizar Cadastro
              </Button>
            </Link>
          </CardContent>
        </Card>
      </div>
    </section>
  );

  const renderCurrentStep = () => {
    switch (currentStep) {
      case 'review':
        return renderReviewStep();
      case 'payment':
        return renderPaymentStep();
      case 'confirmation':
        return renderConfirmationStep();
      case 'complete':
        return renderCompleteStep();
      default:
        return renderReviewStep();
    }
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border bg-background">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <Link href="/">
              <h1 className="text-xl font-bold text-foreground cursor-pointer" data-testid="link-checkout-logo">
                {t("app.name")}
              </h1>
            </Link>
            
            {/* Progress Steps */}
            {renderStepIndicator()}
            
            <div className="flex items-center space-x-4">
              <Button 
                variant="ghost" 
                size="icon" 
                onClick={toggleTheme}
                data-testid="button-checkout-theme-toggle"
              >
                {theme === "dark" ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
              </Button>
              
              <Link href={isAuthenticated ? "/admin/dashboard" : "/login"}>
                <Button variant="outline" data-testid="button-checkout-login">
                  {isAuthenticated ? "Dashboard" : t("nav.login")}
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main>
        {renderCurrentStep()}
      </main>
    </div>
  );
}
