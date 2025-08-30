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
  User, 
  Mail,
  Phone,
  FileText,
  CheckCircle,
  XCircle
} from "lucide-react";
import { insertCommercialVisitSchema } from "@shared/schema";
import { apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";

const visitFormSchema = insertCommercialVisitSchema.extend({
  scheduledDate: z.string().min(1, "Data é obrigatória"),
});

export default function CommercialSchedule() {
  const [isAddVisitOpen, setIsAddVisitOpen] = useState(false);
  const [selectedMonth, setSelectedMonth] = useState(new Date().getMonth());
  const [selectedYear, setSelectedYear] = useState(new Date().getFullYear());
  const { toast } = useToast();
  const queryClient = useQueryClient();

  const { data: visits = [], isLoading } = useQuery({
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
      status: "scheduled",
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
    return visits.filter((visit: any) => {
      const visitDate = new Date(visit.scheduledDate).toDateString();
      return visitDate === dateString;
    });
  };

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
              <DialogContent className="max-w-md">
                <DialogHeader>
                  <DialogTitle>Agendar Nova Visita</DialogTitle>
                </DialogHeader>
                <Form {...form}>
                  <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
                    <FormField
                      control={form.control}
                      name="clientName"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Nome do Cliente</FormLabel>
                          <FormControl>
                            <Input {...field} data-testid="input-client-name" />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={form.control}
                      name="clientEmail"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Email</FormLabel>
                          <FormControl>
                            <Input type="email" {...field} data-testid="input-client-email" />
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
                          <FormLabel>Telefone</FormLabel>
                          <FormControl>
                            <Input {...field} data-testid="input-client-phone" />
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
                              data-testid="input-scheduled-date"
                            />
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
                          <FormLabel>Observações</FormLabel>
                          <FormControl>
                            <Textarea {...field} data-testid="textarea-notes" />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <Button 
                      type="submit" 
                      className="w-full" 
                      disabled={addVisitMutation.isPending}
                      data-testid="button-submit-visit"
                    >
                      {addVisitMutation.isPending ? "Agendando..." : "Agendar Visita"}
                    </Button>
                  </form>
                </Form>
              </DialogContent>
            </Dialog>
          </div>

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
                      
                      return (
                        <div
                          key={index}
                          className={`min-h-[80px] p-2 border border-border rounded-lg ${
                            day ? "bg-card hover:bg-muted/50 cursor-pointer" : ""
                          }`}
                          data-testid={day ? `calendar-day-${day}` : `calendar-empty-${index}`}
                        >
                          {day && (
                            <>
                              <div className="font-medium text-sm text-card-foreground mb-1">
                                {day}
                              </div>
                              <div className="space-y-1">
                                {dayVisits.slice(0, 2).map((visit: any) => (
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
                                  <div className="text-xs text-muted-foreground">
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
        </div>
      </main>
    </div>
  );
}
