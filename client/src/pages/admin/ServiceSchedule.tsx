import AdminSidebar from "@/components/AdminSidebar";
import AdminHeader from "@/components/AdminHeader";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useState } from "react";
import { 
  Calendar, 
  Plus, 
  Clock, 
  Truck, 
  Package2,
  MapPin,
  User,
  Euro
} from "lucide-react";
import { insertServiceSchema } from "@shared/schema";
import { apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";

const serviceFormSchema = insertServiceSchema.extend({
  scheduledDate: z.string().min(1, "Data é obrigatória"),
  price: z.string().optional(),
});

export default function ServiceSchedule() {
  const [isAddServiceOpen, setIsAddServiceOpen] = useState(false);
  const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split('T')[0]);
  const { toast } = useToast();
  const queryClient = useQueryClient();

  const { data: services = [], isLoading: servicesLoading } = useQuery({
    queryKey: ["/api/services"],
  });

  const { data: clients = [], isLoading: clientsLoading } = useQuery({
    queryKey: ["/api/clients"],
  });

  const { data: vehicles = [], isLoading: vehiclesLoading } = useQuery({
    queryKey: ["/api/vehicles"],
  });

  const addServiceMutation = useMutation({
    mutationFn: async (data: z.infer<typeof serviceFormSchema>) => {
      const response = await apiRequest("POST", "/api/services", {
        ...data,
        scheduledDate: new Date(data.scheduledDate),
        price: data.price ? parseFloat(data.price) : undefined,
      });
      return response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/services"] });
      setIsAddServiceOpen(false);
      toast({ title: "Serviço agendado com sucesso" });
    },
    onError: () => {
      toast({ title: "Erro ao agendar serviço", variant: "destructive" });
    },
  });

  const updateServiceStatus = useMutation({
    mutationFn: async ({ id, status }: { id: string; status: string }) => {
      const response = await apiRequest("PUT", `/api/services/${id}`, { status });
      return response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/services"] });
      toast({ title: "Status atualizado com sucesso" });
    },
    onError: () => {
      toast({ title: "Erro ao atualizar status", variant: "destructive" });
    },
  });

  const form = useForm<z.infer<typeof serviceFormSchema>>({
    resolver: zodResolver(serviceFormSchema),
    defaultValues: {
      clientId: "",
      vehicleId: "",
      type: "moving",
      status: "scheduled",
      scheduledDate: "",
      description: "",
      price: "",
    },
  });

  const onSubmit = (data: z.infer<typeof serviceFormSchema>) => {
    addServiceMutation.mutate(data);
  };

  const getServicesForDate = (date: string) => {
    return services.filter((service: any) => {
      const serviceDate = new Date(service.scheduledDate).toISOString().split('T')[0];
      return serviceDate === date;
    });
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "scheduled": return "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-300";
      case "in_progress": return "bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-300";
      case "completed": return "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300";
      case "cancelled": return "bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-300";
      default: return "bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-300";
    }
  };

  const getStatusLabel = (status: string) => {
    switch (status) {
      case "scheduled": return "Agendado";
      case "in_progress": return "Em Andamento";
      case "completed": return "Concluído";
      case "cancelled": return "Cancelado";
      default: return status;
    }
  };

  const getTypeLabel = (type: string) => {
    switch (type) {
      case "moving": return "Mudança";
      case "transport": return "Transporte";
      default: return type;
    }
  };

  const getTypeIcon = (type: string) => {
    switch (type) {
      case "moving": return Package2;
      case "transport": return Truck;
      default: return Package2;
    }
  };

  const selectedDateServices = getServicesForDate(selectedDate);

  return (
    <div className="min-h-screen bg-background">
      <AdminSidebar />
      
      <main className="ml-64">
        <AdminHeader />
        
        <div className="p-6">
          {/* Header */}
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-2xl font-bold text-foreground">Agenda de Serviços</h2>
            <Dialog open={isAddServiceOpen} onOpenChange={setIsAddServiceOpen}>
              <DialogTrigger asChild>
                <Button data-testid="button-add-service">
                  <Plus className="w-4 h-4 mr-2" />
                  Novo Serviço
                </Button>
              </DialogTrigger>
              <DialogContent className="max-w-md">
                <DialogHeader>
                  <DialogTitle>Agendar Novo Serviço</DialogTitle>
                </DialogHeader>
                <Form {...form}>
                  <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
                    <FormField
                      control={form.control}
                      name="clientId"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Cliente</FormLabel>
                          <FormControl>
                            <Select onValueChange={field.onChange} value={field.value}>
                              <SelectTrigger data-testid="select-client">
                                <SelectValue placeholder="Selecione um cliente" />
                              </SelectTrigger>
                              <SelectContent>
                                {clients.map((client: any) => (
                                  <SelectItem key={client.id} value={client.id}>
                                    {client.name}
                                  </SelectItem>
                                ))}
                              </SelectContent>
                            </Select>
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={form.control}
                      name="type"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Tipo de Serviço</FormLabel>
                          <FormControl>
                            <Select onValueChange={field.onChange} value={field.value}>
                              <SelectTrigger data-testid="select-service-type">
                                <SelectValue />
                              </SelectTrigger>
                              <SelectContent>
                                <SelectItem value="moving">Mudança</SelectItem>
                                <SelectItem value="transport">Transporte</SelectItem>
                              </SelectContent>
                            </Select>
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={form.control}
                      name="vehicleId"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Veículo</FormLabel>
                          <FormControl>
                            <Select onValueChange={field.onChange} value={field.value}>
                              <SelectTrigger data-testid="select-vehicle">
                                <SelectValue placeholder="Selecione um veículo" />
                              </SelectTrigger>
                              <SelectContent>
                                {vehicles.map((vehicle: any) => (
                                  <SelectItem key={vehicle.id} value={vehicle.id}>
                                    {vehicle.name} - {vehicle.licensePlate}
                                  </SelectItem>
                                ))}
                              </SelectContent>
                            </Select>
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={form.control}
                      name="scheduledDate"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Data e Hora</FormLabel>
                          <FormControl>
                            <Input 
                              type="datetime-local" 
                              {...field} 
                              data-testid="input-service-date"
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={form.control}
                      name="price"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Preço (€)</FormLabel>
                          <FormControl>
                            <Input 
                              type="number" 
                              step="0.01"
                              placeholder="0.00"
                              {...field} 
                              data-testid="input-service-price"
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={form.control}
                      name="description"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Descrição</FormLabel>
                          <FormControl>
                            <Textarea {...field} data-testid="textarea-service-description" />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <Button 
                      type="submit" 
                      className="w-full" 
                      disabled={addServiceMutation.isPending}
                      data-testid="button-submit-service"
                    >
                      {addServiceMutation.isPending ? "Agendando..." : "Agendar Serviço"}
                    </Button>
                  </form>
                </Form>
              </DialogContent>
            </Dialog>
          </div>

          <div className="grid lg:grid-cols-4 gap-6">
            {/* Date Selector and Service List */}
            <div className="lg:col-span-3 space-y-6">
              {/* Date Selector */}
              <Card data-testid="card-date-selector">
                <CardHeader>
                  <CardTitle className="text-lg">Selecionar Data</CardTitle>
                </CardHeader>
                <CardContent>
                  <Input
                    type="date"
                    value={selectedDate}
                    onChange={(e) => setSelectedDate(e.target.value)}
                    className="max-w-xs"
                    data-testid="input-date-selector"
                  />
                </CardContent>
              </Card>

              {/* Services for Selected Date */}
              <Card data-testid="card-daily-services">
                <CardHeader>
                  <CardTitle className="text-lg">
                    Serviços para {new Date(selectedDate + 'T00:00:00').toLocaleDateString("pt-BR")}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  {servicesLoading ? (
                    <div className="text-center py-8">
                      <p className="text-muted-foreground">Carregando serviços...</p>
                    </div>
                  ) : selectedDateServices.length === 0 ? (
                    <div className="text-center py-8">
                      <Calendar className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
                      <p className="text-muted-foreground">Nenhum serviço agendado para esta data</p>
                    </div>
                  ) : (
                    <div className="space-y-4">
                      {selectedDateServices.map((service: any) => {
                        const client = clients.find((c: any) => c.id === service.clientId);
                        const vehicle = vehicles.find((v: any) => v.id === service.vehicleId);
                        const TypeIcon = getTypeIcon(service.type);
                        
                        return (
                          <div
                            key={service.id}
                            className="p-4 border border-border rounded-lg space-y-3"
                            data-testid={`service-${service.id}`}
                          >
                            <div className="flex justify-between items-start">
                              <div className="flex-1">
                                <div className="flex items-center gap-2 mb-2">
                                  <TypeIcon className="w-5 h-5 text-primary" />
                                  <h4 className="font-medium text-card-foreground">
                                    {getTypeLabel(service.type)}
                                  </h4>
                                  <Badge className={getStatusColor(service.status)}>
                                    {getStatusLabel(service.status)}
                                  </Badge>
                                </div>
                                
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-2 text-sm text-muted-foreground">
                                  <p className="flex items-center">
                                    <User className="w-4 h-4 mr-2" />
                                    {client?.name || "Cliente não encontrado"}
                                  </p>
                                  <p className="flex items-center">
                                    <Clock className="w-4 h-4 mr-2" />
                                    {new Date(service.scheduledDate).toLocaleTimeString("pt-BR", {
                                      hour: "2-digit",
                                      minute: "2-digit"
                                    })}
                                  </p>
                                  {vehicle && (
                                    <p className="flex items-center">
                                      <Truck className="w-4 h-4 mr-2" />
                                      {vehicle.name}
                                    </p>
                                  )}
                                  {service.price && (
                                    <p className="flex items-center">
                                      <Euro className="w-4 h-4 mr-2" />
                                      €{parseFloat(service.price).toFixed(2)}
                                    </p>
                                  )}
                                </div>
                                
                                {service.description && (
                                  <p className="text-sm text-muted-foreground mt-2">
                                    {service.description}
                                  </p>
                                )}
                              </div>
                            </div>
                            
                            {service.status === "scheduled" && (
                              <div className="flex gap-2 pt-2 border-t border-border">
                                <Button
                                  size="sm"
                                  variant="outline"
                                  onClick={() => updateServiceStatus.mutate({ id: service.id, status: "in_progress" })}
                                  data-testid={`button-start-${service.id}`}
                                >
                                  Iniciar
                                </Button>
                                <Button
                                  size="sm"
                                  variant="outline"
                                  onClick={() => updateServiceStatus.mutate({ id: service.id, status: "completed" })}
                                  data-testid={`button-complete-${service.id}`}
                                >
                                  Concluir
                                </Button>
                                <Button
                                  size="sm"
                                  variant="outline"
                                  onClick={() => updateServiceStatus.mutate({ id: service.id, status: "cancelled" })}
                                  data-testid={`button-cancel-${service.id}`}
                                >
                                  Cancelar
                                </Button>
                              </div>
                            )}
                            
                            {service.status === "in_progress" && (
                              <div className="flex gap-2 pt-2 border-t border-border">
                                <Button
                                  size="sm"
                                  onClick={() => updateServiceStatus.mutate({ id: service.id, status: "completed" })}
                                  data-testid={`button-finish-${service.id}`}
                                >
                                  Finalizar
                                </Button>
                              </div>
                            )}
                          </div>
                        );
                      })}
                    </div>
                  )}
                </CardContent>
              </Card>
            </div>

            {/* Upcoming Services Summary */}
            <div>
              <Card data-testid="card-upcoming-summary">
                <CardHeader>
                  <CardTitle className="text-lg">Próximos Serviços</CardTitle>
                </CardHeader>
                <CardContent>
                  {servicesLoading ? (
                    <div className="text-center py-4">
                      <p className="text-muted-foreground">Carregando...</p>
                    </div>
                  ) : (
                    <div className="space-y-3">
                      {services
                        .filter((service: any) => 
                          new Date(service.scheduledDate) >= new Date() && 
                          service.status === "scheduled"
                        )
                        .slice(0, 5)
                        .map((service: any) => {
                          const client = clients.find((c: any) => c.id === service.clientId);
                          const TypeIcon = getTypeIcon(service.type);
                          
                          return (
                            <div
                              key={service.id}
                              className="p-3 bg-muted/50 rounded-lg"
                              data-testid={`upcoming-${service.id}`}
                            >
                              <div className="flex items-center gap-2 mb-1">
                                <TypeIcon className="w-4 h-4 text-primary" />
                                <span className="font-medium text-sm">
                                  {getTypeLabel(service.type)}
                                </span>
                              </div>
                              <p className="text-sm text-muted-foreground">
                                {client?.name}
                              </p>
                              <p className="text-xs text-muted-foreground">
                                {new Date(service.scheduledDate).toLocaleDateString("pt-BR")} às{" "}
                                {new Date(service.scheduledDate).toLocaleTimeString("pt-BR", {
                                  hour: "2-digit",
                                  minute: "2-digit"
                                })}
                              </p>
                            </div>
                          );
                        })}
                      
                      {services.filter((s: any) => 
                        new Date(s.scheduledDate) >= new Date() && 
                        s.status === "scheduled"
                      ).length === 0 && (
                        <div className="text-center py-8">
                          <Calendar className="w-8 h-8 text-muted-foreground mx-auto mb-2" />
                          <p className="text-sm text-muted-foreground">
                            Nenhum serviço agendado
                          </p>
                        </div>
                      )}
                    </div>
                  )}
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
