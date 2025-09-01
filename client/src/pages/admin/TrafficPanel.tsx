import AdminSidebar from "@/components/AdminSidebar";
import AdminHeader from "@/components/AdminHeader";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import TrafficMap from "@/components/TrafficMap";

export default function TrafficPanel() {
  // Mock vehicle data com coordenadas de Luanda, Angola
  const vehicles = [
    {
      id: 1,
      name: "Carrinha 001",
      driver: "João Silva",
      status: "in_progress" as const,
      statusLabel: "Em Andamento",
      color: "green",
      lat: -8.8200,
      lng: 13.2350
    },
    {
      id: 2,
      name: "Carrinha 002", 
      driver: "Maria Costa",
      status: "completed" as const,
      statusLabel: "Concluído",
      color: "blue",
      lat: -8.8500,
      lng: 13.2900
    },
    {
      id: 3,
      name: "Carrinha 003",
      driver: "Pedro Santos", 
      status: "delayed" as const,
      statusLabel: "Atrasado",
      color: "yellow",
      lat: -8.8100,
      lng: 13.2700
    }
  ];

  const stats = {
    active: 3,
    completed: 12,
    distance: "245 km"
  };

  return (
    <div className="min-h-screen bg-background">
      <AdminSidebar />
      
      <main className="ml-64">
        <AdminHeader />
        
        <div className="p-6">
          <div className="grid lg:grid-cols-3 gap-6 h-full">
            {/* Map Area */}
            <div className="lg:col-span-2">
              <Card className="h-96 lg:h-full relative overflow-hidden" data-testid="card-traffic-map">
                <CardContent className="p-0 h-full">
                  <TrafficMap 
                    vehicles={vehicles} 
                    className="w-full h-full"
                  />
                </CardContent>
              </Card>
            </div>
            
            {/* Vehicle List and Statistics */}
            <div className="space-y-4">
              <Card data-testid="card-active-vehicles">
                <CardContent className="p-4">
                  <h3 className="text-lg font-semibold text-card-foreground mb-4">
                    Veículos Ativos
                  </h3>
                  
                  <div className="space-y-3">
                    {vehicles.map((vehicle) => (
                      <div 
                        key={vehicle.id} 
                        className="flex items-center justify-between p-3 bg-muted/50 rounded-lg"
                        data-testid={`vehicle-${vehicle.id}`}
                      >
                        <div>
                          <div className="font-medium text-card-foreground" data-testid={`vehicle-name-${vehicle.id}`}>
                            {vehicle.name}
                          </div>
                          <div className="text-sm text-muted-foreground" data-testid={`vehicle-driver-${vehicle.id}`}>
                            {vehicle.driver}
                          </div>
                        </div>
                        <div className="flex items-center">
                          <div className={`w-3 h-3 bg-${vehicle.color}-500 rounded-full mr-2`}></div>
                          <Badge 
                            variant="secondary" 
                            className={`text-${vehicle.color}-600`}
                            data-testid={`vehicle-status-${vehicle.id}`}
                          >
                            {vehicle.statusLabel}
                          </Badge>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
              
              {/* Statistics */}
              <Card data-testid="card-traffic-stats">
                <CardContent className="p-4">
                  <h3 className="text-lg font-semibold text-card-foreground mb-4">
                    Estatísticas Hoje
                  </h3>
                  <div className="space-y-3">
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Serviços Ativos</span>
                      <span className="font-semibold text-card-foreground" data-testid="stat-active">
                        {stats.active}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Concluídos</span>
                      <span className="font-semibold text-green-600" data-testid="stat-completed">
                        {stats.completed}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Distância Total</span>
                      <span className="font-semibold text-card-foreground" data-testid="stat-distance">
                        {stats.distance}
                      </span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
