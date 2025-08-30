import { useLanguage } from "@/components/LanguageProvider";
import { cn } from "@/lib/utils";
import { 
  LayoutDashboard, 
  MapPin, 
  Calendar, 
  Truck, 
  Archive, 
  Users, 
  Package, 
  CreditCard, 
  Settings 
} from "lucide-react";
import { Link, useLocation } from "wouter";

const menuItems = [
  { href: "/admin/dashboard", icon: LayoutDashboard, key: "admin.dashboard" },
  { href: "/admin/traffic", icon: MapPin, key: "admin.traffic" },
  { href: "/admin/commercial", icon: Calendar, key: "admin.commercial" },
  { href: "/admin/services", icon: Truck, key: "admin.services" },
  { href: "/admin/storage", icon: Archive, key: "admin.storage" },
  { href: "/admin/administrative", icon: Users, key: "admin.administrative" },
  { href: "/admin/stock", icon: Package, key: "admin.stock" },
  { href: "/admin/treasury", icon: CreditCard, key: "admin.treasury" },
  { href: "/admin/settings", icon: Settings, key: "admin.settings" },
];

export default function AdminSidebar() {
  const { t } = useLanguage();
  const [location] = useLocation();

  return (
    <aside className="fixed left-0 top-0 z-40 w-64 h-screen bg-sidebar border-r border-sidebar-border">
      <div className="flex flex-col h-full">
        <div className="flex items-center justify-center h-16 border-b border-sidebar-border">
          <h1 className="text-lg font-bold text-sidebar-foreground" data-testid="text-admin-title">
            {t("app.name")}
          </h1>
        </div>
        
        <nav className="flex-1 px-4 py-6 overflow-y-auto">
          <ul className="space-y-2">
            {menuItems.map((item) => {
              const isActive = location === item.href;
              const Icon = item.icon;
              
              return (
                <li key={item.href}>
                  <Link href={item.href}>
                    <a 
                      className={cn(
                        "flex items-center px-4 py-2 rounded-md transition-colors",
                        isActive 
                          ? "text-sidebar-primary bg-sidebar-accent" 
                          : "text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-primary"
                      )}
                      data-testid={`link-${item.key.split('.')[1]}`}
                    >
                      <Icon className="w-5 h-5 mr-3" />
                      {t(item.key)}
                    </a>
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>
      </div>
    </aside>
  );
}
