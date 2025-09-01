import { useTheme } from "@/components/ThemeProvider";
import { useLanguage } from "@/components/LanguageProvider";
import { useAuth } from "@/components/AuthProvider";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Moon, Sun } from "lucide-react";
import { Link } from "wouter";

export default function PublicHeader() {
  const { theme, toggleTheme } = useTheme();
  const { language, setLanguage, t } = useLanguage();
  const { user, isAuthenticated } = useAuth();

  return (
    <header className="border-b border-border bg-background sticky top-0 z-50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex-shrink-0">
            <Link href="/">
              <h1 className="text-xl font-bold text-foreground cursor-pointer" data-testid="link-logo">
                {t("app.name")}
              </h1>
            </Link>
          </div>
          
          <nav className="hidden md:flex items-center space-x-8">
            <Link href="/">
              <a className="text-muted-foreground hover:text-foreground transition-colors" data-testid="link-home">
                {t("nav.home")}
              </a>
            </Link>
            <Link href="/#about">
              <a className="text-muted-foreground hover:text-foreground transition-colors" data-testid="link-about">
                {t("nav.about")}
              </a>
            </Link>
            <Link href="/plans">
              <a className="text-muted-foreground hover:text-foreground transition-colors" data-testid="link-plans">
                {t("nav.plans")}
              </a>
            </Link>
          </nav>
          
          <div className="flex items-center space-x-4">
            <Select value={language} onValueChange={setLanguage} data-testid="select-language">
              <SelectTrigger className="w-16 bg-transparent border-none">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="pt">PT</SelectItem>
                <SelectItem value="en">EN</SelectItem>
                <SelectItem value="es">ES</SelectItem>
              </SelectContent>
            </Select>
            
            <Button 
              variant="ghost" 
              size="icon" 
              onClick={toggleTheme}
              data-testid="button-theme-toggle"
            >
              {theme === "dark" ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
            </Button>
            
            <Link href={isAuthenticated ? "/admin/dashboard" : "/login"}>
              <Button data-testid="button-login">
                {isAuthenticated ? "Dashboard" : t("nav.login")}
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </header>
  );
}
