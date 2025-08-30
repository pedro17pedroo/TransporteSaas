import { useTheme } from "@/components/ThemeProvider";
import { useLanguage } from "@/components/LanguageProvider";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Moon, Sun } from "lucide-react";
import { useLocation } from "wouter";

const pageTitles: Record<string, string> = {
  "/admin": "Dashboard",
  "/admin/dashboard": "Dashboard",
  "/admin/traffic": "admin.traffic",
  "/admin/commercial": "admin.commercial",
  "/admin/services": "admin.services",
  "/admin/storage": "admin.storage",
  "/admin/administrative": "admin.administrative",
  "/admin/stock": "admin.stock",
  "/admin/treasury": "admin.treasury",
  "/admin/settings": "admin.settings",
};

export default function AdminHeader() {
  const { theme, toggleTheme } = useTheme();
  const { language, setLanguage, t } = useLanguage();
  const [location] = useLocation();

  const getPageTitle = () => {
    const titleKey = pageTitles[location];
    return titleKey?.startsWith("admin.") ? t(titleKey) : titleKey || "Dashboard";
  };

  const handleLogout = () => {
    // TODO: Implement logout logic
    window.location.href = "/";
  };

  return (
    <header className="bg-background border-b border-border h-16 flex items-center justify-between px-6">
      <div>
        <h2 className="text-xl font-semibold text-foreground" data-testid="text-page-title">
          {getPageTitle()}
        </h2>
      </div>
      
      <div className="flex items-center space-x-4">
        <Select value={language} onValueChange={setLanguage} data-testid="select-admin-language">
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
          data-testid="button-admin-theme-toggle"
        >
          {theme === "dark" ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
        </Button>
        
        <div className="flex items-center space-x-3">
          <span className="text-sm text-muted-foreground" data-testid="text-admin-user">
            Admin User
          </span>
          <Button 
            variant="secondary" 
            size="sm" 
            onClick={handleLogout}
            data-testid="button-admin-logout"
          >
            {t("admin.logout")}
          </Button>
        </div>
      </div>
    </header>
  );
}
