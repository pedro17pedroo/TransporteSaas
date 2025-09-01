import AdminSidebar from "@/components/AdminSidebar";
import AdminHeader from "@/components/AdminHeader";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Badge } from "@/components/ui/badge";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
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
  DollarSign,
  CheckCircle,
  XCircle,
  FileText,
  List,
  Search
} from "lucide-react";
import { insertServiceSchema, type Service, type Client, type Vehicle } from "@shared/schema";
import { apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";

// Funções utilitárias para formatação
const formatCurrency = (value: number | string | null | undefined): string => {
  if (!value || value === 0) return '-';
  const numValue = typeof value === 'string' ? parseFloat(value) : value;
  if (isNaN(numValue)) return '-';
  
  return new Intl.NumberFormat('pt-AO', {
    style: 'currency',
    currency: 'AOA',
    minimumFractionDigits: 2,
    maximumFractionDigits: 2
  }).format(numValue).replace('AOA', 'Kz');
};

const formatDateTime = (dateString: string | Date): string => {
  try {
    const date = new Date(dateString);
    if (isNaN(date.getTime())) return 'Data inválida';
    
    return new Intl.DateTimeFormat('pt-AO', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
      timeZone: 'Africa/Luanda'
    }).format(date);
  } catch (error) {
    return 'Data inválida';
  }
};

const formatDate = (dateString: string | Date): string => {
  try {
    const date = new Date(dateString);
    if (isNaN(date.getTime())) return 'Data inválida';
    
    return new Intl.DateTimeFormat('pt-AO', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
      timeZone: 'Africa/Luanda'
    }).format(date);
  } catch (error) {
    return 'Data inválida';
  }
};

const formatTime = (dateString: string | Date): string => {
  try {
    const date = new Date(dateString);
    if (isNaN(date.getTime())) return 'Hora inválida';
    
    return new Intl.DateTimeFormat('pt-AO', {
      hour: '2-digit',
      minute: '2-digit',
      timeZone: 'Africa/Luanda'
    }).format(date);
  } catch (error) {
    return 'Hora inválida';
  }
};

const serviceFormSchema = insertServiceSchema.extend({
  scheduledDate: z.string().min(1, "Data é obrigatória"),
  price: z.string().optional().transform(val => val || ""),
}).transform(data => ({
  ...data,
  description: data.description || "",
}));

export default function ServiceSchedule() {
  const [activeTab, setActiveTab] = useState("calendar");
  const [selectedMonth, setSelectedMonth] = useState(new Date().getMonth());
  const [selectedYear, setSelectedYear] = useState(new Date().getFullYear());
  const [selectedDate, setSelectedDate] = useState<number | null>(null);
  const [isDayDetailsOpen, setIsDayDetailsOpen] = useState(false);
  const [isAddServiceOpen, setIsAddServiceOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [statusFilter, setStatusFilter] = useState("all");
  const { toast } = useToast();
  const queryClient = useQueryClient();
  const itemsPerPage = 10;

  const monthNames = [
    "Janeiro", "Fevereiro", "Março", "Abril", "Maio", "Junho",
    "Julho", "Agosto", "Setembro", "Outubro", "Novembro", "Dezembro"
  ];

  const form = useForm<z.infer<typeof serviceFormSchema>>({
    resolver: zodResolver(serviceFormSchema),
    defaultValues: {
      clientId: "",
      vehicleId: "",
      type: "",
      description: "",
      scheduledDate: "",
      status: "scheduled",
      price: "",
    },
  });

  // Fetch services
  const { data: services = [], isLoading } = useQuery<Service[]>({
    queryKey: ["/api/services"],
  });

  // Fetch clients
  const { data: clients = [] } = useQuery<Client[]>({
    queryKey: ["/api/clients"],
  });

  // Fetch vehicles
  const { data: vehicles = [] } = useQuery<Vehicle[]>({
    queryKey: ["/api/vehicles"],
  });

  // Create service mutation
  const createService = useMutation({
    mutationFn: async (data: z.infer<typeof serviceFormSchema>) => {
      const serviceData = {
        ...data,
        scheduledDate: new Date(data.scheduledDate).toISOString(),
        price: data.price ? parseFloat(data.price) : null,
      };
      const response = await apiRequest("POST", "/api/services", serviceData);
      return response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/services"] });
      form.reset();
      setIsAddServiceOpen(false);
      toast({
        title: "Sucesso",
        description: "Serviço agendado com sucesso!",
      });
    },
    onError: () => {
      toast({
        title: "Erro",
        description: "Erro ao agendar serviço. Tente novamente.",
        variant: "destructive",
      });
    },
  });

  // Update service status mutation
  const updateServiceStatus = useMutation({
    mutationFn: async ({ id, status }: { id: string; status: string }) => {
      const response = await apiRequest("PATCH", `/api/services/${id}`, { status });
      return response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/services"] });
      toast({
        title: "Sucesso",
        description: "Status do serviço atualizado!",
      });
    },
    onError: () => {
      toast({
        title: "Erro",
        description: "Erro ao atualizar status. Tente novamente.",
        variant: "destructive",
      });
    },
  });

  const onSubmit = (data: z.infer<typeof serviceFormSchema>) => {
    createService.mutate(data);
  };

  const generateCalendar = () => {
    const firstDay = new Date(selectedYear, selectedMonth, 1).getDay();
    const daysInMonth = new Date(selectedYear, selectedMonth + 1, 0).getDate();
    const calendar = [];

    // Add empty cells for days before the first day of the month
    for (let i = 0; i < firstDay; i++) {
      calendar.push(null);
    }

    // Add days of the month
    for (let day = 1; day <= daysInMonth; day++) {
      calendar.push(day);
    }

    return calendar;
  };

  const getServicesForDay = (day: number) => {
    return services.filter(service => {
      const serviceDate = new Date(service.scheduledDate);
      return (
        serviceDate.getDate() === day &&
        serviceDate.getMonth() === selectedMonth &&
        serviceDate.getFullYear() === selectedYear
      );
    });
  };

  const handleDayClick = (day: number) => {
    setSelectedDate(day);
    setIsDayDetailsOpen(true);
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "scheduled":
        return "bg-blue-100 text-blue-800 border-blue-200";
      case "completed":
        return "bg-green-100 text-green-800 border-green-200";
      case "cancelled":
        return "bg-red-100 text-red-800 border-red-200";
      default:
        return "bg-gray-100 text-gray-800 border-gray-200";
    }
  };

  const getStatusLabel = (status: string) => {
    switch (status) {
      case "scheduled":
        return "Agendado";
      case "completed":
        return "Concluído";
      case "cancelled":
        return "Cancelado";
      default:
        return status;
    }
  };

  // Filtrar serviços para a lista
  const getFilteredServices = () => {
    if (!services || !Array.isArray(services)) {
      return [];
    }
    
    return services.filter(service => {
      if (!service) return false;
      
      const matchesSearch = (service.type?.toLowerCase() || '').includes(searchTerm.toLowerCase()) ||
                           (service.description?.toLowerCase() || '').includes(searchTerm.toLowerCase()) ||
                           (service.clientId?.toString() || '').includes(searchTerm);
      const matchesStatus = statusFilter === "all" || service.status === statusFilter;
      return matchesSearch && matchesStatus;
    });
  };

  // Paginar serviços
  const getPaginatedServices = () => {
    const filtered = getFilteredServices();
    const startIndex = (currentPage - 1) * itemsPerPage;
    const endIndex = startIndex + itemsPerPage;
    return filtered.slice(startIndex, endIndex);
  };

  // Calcular total de páginas
  const getTotalPages = () => {
    return Math.ceil(getFilteredServices().length / itemsPerPage);
  };

  return (
    <div className="min-h-screen bg-background">
      <AdminSidebar />
      <main className="ml-64">
        <AdminHeader />
        
        <div className="p-6">
          {/* Header */}
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-2xl font-bold text-foreground">Agenda de Serviços</h2>
            <div className="flex gap-2">
              <Dialog open={isAddServiceOpen} onOpenChange={setIsAddServiceOpen}>
                <DialogTrigger asChild>
                  <Button data-testid="button-add-service">
                    <Plus className="w-4 h-4 mr-2" />
                    Agendar Serviço
                  </Button>
                </DialogTrigger>
                <DialogContent 
                  className="max-w-lg" 
                  onInteractOutside={(e) => e.preventDefault()}
                  onEscapeKeyDown={(e) => e.preventDefault()}
                >
                  <DialogHeader className="space-y-3 pb-6">
                    <div className="flex items-center space-x-3">
                      <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
                        <Calendar className="w-5 h-5 text-primary" />
                      </div>
                      <div>
                        <DialogTitle className="text-xl font-semibold">Agendar Novo Serviço</DialogTitle>
                        <p className="text-sm text-muted-foreground mt-1">
                          Preencha os dados para agendar um serviço
                        </p>
                      </div>
                    </div>
                  </DialogHeader>
                  
                  <Form {...form}>
                    <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                      {/* Informações Básicas */}
                      <div className="space-y-4">
                        <div className="flex items-center space-x-2 mb-3">
                          <User className="w-4 h-4 text-primary" />
                          <h3 className="text-sm font-medium text-foreground">Informações Básicas</h3>
                        </div>
                        
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          <FormField
                            control={form.control}
                            name="clientId"
                            render={({ field }) => (
                              <FormItem>
                                <FormLabel className="text-sm font-medium">Cliente *</FormLabel>
                                <Select onValueChange={field.onChange} defaultValue={field.value || undefined}>
                                  <FormControl>
                                    <SelectTrigger className="h-10">
                                      <SelectValue placeholder="Selecione um cliente" />
                                    </SelectTrigger>
                                  </FormControl>
                                  <SelectContent>
                                    {clients.filter(client => client.id).map((client) => (
                                      <SelectItem key={client.id} value={client.id!}>
                                        {client.name}
                                      </SelectItem>
                                    ))}
                                  </SelectContent>
                                </Select>
                                <FormMessage />
                              </FormItem>
                            )}
                          />

                          <FormField
                            control={form.control}
                            name="vehicleId"
                            render={({ field }) => (
                              <FormItem>
                                <FormLabel className="text-sm font-medium">Veículo *</FormLabel>
                                <Select onValueChange={field.onChange} defaultValue={field.value || undefined}>
                                  <FormControl>
                                    <SelectTrigger className="h-10">
                                      <SelectValue placeholder="Selecione um veículo" />
                                    </SelectTrigger>
                                  </FormControl>
                                  <SelectContent>
                                    {vehicles.filter(vehicle => vehicle.id).map((vehicle) => (
                                      <SelectItem key={vehicle.id} value={vehicle.id!}>
                                        {vehicle.licensePlate} - {vehicle.name}
                                      </SelectItem>
                                    ))}
                                  </SelectContent>
                                </Select>
                                <FormMessage />
                              </FormItem>
                            )}
                          />
                        </div>

                        <FormField
                          control={form.control}
                          name="type"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel className="text-sm font-medium">Tipo de Serviço *</FormLabel>
                              <Select onValueChange={field.onChange} defaultValue={field.value}>
                                <FormControl>
                                  <SelectTrigger className="h-10">
                                    <SelectValue placeholder="Selecione o tipo" />
                                  </SelectTrigger>
                                </FormControl>
                                <SelectContent>
                                  <SelectItem value="maintenance">
                                    <div className="flex items-center space-x-2">
                                      <Package2 className="w-4 h-4" />
                                      <span>Manutenção</span>
                                    </div>
                                  </SelectItem>
                                  <SelectItem value="repair">
                                    <div className="flex items-center space-x-2">
                                      <Truck className="w-4 h-4" />
                                      <span>Reparo</span>
                                    </div>
                                  </SelectItem>
                                  <SelectItem value="inspection">
                                    <div className="flex items-center space-x-2">
                                      <Search className="w-4 h-4" />
                                      <span>Inspeção</span>
                                    </div>
                                  </SelectItem>
                                  <SelectItem value="cleaning">
                                    <div className="flex items-center space-x-2">
                                      <CheckCircle className="w-4 h-4" />
                                      <span>Limpeza</span>
                                    </div>
                                  </SelectItem>
                                  <SelectItem value="fuel">
                                    <div className="flex items-center space-x-2">
                                      <MapPin className="w-4 h-4" />
                                      <span>Abastecimento</span>
                                    </div>
                                  </SelectItem>
                                </SelectContent>
                              </Select>
                              <FormMessage />
                            </FormItem>
                          )}
                        />
                      </div>
                      
                      {/* Detalhes do Serviço */}
                      <div className="space-y-4">
                        <div className="flex items-center space-x-2 mb-3">
                          <Clock className="w-4 h-4 text-primary" />
                          <h3 className="text-sm font-medium text-foreground">Detalhes do Serviço</h3>
                        </div>
                        
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          <FormField
                            control={form.control}
                            name="scheduledDate"
                            render={({ field }) => (
                              <FormItem>
                                <FormLabel className="text-sm font-medium">Data e Hora *</FormLabel>
                                <FormControl>
                                  <div className="relative">
                                    <Calendar className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                                    <Input
                                      type="datetime-local"
                                      className="pl-10"
                                      {...field}
                                    />
                                  </div>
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
                                <FormLabel className="text-sm font-medium">Preço (Kz)</FormLabel>
                                <FormControl>
                                  <div className="relative">
                                    <DollarSign className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                                    <Input
                                      type="number"
                                      step="0.01"
                                      placeholder="0.00"
                                      className="pl-10"
                                      {...field}
                                    />
                                  </div>
                                </FormControl>
                                <FormMessage />
                              </FormItem>
                            )}
                          />
                        </div>

                        <FormField
                          control={form.control}
                          name="description"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel className="text-sm font-medium">Descrição</FormLabel>
                              <FormControl>
                                <div className="relative">
                                  <FileText className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                                  <Textarea
                                    placeholder="Descreva o serviço, peças necessárias, observações..."
                                    className="pl-10 min-h-[80px] resize-none"
                                    {...field}
                                  />
                                </div>
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />
                      </div>
                      
                      {/* Botões de Ação */}
                      <div className="flex gap-3 pt-4 border-t border-border">
                        <Button
                          type="button"
                          variant="outline"
                          onClick={() => setIsAddServiceOpen(false)}
                          className="flex-1"
                          disabled={createService.isPending}
                        >
                          Cancelar
                        </Button>
                        <Button
                          type="submit"
                          disabled={createService.isPending}
                          className="flex-1"
                        >
                          {createService.isPending ? (
                            <>
                              <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin mr-2" />
                              Agendando...
                            </>
                          ) : (
                            <>
                              <Calendar className="w-4 h-4 mr-2" />
                              Agendar Serviço
                            </>
                          )}
                        </Button>
                      </div>
                    </form>
                  </Form>
                </DialogContent>
              </Dialog>
            </div>
          </div>

          <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
            <TabsList className="grid w-full grid-cols-2">
              <TabsTrigger value="calendar" data-testid="tab-calendar">
                <Calendar className="w-4 h-4 mr-2" />
                Calendário
              </TabsTrigger>
              <TabsTrigger value="list" data-testid="tab-list">
                <List className="w-4 h-4 mr-2" />
                Lista de Serviços
              </TabsTrigger>
            </TabsList>

            <TabsContent value="calendar" className="space-y-6">
              <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
                {/* Próximos Serviços */}
                <div className="lg:col-span-1">
                  <Card>
                    <CardHeader>
                      <CardTitle className="text-lg">Próximos Serviços</CardTitle>
                    </CardHeader>
                    <CardContent>
                      {isLoading ? (
                        <div className="text-center py-4">
                          <p className="text-muted-foreground">Carregando...</p>
                        </div>
                      ) : services.length === 0 ? (
                        <div className="text-center py-8">
                          <Calendar className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
                          <p className="text-muted-foreground">Nenhum serviço agendado</p>
                        </div>
                      ) : (
                        <div className="space-y-3">
                          {services
                            .filter(service => service.status === "scheduled")
                            .slice(0, 5)
                            .map((service) => (
                              <div
                                key={service.id}
                                className="p-3 border border-border rounded-lg bg-card"
                                data-testid={`service-${service.id}`}
                              >
                                <div className="flex justify-between items-start mb-2">
                                  <h4 className="font-medium text-sm text-card-foreground">{service.type}</h4>
                                  <Badge className={getStatusColor(service.status)}>
                                    {getStatusLabel(service.status)}
                                  </Badge>
                                </div>
                                <p className="text-xs text-muted-foreground flex items-center">
                                  <Clock className="w-3 h-3 mr-1" />
                                  {new Date(service.scheduledDate).toLocaleString("pt-BR")}
                                </p>
                                {service.status === "scheduled" && (
                                  <div className="flex gap-1 mt-2">
                                    <Button
                                      size="sm"
                                      variant="outline"
                                      className="flex-1"
                                      onClick={() => updateServiceStatus.mutate({ id: service.id, status: "completed" })}
                                      data-testid={`button-complete-${service.id}`}
                                    >
                                      <CheckCircle className="w-4 h-4 mr-1" />
                                      Concluir
                                    </Button>
                                    <Button
                                      size="sm"
                                      variant="outline"
                                      className="flex-1"
                                      onClick={() => updateServiceStatus.mutate({ id: service.id, status: "cancelled" })}
                                      data-testid={`button-cancel-${service.id}`}
                                    >
                                      <XCircle className="w-4 h-4 mr-1" />
                                      Cancelar
                                    </Button>
                                  </div>
                                )}
                              </div>
                            ))}
                        </div>
                      )}
                    </CardContent>
                  </Card>
                </div>

                {/* Calendar Section */}
                <div className="lg:col-span-3">
                  <Card data-testid="card-calendar">
                    <CardHeader>
                      <div className="flex justify-between items-center">
                        <CardTitle className="text-xl">
                          {monthNames[selectedMonth]} {selectedYear}
                        </CardTitle>
                        <div className="flex gap-2">
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => {
                              if (selectedMonth === 0) {
                                setSelectedMonth(11);
                                setSelectedYear(selectedYear - 1);
                              } else {
                                setSelectedMonth(selectedMonth - 1);
                              }
                            }}
                            data-testid="button-prev-month"
                          >
                            ←
                          </Button>
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => {
                              if (selectedMonth === 11) {
                                setSelectedMonth(0);
                                setSelectedYear(selectedYear + 1);
                              } else {
                                setSelectedMonth(selectedMonth + 1);
                              }
                            }}
                            data-testid="button-next-month"
                          >
                            →
                          </Button>
                        </div>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <div className="grid grid-cols-7 gap-1 mb-4">
                        {["Dom", "Seg", "Ter", "Qua", "Qui", "Sex", "Sáb"].map((day) => (
                          <div key={day} className="p-2 text-center text-sm font-medium text-muted-foreground">
                            {day}
                          </div>
                        ))}
                      </div>
                      <div className="grid grid-cols-7 gap-1">
                        {generateCalendar().map((day, index) => {
                          const dayServices = day ? getServicesForDay(day) : [];
                          const hasServices = dayServices.length > 0;
                          
                          return (
                            <div
                              key={index}
                              className={`min-h-[80px] p-2 border border-border rounded-lg transition-colors ${
                                day ? "bg-card hover:bg-muted/50 cursor-pointer" : ""
                              } ${
                                hasServices ? "ring-2 ring-primary/30 bg-primary/5" : ""
                              }`}
                              onClick={() => day && handleDayClick(day)}
                              data-testid={day ? `calendar-day-${day}` : `calendar-empty-${index}`}
                            >
                              {day && (
                                <>
                                  <div className="font-medium text-sm text-card-foreground mb-1 flex items-center justify-between">
                                    <span>{day}</span>
                                    {hasServices && (
                                      <div className="w-2 h-2 bg-primary rounded-full"></div>
                                    )}
                                  </div>
                                  <div className="space-y-1">
                                    {dayServices.slice(0, 2).map((service: Service) => (
                                      <div
                                        key={service.id}
                                        className="text-xs p-1 bg-primary/10 text-primary rounded truncate"
                                      >
                                        {service.type}
                                      </div>
                                    ))}
                                    {dayServices.length > 2 && (
                                      <div className="text-xs text-muted-foreground">
                                        +{dayServices.length - 2} mais
                                      </div>
                                    )}
                                  </div>
                                </>
                              )}
                            </div>
                          );
                        })}
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </div>
            </TabsContent>

            <TabsContent value="list" className="space-y-6">
              <Card>
                <CardHeader>
                  <div className="flex justify-between items-center">
                    <CardTitle>Lista de Serviços</CardTitle>
                    <div className="flex gap-4 items-center">
                      <div className="relative">
                        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                        <Input
                          placeholder="Pesquisar serviços..."
                          value={searchTerm}
                          onChange={(e) => setSearchTerm(e.target.value)}
                          className="pl-10 w-64"
                          data-testid="input-search-services"
                        />
                      </div>
                      <Select value={statusFilter} onValueChange={setStatusFilter}>
                        <SelectTrigger className="w-40">
                          <SelectValue placeholder="Status" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="all">Todos</SelectItem>
                          <SelectItem value="scheduled">Agendado</SelectItem>
                          <SelectItem value="completed">Concluído</SelectItem>
                          <SelectItem value="cancelled">Cancelado</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  {isLoading ? (
                    <div className="text-center py-8">
                      <p className="text-muted-foreground">Carregando...</p>
                    </div>
                  ) : getFilteredServices().length === 0 ? (
                    <div className="text-center py-8">
                      <List className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
                      <p className="text-muted-foreground">Nenhum serviço encontrado</p>
                    </div>
                  ) : (
                    <>
                      <Table>
                        <TableHeader>
                          <TableRow>
                            <TableHead>Tipo</TableHead>
                            <TableHead>Cliente</TableHead>
                            <TableHead>Veículo</TableHead>
                            <TableHead>Data</TableHead>
                            <TableHead>Preço</TableHead>
                            <TableHead>Status</TableHead>
                            <TableHead>Ações</TableHead>
                          </TableRow>
                        </TableHeader>
                        <TableBody>
                          {getPaginatedServices().map((service) => {
                            const client = clients.find(c => c.id === service.clientId);
                            const vehicle = vehicles.find(v => v.id === service.vehicleId);
                            return (
                              <TableRow key={service.id}>
                                <TableCell className="font-medium">{service.type}</TableCell>
                                <TableCell>{client?.name || service.clientId}</TableCell>
                                <TableCell>
                                  <div className="flex flex-col">
                                    <span className="font-medium">{vehicle?.name || 'Veículo não encontrado'}</span>
                                    <span className="text-xs text-muted-foreground">{vehicle?.licensePlate || service.vehicleId}</span>
                                  </div>
                                </TableCell>
                                <TableCell>
                                  <span className="font-medium">{formatTime(service.scheduledDate)}</span>
                                </TableCell>
                                <TableCell className="font-medium text-green-600">
                                  {formatCurrency(service.price)}
                                </TableCell>
                                <TableCell>
                                  <Badge className={getStatusColor(service.status)}>
                                    {getStatusLabel(service.status)}
                                  </Badge>
                                </TableCell>
                                <TableCell>
                                  {service.status === "scheduled" && (
                                    <div className="flex gap-2">
                                      <Button
                                        size="sm"
                                        variant="outline"
                                        onClick={() => updateServiceStatus.mutate({ id: service.id, status: "completed" })}
                                      >
                                        <CheckCircle className="w-4 h-4" />
                                      </Button>
                                      <Button
                                        size="sm"
                                        variant="outline"
                                        onClick={() => updateServiceStatus.mutate({ id: service.id, status: "cancelled" })}
                                      >
                                        <XCircle className="w-4 h-4" />
                                      </Button>
                                    </div>
                                  )}
                                </TableCell>
                              </TableRow>
                            );
                          })}
                        </TableBody>
                      </Table>
                      
                      {/* Paginação */}
                      {getTotalPages() > 1 && (
                        <div className="flex justify-between items-center mt-4">
                          <p className="text-sm text-muted-foreground">
                            Mostrando {((currentPage - 1) * itemsPerPage) + 1} a {Math.min(currentPage * itemsPerPage, getFilteredServices().length)} de {getFilteredServices().length} serviços
                          </p>
                          <div className="flex gap-2">
                            <Button
                              variant="outline"
                              size="sm"
                              onClick={() => setCurrentPage(currentPage - 1)}
                              disabled={currentPage === 1}
                            >
                              Anterior
                            </Button>
                            <span className="flex items-center px-3 text-sm">
                              {currentPage} de {getTotalPages()}
                            </span>
                            <Button
                              variant="outline"
                              size="sm"
                              onClick={() => setCurrentPage(currentPage + 1)}
                              disabled={currentPage === getTotalPages()}
                            >
                              Próximo
                            </Button>
                          </div>
                        </div>
                      )}
                    </>
                  )}
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>

          {/* Dialog para detalhes do dia */}
          <Dialog open={isDayDetailsOpen} onOpenChange={setIsDayDetailsOpen}>
            <DialogContent className="max-w-2xl">
              <DialogHeader>
                <DialogTitle>
                  Serviços do dia {selectedDate} de {monthNames[selectedMonth]} {selectedYear}
                </DialogTitle>
              </DialogHeader>
              <div className="space-y-4 max-h-96 overflow-y-auto">
                {selectedDate && getServicesForDay(selectedDate).length === 0 ? (
                  <div className="text-center py-8">
                    <Calendar className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
                    <p className="text-muted-foreground">Nenhum serviço agendado para este dia</p>
                  </div>
                ) : (
                  selectedDate && getServicesForDay(selectedDate).map((service) => (
                    <div
                      key={service.id}
                      className="p-4 border border-border rounded-lg space-y-3 bg-card"
                    >
                      <div className="flex justify-between items-start">
                        <div className="flex-1">
                          <h4 className="font-medium text-card-foreground flex items-center">
                            <Truck className="w-4 h-4 mr-2" />
                            {service.type}
                          </h4>
                          <p className="text-sm text-muted-foreground flex items-center mt-1">
                            <Clock className="w-4 h-4 mr-2" />
                            {formatDateTime(service.scheduledDate)}
                          </p>
                          <p className="text-sm text-muted-foreground flex items-center mt-1">
                            <User className="w-4 h-4 mr-2" />
                            Cliente: {service.clientId}
                          </p>
                          <p className="text-sm text-muted-foreground flex items-center mt-1">
                            <DollarSign className="w-4 h-4 mr-2" />
                            {formatCurrency(service.price)}
                          </p>
                        </div>
                        <Badge className={getStatusColor(service.status)}>
                          {getStatusLabel(service.status)}
                        </Badge>
                      </div>
                      
                      {service.description && (
                        <div className="pt-2 border-t border-border">
                          <p className="text-sm text-muted-foreground flex items-start">
                            <FileText className="w-4 h-4 mr-2 mt-0.5 flex-shrink-0" />
                            {service.description}
                          </p>
                        </div>
                      )}
                      
                      {service.status === "scheduled" && (
                        <div className="flex gap-2 pt-2">
                          <Button
                            size="sm"
                            variant="outline"
                            className="flex-1"
                            onClick={() => {
                              updateServiceStatus.mutate({ id: service.id, status: "completed" });
                              setIsDayDetailsOpen(false);
                            }}
                          >
                            <CheckCircle className="w-4 h-4 mr-1" />
                            Concluir
                          </Button>
                          <Button
                            size="sm"
                            variant="outline"
                            className="flex-1"
                            onClick={() => {
                              updateServiceStatus.mutate({ id: service.id, status: "cancelled" });
                              setIsDayDetailsOpen(false);
                            }}
                          >
                            <XCircle className="w-4 h-4 mr-1" />
                            Cancelar
                          </Button>
                        </div>
                      )}
                    </div>
                  ))
                )}
              </div>
            </DialogContent>
          </Dialog>
        </div>
      </main>
    </div>
  );
}
