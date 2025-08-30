import AdminSidebar from "@/components/AdminSidebar";
import AdminHeader from "@/components/AdminHeader";
import { Card, CardContent } from "@/components/ui/card";
import { useQuery } from "@tanstack/react-query";
import { 
  Calendar, 
  Truck, 
  Archive, 
  DollarSign,
  Clock,
  CheckCircle,
  AlertTriangle
} from "lucide-react";

export default function Dashboard() {
  // Mock metrics - replace with real API calls
  const metrics = {
    scheduledServices: 24,
    activeVehicles: 8,
    occupiedBoxes: "15/20",
    monthlyRevenue: "€12,450"
  };

  const recentActivity = [
    {
      id: 1,
      type: "success",
      message: "Serviço de mudança concluído",
      time: "2 minutos atrás"
    },
    {
      id: 2,
      type: "info",
      message: "Novo cliente cadastrado",
      time: "15 minutos atrás"
    },
    {
      id: 3,
      type: "warning",
      message: "Box de armazenamento expira em 3 dias",
      time: "1 hora atrás"
    }
  ];

  const upcomingServices = [
    {
      id: 1,
      type: "Mudança Residencial",
      client: "Ana Silva",
      time: "09:00",
      date: "Amanhã"
    },
    {
      id: 2,
      type: "Transporte de Mercadorias",
      client: "Empresa XYZ",
      time: "14:30",
      date: "Amanhã"
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      <AdminSidebar />
      
      <main className="ml-64">
        <AdminHeader />
        
        <div className="p-6">
          {/* Metrics Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            <Card data-testid="card-metric-services">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-muted-foreground text-sm">Serviços Agendados</p>
                    <p className="text-2xl font-bold text-card-foreground" data-testid="text-scheduled-services">
                      {metrics.scheduledServices}
                    </p>
                  </div>
                  <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                    <Calendar className="w-6 h-6 text-primary" />
                  </div>
                </div>
              </CardContent>
            </Card>
            
            <Card data-testid="card-metric-vehicles">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-muted-foreground text-sm">Carrinhas Ativas</p>
                    <p className="text-2xl font-bold text-card-foreground" data-testid="text-active-vehicles">
                      {metrics.activeVehicles}
                    </p>
                  </div>
                  <div className="w-12 h-12 bg-green-500/10 rounded-lg flex items-center justify-center">
                    <Truck className="w-6 h-6 text-green-600" />
                  </div>
                </div>
              </CardContent>
            </Card>
            
            <Card data-testid="card-metric-boxes">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-muted-foreground text-sm">Boxes Ocupados</p>
                    <p className="text-2xl font-bold text-card-foreground" data-testid="text-occupied-boxes">
                      {metrics.occupiedBoxes}
                    </p>
                  </div>
                  <div className="w-12 h-12 bg-orange-500/10 rounded-lg flex items-center justify-center">
                    <Archive className="w-6 h-6 text-orange-600" />
                  </div>
                </div>
              </CardContent>
            </Card>
            
            <Card data-testid="card-metric-revenue">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-muted-foreground text-sm">Receita Mensal</p>
                    <p className="text-2xl font-bold text-card-foreground" data-testid="text-monthly-revenue">
                      {metrics.monthlyRevenue}
                    </p>
                  </div>
                  <div className="w-12 h-12 bg-blue-500/10 rounded-lg flex items-center justify-center">
                    <DollarSign className="w-6 h-6 text-blue-600" />
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
          
          {/* Recent Activity and Upcoming Services */}
          <div className="grid lg:grid-cols-2 gap-6">
            <Card data-testid="card-recent-activity">
              <CardContent className="p-6">
                <h3 className="text-lg font-semibold text-card-foreground mb-4">
                  Atividade Recente
                </h3>
                <div className="space-y-4">
                  {recentActivity.map((activity) => {
                    const icons = {
                      success: CheckCircle,
                      info: Clock,
                      warning: AlertTriangle
                    };
                    const colors = {
                      success: "text-green-600",
                      info: "text-blue-600", 
                      warning: "text-yellow-600"
                    };
                    const Icon = icons[activity.type as keyof typeof icons];
                    
                    return (
                      <div 
                        key={activity.id} 
                        className="flex items-center space-x-3"
                        data-testid={`activity-${activity.id}`}
                      >
                        <Icon className={`w-5 h-5 ${colors[activity.type as keyof typeof colors]}`} />
                        <div className="flex-1">
                          <p className="text-sm text-card-foreground" data-testid={`activity-message-${activity.id}`}>
                            {activity.message}
                          </p>
                          <p className="text-xs text-muted-foreground" data-testid={`activity-time-${activity.id}`}>
                            {activity.time}
                          </p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </CardContent>
            </Card>
            
            <Card data-testid="card-upcoming-services">
              <CardContent className="p-6">
                <h3 className="text-lg font-semibold text-card-foreground mb-4">
                  Próximos Serviços
                </h3>
                <div className="space-y-4">
                  {upcomingServices.map((service) => (
                    <div 
                      key={service.id} 
                      className="flex items-center justify-between p-3 bg-muted/50 rounded-lg"
                      data-testid={`service-${service.id}`}
                    >
                      <div>
                        <p className="font-medium text-card-foreground" data-testid={`service-type-${service.id}`}>
                          {service.type}
                        </p>
                        <p className="text-sm text-muted-foreground" data-testid={`service-client-${service.id}`}>
                          Cliente: {service.client}
                        </p>
                      </div>
                      <div className="text-right">
                        <p className="text-sm font-medium text-card-foreground" data-testid={`service-time-${service.id}`}>
                          {service.time}
                        </p>
                        <p className="text-xs text-muted-foreground" data-testid={`service-date-${service.id}`}>
                          {service.date}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>
    </div>
  );
}
