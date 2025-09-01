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
  User, 
  Mail,
  Phone,
  FileText,
  CheckCircle,
  XCircle,
  List,
  Search,
  Filter,
  Eye,
  Edit,
  Trash2,
  MoreHorizontal
} from "lucide-react";
import { insertCommercialVisitSchema } from "@shared/schema";
import { apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";

// Tipagem para as visitas comerciais
interface CommercialVisit {
  id: string;
  clientName: string;
  clientEmail?: string;
  clientPhone?: string;
  scheduledDate: string;
  status: string;
  notes?: string;
  quoteSent: boolean;
}

const visitFormSchema = insertCommercialVisitSchema.extend({
  scheduledDate: z.string().min(1, "Data é obrigatória"),
  clientEmail: z.string().optional().transform(val => val || ""),
  clientPhone: z.string().optional().transform(val => val || ""),
  notes: z.string().optional().transform(val => val || ""),
});

export default function CommercialSchedule() {
  const [isAddVisitOpen, setIsAddVisitOpen] = useState(false);
  const [selectedMonth, setSelectedMonth] = useState(new Date().getMonth());
  const [selectedYear, setSelectedYear] = useState(new Date().getFullYear());
  const [selectedDate, setSelectedDate] = useState<number | null>(null);
  const [isDayDetailsOpen, setIsDayDetailsOpen] = useState(false);
  const [activeTab, setActiveTab] = useState("calendar");
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10;
  const { toast } = useToast();
  const queryClient = useQueryClient();

  const { data: visits = [], isLoading } = useQuery<CommercialVisit[]>({
    queryKey: ["/api/commercial-visits"],
  });

  const addVisitMutation = useMutation({
    mutationFn: async (data: z.infer<typeof visitFormSchema>) => {
      const response = await apiRequest("POST", "/api/commercial-visits", {
        ...data,
        scheduledDate: new Date(data.scheduledDate),
      });
      return response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/commercial-visits"] });
      setIsAddVisitOpen(false);
      toast({ title: "Visita agendada com sucesso" });
    },
    onError: () => {
      toast({ title: "Erro ao agendar visita", variant: "destructive" });
    },
  });

  const form = useForm<z.infer<typeof visitFormSchema>>({
    resolver: zodResolver(visitFormSchema),
    defaultValues: {
      clientName: "",
      clientEmail: "",
      clientPhone: "",
      scheduledDate: "",
      status: "scheduled" as const,
      notes: "",
      quoteSent: false,
    },
  });

  const onSubmit = (data: z.infer<typeof visitFormSchema>) => {
    addVisitMutation.mutate(data);
  };

  const updateVisitStatus = useMutation({
    mutationFn: async ({ id, status }: { id: string; status: string }) => {
      const response = await apiRequest("PUT", `/api/commercial-visits/${id}`, { status });
      return response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/commercial-visits"] });
      toast({ title: "Status atualizado com sucesso" });
    },
    onError: () => {
      toast({ title: "Erro ao atualizar status", variant: "destructive" });
    },
  });

  // Calendar generation logic
  const generateCalendar = () => {
    const firstDay = new Date(selectedYear, selectedMonth, 1);
    const lastDay = new Date(selectedYear, selectedMonth + 1, 0);
    const daysInMonth = lastDay.getDate();
    const startingDayOfWeek = firstDay.getDay();
    
    const calendar = [];
    
    // Add empty cells for days before the first day of the month
    for (let i = 0; i < startingDayOfWeek; i++) {
      calendar.push(null);
    }
    
    // Add days of the month
    for (let day = 1; day <= daysInMonth; day++) {
      calendar.push(day);
    }
    
    return calendar;
  };

  const getVisitsForDay = (day: number) => {
    if (!day) return [];
    
    const dateString = new Date(selectedYear, selectedMonth, day).toDateString();
    return visits.filter((visit: CommercialVisit) => {
      const visitDate = new Date(visit.scheduledDate).toDateString();
      return visitDate === dateString;
    });
  };

  const handleDayClick = (day: number) => {
    if (!day) return;
    const dayVisits = getVisitsForDay(day);
    if (dayVisits.length > 0) {
      setSelectedDate(day);
      setIsDayDetailsOpen(true);
    }
  };

  const getSelectedDateVisits = () => {
    if (!selectedDate) return [];
    return getVisitsForDay(selectedDate);
  };

  // Funções para a lista de visitas
  const getFilteredVisits = () => {
    return visits.filter((visit: CommercialVisit) => {
      const matchesSearch = visit.clientName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           (visit.clientEmail && visit.clientEmail.toLowerCase().includes(searchTerm.toLowerCase())) ||
                           (visit.clientPhone && visit.clientPhone.includes(searchTerm));
      const matchesStatus = statusFilter === "all" || visit.status === statusFilter;
      return matchesSearch && matchesStatus;
    });
  };

  const getPaginatedVisits = () => {
    const filtered = getFilteredVisits();
    const startIndex = (currentPage - 1) * itemsPerPage;
    return filtered.slice(startIndex, startIndex + itemsPerPage);
  };

  const totalPages = Math.ceil(getFilteredVisits().length / itemsPerPage);

  const calendar = generateCalendar();
  const monthNames = [
    "Janeiro", "Fevereiro", "Março", "Abril", "Maio", "Junho",
    "Julho", "Agosto", "Setembro", "Outubro", "Novembro", "Dezembro"
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case "scheduled": return "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-300";
      case "completed": return "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300";
      case "cancelled": return "bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-300";
      default: return "bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-300";
    }
  };

  const getStatusLabel = (status: string) => {
    switch (status) {
      case "scheduled": return "Agendado";
      case "completed": return "Concluído";
      case "cancelled": return "Cancelado";
      default: return status;
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <AdminSidebar />
      
      <main className="ml-64">
        <AdminHeader />
        
        <div className="p-6">
          {/* Header */}
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-2xl font-bold text-foreground">Agenda Comercial</h2>
            <Dialog open={isAddVisitOpen} onOpenChange={setIsAddVisitOpen}>
              <DialogTrigger asChild>
                <Button data-testid="button-add-visit">
                  <Plus className="w-4 h-4 mr-2" />
                  Nova Visita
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
                      <DialogTitle className="text-xl font-semibold">Agendar Nova Visita</DialogTitle>
                      <p className="text-sm text-muted-foreground mt-1">
                        Preencha os dados para agendar uma visita comercial
                      </p>
                    </div>
                  </div>
                </DialogHeader>
                
                <Form {...form}>
                  <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                    {/* Informações do Cliente */}
                    <div className="space-y-4">
                      <div className="flex items-center space-x-2 mb-3">
                        <User className="w-4 h-4 text-primary" />
                        <h3 className="text-sm font-medium text-foreground">Informações do Cliente</h3>
                      </div>
                      
                      <FormField
                        control={form.control}
                        name="clientName"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel className="text-sm font-medium">Nome do Cliente *</FormLabel>
                            <FormControl>
                              <div className="relative">
                                <User className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                                <Input 
                                  {...field} 
                                  placeholder="Digite o nome completo do cliente"
                                  className="pl-10"
                                  data-testid="input-client-name" 
                                />
                              </div>
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <FormField
                          control={form.control}
                          name="clientEmail"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel className="text-sm font-medium">Email</FormLabel>
                              <FormControl>
                                <div className="relative">
                                  <Mail className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                                  <Input 
                                    type="email" 
                                    {...field} 
                                    placeholder="cliente@email.com"
                                    className="pl-10"
                                    data-testid="input-client-email" 
                                  />
                                </div>
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />
                        
                        <FormField
                          control={form.control}
                          name="clientPhone"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel className="text-sm font-medium">Telefone</FormLabel>
                              <FormControl>
                                <div className="relative">
                                  <Phone className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                                  <Input 
                                    {...field} 
                                    placeholder="(+244) 900 000 000"
                                    className="pl-10"
                                    data-testid="input-client-phone" 
                                  />
                                </div>
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />
                      </div>
                    </div>
                    
                    {/* Detalhes da Visita */}
                    <div className="space-y-4">
                      <div className="flex items-center space-x-2 mb-3">
                        <Clock className="w-4 h-4 text-primary" />
                        <h3 className="text-sm font-medium text-foreground">Detalhes da Visita</h3>
                      </div>
                      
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
                                  {...field} 
                                  className="pl-10"
                                  data-testid="input-scheduled-date"
                                />
                              </div>
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      
                      <FormField
                        control={form.control}
                        name="notes"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel className="text-sm font-medium">Observações</FormLabel>
                            <FormControl>
                              <div className="relative">
                                <FileText className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                                <Textarea 
                                  {...field} 
                                  placeholder="Adicione observações sobre a visita, objetivos, etc."
                                  className="pl-10 min-h-[80px] resize-none"
                                  data-testid="textarea-notes" 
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
                        className="flex-1" 
                        onClick={() => setIsAddVisitOpen(false)}
                        disabled={addVisitMutation.isPending}
                      >
                        Cancelar
                      </Button>
                      <Button 
                        type="submit" 
                        className="flex-1" 
                        disabled={addVisitMutation.isPending}
                        data-testid="button-submit-visit"
                      >
                        {addVisitMutation.isPending ? (
                          <>
                            <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin mr-2" />
                            Agendando...
                          </>
                        ) : (
                          <>
                            <Calendar className="w-4 h-4 mr-2" />
                            Agendar Visita
                          </>
                        )}
                      </Button>
                    </div>
                  </form>
                </Form>
              </DialogContent>
            </Dialog>
          </div>

          {/* Tabs */}
          <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
            <TabsList className="grid w-full grid-cols-2">
              <TabsTrigger value="calendar" data-testid="tab-calendar">
                <Calendar className="w-4 h-4 mr-2" />
                Calendário
              </TabsTrigger>
              <TabsTrigger value="list" data-testid="tab-list">
                <List className="w-4 h-4 mr-2" />
                Lista de Visitas
              </TabsTrigger>
            </TabsList>

            <TabsContent value="calendar" className="space-y-6">
              <div className="grid lg:grid-cols-4 gap-6">
                {/* Calendar */}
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
                    {calendar.map((day, index) => {
                      const dayVisits = day ? getVisitsForDay(day) : [];
                      const hasVisits = dayVisits.length > 0;
                      
                      return (
                        <div
                          key={index}
                          className={`min-h-[80px] p-2 border border-border rounded-lg transition-colors ${
                            day ? "bg-card hover:bg-muted/50 cursor-pointer" : ""
                          } ${
                            hasVisits ? "ring-2 ring-primary/30 bg-primary/5" : ""
                          }`}
                          onClick={() => day && handleDayClick(day)}
                          data-testid={day ? `calendar-day-${day}` : `calendar-empty-${index}`}
                        >
                          {day && (
                            <>
                              <div className="font-medium text-sm text-card-foreground mb-1 flex items-center justify-between">
                                <span>{day}</span>
                                {hasVisits && (
                                  <div className="w-2 h-2 bg-primary rounded-full"></div>
                                )}
                              </div>
                              <div className="space-y-1">
                                {dayVisits.slice(0, 2).map((visit: CommercialVisit) => (
                                  <div
                                    key={visit.id}
                                    className="text-xs p-1 bg-primary/20 text-primary rounded truncate"
                                    title={`${visit.clientName} - ${new Date(visit.scheduledDate).toLocaleTimeString()}`}
                                  >
                                    {new Date(visit.scheduledDate).toLocaleTimeString("pt-BR", { 
                                      hour: "2-digit", 
                                      minute: "2-digit" 
                                    })} {visit.clientName}
                                  </div>
                                ))}
                                {dayVisits.length > 2 && (
                                  <div className="text-xs text-muted-foreground font-medium">
                                    +{dayVisits.length - 2} mais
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

                {/* Upcoming Visits */}
                <div>
              <Card data-testid="card-upcoming-visits">
                <CardHeader>
                  <CardTitle className="text-lg">Próximas Visitas</CardTitle>
                </CardHeader>
                <CardContent>
                  {isLoading ? (
                    <div className="text-center py-4">
                      <p className="text-muted-foreground">Carregando...</p>
                    </div>
                  ) : visits.length === 0 ? (
                    <div className="text-center py-8">
                      <Calendar className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
                      <p className="text-muted-foreground">Nenhuma visita agendada</p>
                    </div>
                  ) : (
                    <div className="space-y-4">
                      {visits
                        .filter((visit: any) => new Date(visit.scheduledDate) >= new Date())
                        .slice(0, 10)
                        .map((visit: any) => (
                          <div
                            key={visit.id}
                            className="p-3 border border-border rounded-lg space-y-2"
                            data-testid={`visit-${visit.id}`}
                          >
                            <div className="flex justify-between items-start">
                              <div className="flex-1">
                                <h4 className="font-medium text-card-foreground flex items-center">
                                  <User className="w-4 h-4 mr-2" />
                                  {visit.clientName}
                                </h4>
                                <p className="text-sm text-muted-foreground flex items-center mt-1">
                                  <Clock className="w-4 h-4 mr-2" />
                                  {new Date(visit.scheduledDate).toLocaleString("pt-BR")}
                                </p>
                                {visit.clientEmail && (
                                  <p className="text-sm text-muted-foreground flex items-center mt-1">
                                    <Mail className="w-4 h-4 mr-2" />
                                    {visit.clientEmail}
                                  </p>
                                )}
                                {visit.clientPhone && (
                                  <p className="text-sm text-muted-foreground flex items-center mt-1">
                                    <Phone className="w-4 h-4 mr-2" />
                                    {visit.clientPhone}
                                  </p>
                                )}
                              </div>
                              <Badge className={getStatusColor(visit.status)}>
                                {getStatusLabel(visit.status)}
                              </Badge>
                            </div>
                            
                            {visit.notes && (
                              <p className="text-sm text-muted-foreground flex items-start">
                                <FileText className="w-4 h-4 mr-2 mt-0.5 flex-shrink-0" />
                                {visit.notes}
                              </p>
                            )}
                            
                            {visit.status === "scheduled" && (
                              <div className="flex gap-2 pt-2">
                                <Button
                                  size="sm"
                                  variant="outline"
                                  className="flex-1"
                                  onClick={() => updateVisitStatus.mutate({ id: visit.id, status: "completed" })}
                                  data-testid={`button-complete-${visit.id}`}
                                >
                                  <CheckCircle className="w-4 h-4 mr-1" />
                                  Concluir
                                </Button>
                                <Button
                                  size="sm"
                                  variant="outline"
                                  className="flex-1"
                                  onClick={() => updateVisitStatus.mutate({ id: visit.id, status: "cancelled" })}
                                  data-testid={`button-cancel-${visit.id}`}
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
              </div>
            </TabsContent>

            <TabsContent value="list" className="space-y-6">
              <Card data-testid="card-visits-list">
                <CardHeader>
                  <div className="flex justify-between items-center">
                    <CardTitle>Lista de Visitas Comerciais</CardTitle>
                    <div className="flex gap-4 items-center">
                      <div className="relative">
                        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                        <Input
                          placeholder="Pesquisar visitas..."
                          value={searchTerm}
                          onChange={(e) => {
                            setSearchTerm(e.target.value);
                            setCurrentPage(1);
                          }}
                          className="pl-10 w-64"
                          data-testid="input-search-visits"
                        />
                      </div>
                      <Select value={statusFilter} onValueChange={(value) => {
                        setStatusFilter(value);
                        setCurrentPage(1);
                      }}>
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
                  {getFilteredVisits().length === 0 ? (
                    <div className="text-center py-8">
                      <Calendar className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
                      <p className="text-muted-foreground">
                        {searchTerm || statusFilter !== "all" ? "Nenhuma visita encontrada" : "Nenhuma visita agendada"}
                      </p>
                    </div>
                  ) : (
                    <>
                      <Table>
                        <TableHeader>
                          <TableRow>
                            <TableHead>Cliente</TableHead>
                            <TableHead>Contato</TableHead>
                            <TableHead>Data</TableHead>
                            <TableHead>Status</TableHead>
                            <TableHead>Observações</TableHead>
                            <TableHead>Ações</TableHead>
                          </TableRow>
                        </TableHeader>
                        <TableBody>
                          {getPaginatedVisits().map((visit) => {
                            return (
                              <TableRow key={visit.id} data-testid={`row-visit-${visit.id}`}>
                                <TableCell>
                                  <div className="flex items-center">
                                    <User className="w-4 h-4 mr-2 text-muted-foreground" />
                                    <span className="font-medium">{visit.clientName}</span>
                                  </div>
                                </TableCell>
                                <TableCell>
                                  <div className="space-y-1">
                                    {visit.clientEmail && (
                                      <div className="flex items-center text-sm text-muted-foreground">
                                        <Mail className="w-3 h-3 mr-1" />
                                        {visit.clientEmail}
                                      </div>
                                    )}
                                    {visit.clientPhone && (
                                      <div className="flex items-center text-sm text-muted-foreground">
                                        <Phone className="w-3 h-3 mr-1" />
                                        {visit.clientPhone}
                                      </div>
                                    )}
                                  </div>
                                </TableCell>
                                <TableCell>
                                  <div className="flex items-center">
                                    <Clock className="w-4 h-4 mr-2 text-muted-foreground" />
                                    <span className="text-sm">
                                      {new Date(visit.scheduledDate).toLocaleString("pt-BR")}
                                    </span>
                                  </div>
                                </TableCell>
                                <TableCell>
                                  <Badge className={getStatusColor(visit.status)}>
                                    {getStatusLabel(visit.status)}
                                  </Badge>
                                </TableCell>
                                <TableCell>
                                  {visit.notes ? (
                                    <div className="flex items-start max-w-xs">
                                      <FileText className="w-4 h-4 mr-2 text-muted-foreground mt-0.5 flex-shrink-0" />
                                      <span className="text-sm text-muted-foreground truncate" title={visit.notes}>
                                        {visit.notes}
                                      </span>
                                    </div>
                                  ) : (
                                    <span className="text-muted-foreground text-sm">-</span>
                                  )}
                                </TableCell>
                                <TableCell>
                                  {visit.status === "scheduled" && (
                                    <div className="flex gap-2">
                                      <Button
                                        size="sm"
                                        variant="outline"
                                        onClick={() => updateVisitStatus.mutate({ id: visit.id, status: "completed" })}
                                        data-testid={`button-complete-${visit.id}`}
                                      >
                                        <CheckCircle className="w-4 h-4" />
                                      </Button>
                                      <Button
                                        size="sm"
                                        variant="outline"
                                        onClick={() => updateVisitStatus.mutate({ id: visit.id, status: "cancelled" })}
                                        data-testid={`button-cancel-${visit.id}`}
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
                      {totalPages > 1 && (
                        <div className="flex justify-between items-center mt-4">
                          <p className="text-sm text-muted-foreground">
                            Mostrando {((currentPage - 1) * itemsPerPage) + 1} a {Math.min(currentPage * itemsPerPage, getFilteredVisits().length)} de {getFilteredVisits().length} visitas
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
                              Página {currentPage} de {totalPages}
                            </span>
                            <Button
                              variant="outline"
                              size="sm"
                              onClick={() => setCurrentPage(currentPage + 1)}
                              disabled={currentPage === totalPages}
                            >
                              Próxima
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
        </div>
      </main>

      {/* Modal de Detalhes do Dia */}
      <Dialog open={isDayDetailsOpen} onOpenChange={setIsDayDetailsOpen}>
        <DialogContent className="max-w-2xl max-h-[80vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <Calendar className="w-5 h-5" />
              Visitas do dia {selectedDate} de {monthNames[selectedMonth]} de {selectedYear}
            </DialogTitle>
          </DialogHeader>
          
          <div className="space-y-4">
            {getSelectedDateVisits().length === 0 ? (
              <div className="text-center py-8">
                <Calendar className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
                <p className="text-muted-foreground">Nenhuma visita agendada para este dia</p>
              </div>
            ) : (
              getSelectedDateVisits().map((visit: CommercialVisit) => (
                <div
                  key={visit.id}
                  className="p-4 border border-border rounded-lg space-y-3 bg-card"
                >
                  <div className="flex justify-between items-start">
                    <div className="flex-1">
                      <h4 className="font-medium text-card-foreground flex items-center">
                        <User className="w-4 h-4 mr-2" />
                        {visit.clientName}
                      </h4>
                      <p className="text-sm text-muted-foreground flex items-center mt-1">
                        <Clock className="w-4 h-4 mr-2" />
                        {new Date(visit.scheduledDate).toLocaleString("pt-BR")}
                      </p>
                      {visit.clientEmail && (
                        <p className="text-sm text-muted-foreground flex items-center mt-1">
                          <Mail className="w-4 h-4 mr-2" />
                          {visit.clientEmail}
                        </p>
                      )}
                      {visit.clientPhone && (
                        <p className="text-sm text-muted-foreground flex items-center mt-1">
                          <Phone className="w-4 h-4 mr-2" />
                          {visit.clientPhone}
                        </p>
                      )}
                    </div>
                    <Badge className={getStatusColor(visit.status)}>
                      {getStatusLabel(visit.status)}
                    </Badge>
                  </div>
                  
                  {visit.notes && (
                    <div className="pt-2 border-t border-border">
                      <p className="text-sm text-muted-foreground flex items-start">
                        <FileText className="w-4 h-4 mr-2 mt-0.5 flex-shrink-0" />
                        {visit.notes}
                      </p>
                    </div>
                  )}
                  
                  {visit.status === "scheduled" && (
                    <div className="flex gap-2 pt-2">
                      <Button
                        size="sm"
                        variant="outline"
                        className="flex-1"
                        onClick={() => {
                          updateVisitStatus.mutate({ id: visit.id, status: "completed" });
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
                          updateVisitStatus.mutate({ id: visit.id, status: "cancelled" });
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
  );
}
