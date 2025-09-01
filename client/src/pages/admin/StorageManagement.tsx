import AdminSidebar from "@/components/AdminSidebar";
import AdminHeader from "@/components/AdminHeader";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useState, useEffect } from "react";
import { 
  Archive, 
  Plus, 
  AlertTriangle, 
  Calendar,
  User,
  DollarSign,
  Search,
  Clock,
  CheckCircle
} from "lucide-react";
import { insertStorageBoxSchema } from "@shared/schema";
import { apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import { initializeStorageBoxes } from "@/lib/mockData";

const boxFormSchema = insertStorageBoxSchema.extend({
  monthlyPrice: z.string().min(1, "Preço é obrigatório"),
  expirationDate: z.string().optional(),
});

export default function StorageManagement() {
  const [isAddBoxOpen, setIsAddBoxOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const { toast } = useToast();
  const queryClient = useQueryClient();

  // Initialize storage boxes data
  useEffect(() => {
    initializeStorageBoxes();
  }, []);

  const { data: boxes = [], isLoading: boxesLoading } = useQuery({
    queryKey: ["/api/storage-boxes"],
  });

  const { data: clients = [], isLoading: clientsLoading } = useQuery({
    queryKey: ["/api/clients"],
  });

  // Type assertions for better TypeScript support
  const typedBoxes = boxes as any[];
  const typedClients = clients as any[];

  const addBoxMutation = useMutation({
    mutationFn: async (data: z.infer<typeof boxFormSchema>) => {
      const response = await apiRequest("POST", "/api/storage-boxes", {
        ...data,
        monthlyPrice: parseFloat(data.monthlyPrice),
        expirationDate: data.expirationDate ? new Date(data.expirationDate) : null,
      });
      return response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/storage-boxes"] });
      setIsAddBoxOpen(false);
      toast({ title: "Box criado com sucesso" });
    },
    onError: () => {
      toast({ title: "Erro ao criar box", variant: "destructive" });
    },
  });

  const updateBoxMutation = useMutation({
    mutationFn: async ({ id, data }: { id: string; data: any }) => {
      const response = await apiRequest("PUT", `/api/storage-boxes/${id}`, data);
      return response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/storage-boxes"] });
      toast({ title: "Box atualizado com sucesso" });
    },
    onError: () => {
      toast({ title: "Erro ao atualizar box", variant: "destructive" });
    },
  });

  const form = useForm<z.infer<typeof boxFormSchema>>({
    resolver: zodResolver(boxFormSchema),
    defaultValues: {
      number: "",
      clientId: "",
      status: "available",
      size: "medium",
      monthlyPrice: "",
      expirationDate: "",
    },
  });

  const onSubmit = (data: z.infer<typeof boxFormSchema>) => {
    addBoxMutation.mutate(data);
  };

  const extendStorage = (boxId: string) => {
    const currentBox = typedBoxes.find((box: any) => box.id === boxId);
    if (!currentBox) return;

    const newExpirationDate = new Date();
    newExpirationDate.setMonth(newExpirationDate.getMonth() + 1);

    updateBoxMutation.mutate({
      id: boxId,
      data: { expirationDate: newExpirationDate }
    });
  };

  const assignClient = (boxId: string, clientId: string) => {
    const expirationDate = new Date();
    expirationDate.setMonth(expirationDate.getMonth() + 1);

    updateBoxMutation.mutate({
      id: boxId,
      data: { 
        clientId, 
        status: "occupied", 
        expirationDate 
      }
    });
  };

  const releaseBox = (boxId: string) => {
    updateBoxMutation.mutate({
      id: boxId,
      data: { 
        clientId: null, 
        status: "available", 
        expirationDate: null 
      }
    });
  };

  const filteredBoxes = typedBoxes.filter((box: any) =>
    box.number.toLowerCase().includes(searchTerm.toLowerCase()) ||
    (box.clientId && typedClients.find((c: any) => c.id === box.clientId)?.name.toLowerCase().includes(searchTerm.toLowerCase()))
  );

  const getStatusColor = (status: string) => {
    switch (status) {
      case "available": return "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300";
      case "occupied": return "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-300";
      case "maintenance": return "bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-300";
      default: return "bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-300";
    }
  };

  const getStatusLabel = (status: string) => {
    switch (status) {
      case "available": return "Disponível";
      case "occupied": return "Ocupado";
      case "maintenance": return "Manutenção";
      default: return status;
    }
  };

  const getSizeLabel = (size: string) => {
    switch (size) {
      case "small": return "Pequeno";
      case "medium": return "Médio";
      case "large": return "Grande";
      default: return size;
    }
  };

  const getExpiringBoxes = () => {
    const threeDaysFromNow = new Date();
    threeDaysFromNow.setDate(threeDaysFromNow.getDate() + 3);
    
    return typedBoxes.filter((box: any) => 
      box.status === "occupied" && 
      box.expirationDate && 
      new Date(box.expirationDate) <= threeDaysFromNow
    );
  };

  const expiringBoxes = getExpiringBoxes();
  const occupiedBoxes = typedBoxes.filter((box: any) => box.status === "occupied").length;
  const availableBoxes = typedBoxes.filter((box: any) => box.status === "available").length;
  const totalRevenue = typedBoxes
    .filter((box: any) => box.status === "occupied")
    .reduce((sum: number, box: any) => sum + parseFloat(box.monthlyPrice || "0"), 0);

  return (
    <div className="min-h-screen bg-background">
      <AdminSidebar />
      
      <main className="ml-64">
        <AdminHeader />
        
        <div className="p-6">
          {/* Header */}
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-2xl font-bold text-foreground">Gestão de Armazenamento</h2>
            <Dialog open={isAddBoxOpen} onOpenChange={setIsAddBoxOpen}>
              <DialogTrigger asChild>
                <Button data-testid="button-add-box">
                  <Plus className="w-4 h-4 mr-2" />
                  Adicionar Box
                </Button>
              </DialogTrigger>
              <DialogContent className="max-w-md">
                <DialogHeader>
                  <DialogTitle>Novo Box de Armazenamento</DialogTitle>
                </DialogHeader>
                <Form {...form}>
                  <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
                    <FormField
                      control={form.control}
                      name="number"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Número do Box</FormLabel>
                          <FormControl>
                            <Input {...field} data-testid="input-box-number" />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={form.control}
                      name="size"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Tamanho</FormLabel>
                          <FormControl>
                            <Select onValueChange={field.onChange} value={field.value || ""}>
                              <SelectTrigger data-testid="select-box-size">
                                <SelectValue />
                              </SelectTrigger>
                              <SelectContent>
                                <SelectItem value="small">Pequeno</SelectItem>
                                <SelectItem value="medium">Médio</SelectItem>
                                <SelectItem value="large">Grande</SelectItem>
                              </SelectContent>
                            </Select>
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={form.control}
                      name="monthlyPrice"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Preço Mensal (€)</FormLabel>
                          <FormControl>
                            <Input 
                              type="number" 
                              step="0.01"
                              placeholder="0.00"
                              {...field} 
                              data-testid="input-box-price"
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={form.control}
                      name="clientId"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Cliente (opcional)</FormLabel>
                          <FormControl>
                            <Select onValueChange={field.onChange} value={field.value}>
                              <SelectTrigger data-testid="select-box-client">
                                <SelectValue placeholder="Selecione um cliente" />
                              </SelectTrigger>
                              <SelectContent>
                                <SelectItem value="">Nenhum cliente</SelectItem>
                                {typedClients.map((client: any) => (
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
                    {form.watch("clientId") && (
                      <FormField
                        control={form.control}
                        name="expirationDate"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Data de Expiração</FormLabel>
                            <FormControl>
                              <Input 
                                type="date" 
                                {...field} 
                                data-testid="input-expiration-date"
                              />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                    )}
                    <Button 
                      type="submit" 
                      className="w-full" 
                      disabled={addBoxMutation.isPending}
                      data-testid="button-submit-box"
                    >
                      {addBoxMutation.isPending ? "Criando..." : "Criar Box"}
                    </Button>
                  </form>
                </Form>
              </DialogContent>
            </Dialog>
          </div>

          {/* Expiration Alert */}
          {expiringBoxes.length > 0 && (
            <Alert className="mb-6 border-yellow-200 bg-yellow-50 dark:border-yellow-800 dark:bg-yellow-950" data-testid="alert-expiring-boxes">
              <AlertTriangle className="h-4 w-4 text-yellow-600" />
              <AlertDescription className="text-yellow-800 dark:text-yellow-200">
                <strong>{expiringBoxes.length} box(es)</strong> expirará(ão) nos próximos 3 dias. 
                Verifique a lista abaixo e entre em contato com os clientes.
              </AlertDescription>
            </Alert>
          )}
          
          {/* Overview Cards */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
            <Card data-testid="card-total-boxes">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-muted-foreground text-sm">Total de Boxes</p>
                    <p className="text-2xl font-bold text-card-foreground">{typedBoxes.length}</p>
                  </div>
                  <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                    <Archive className="w-6 h-6 text-primary" />
                  </div>
                </div>
              </CardContent>
            </Card>
            
            <Card data-testid="card-occupied-boxes">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-muted-foreground text-sm">Boxes Ocupados</p>
                    <p className="text-2xl font-bold text-card-foreground">{occupiedBoxes}</p>
                  </div>
                  <div className="w-12 h-12 bg-blue-500/10 rounded-lg flex items-center justify-center">
                    <CheckCircle className="w-6 h-6 text-blue-600" />
                  </div>
                </div>
              </CardContent>
            </Card>
            
            <Card data-testid="card-available-boxes">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-muted-foreground text-sm">Boxes Disponíveis</p>
                    <p className="text-2xl font-bold text-card-foreground">{availableBoxes}</p>
                  </div>
                  <div className="w-12 h-12 bg-green-500/10 rounded-lg flex items-center justify-center">
                    <Archive className="w-6 h-6 text-green-600" />
                  </div>
                </div>
              </CardContent>
            </Card>
            
            <Card data-testid="card-monthly-revenue">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-muted-foreground text-sm">Receita Mensal</p>
                    <p className="text-2xl font-bold text-card-foreground">€{totalRevenue.toFixed(2)}</p>
                  </div>
                  <div className="w-12 h-12 bg-green-500/10 rounded-lg flex items-center justify-center">
                    <DollarSign className="w-6 h-6 text-green-600" />
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
          
          {/* Boxes Table */}
          <Card data-testid="card-boxes-table">
            <CardHeader>
              <div className="flex justify-between items-center">
                <CardTitle>Lista de Boxes</CardTitle>
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <Input
                    placeholder="Pesquisar boxes..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-10 w-64"
                    data-testid="input-search-boxes"
                  />
                </div>
              </div>
            </CardHeader>
            <CardContent>
              {boxesLoading ? (
                <div className="text-center py-8">
                  <p className="text-muted-foreground">Carregando boxes...</p>
                </div>
              ) : filteredBoxes.length === 0 ? (
                <div className="text-center py-8">
                  <Archive className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
                  <p className="text-muted-foreground">
                    {searchTerm ? "Nenhum box encontrado" : "Nenhum box cadastrado"}
                  </p>
                </div>
              ) : (
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Número</TableHead>
                      <TableHead>Tamanho</TableHead>
                      <TableHead>Cliente</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead>Preço Mensal</TableHead>
                      <TableHead>Expiração</TableHead>
                      <TableHead>Ações</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {filteredBoxes.map((box: any) => {
                      const client = typedClients.find((c: any) => c.id === box.clientId);
                      const isExpiringSoon = box.expirationDate && 
                        new Date(box.expirationDate) <= new Date(Date.now() + 3 * 24 * 60 * 60 * 1000);
                      
                      return (
                        <TableRow key={box.id} data-testid={`row-box-${box.id}`}>
                          <TableCell className="font-medium">{box.number}</TableCell>
                          <TableCell>{getSizeLabel(box.size)}</TableCell>
                          <TableCell>
                            {client ? (
                              <div className="flex items-center">
                                <User className="w-4 h-4 mr-2" />
                                {client.name}
                              </div>
                            ) : (
                              <span className="text-muted-foreground">-</span>
                            )}
                          </TableCell>
                          <TableCell>
                            <Badge className={getStatusColor(box.status)} data-testid={`badge-status-${box.id}`}>
                              {getStatusLabel(box.status)}
                            </Badge>
                          </TableCell>
                          <TableCell>€{parseFloat(box.monthlyPrice || "0").toFixed(2)}</TableCell>
                          <TableCell>
                            {box.expirationDate ? (
                              <div className={`flex items-center ${isExpiringSoon ? 'text-red-600' : ''}`}>
                                <Calendar className="w-4 h-4 mr-2" />
                                {new Date(box.expirationDate).toLocaleDateString("pt-BR")}
                                {isExpiringSoon && (
                                  <AlertTriangle className="w-4 h-4 ml-2 text-red-600" />
                                )}
                              </div>
                            ) : (
                              <span className="text-muted-foreground">-</span>
                            )}
                          </TableCell>
                          <TableCell>
                            <div className="flex space-x-2">
                              {box.status === "available" && (
                                <Select onValueChange={(clientId) => assignClient(box.id, clientId)}>
                                  <SelectTrigger className="w-32" data-testid={`select-assign-${box.id}`}>
                                    <SelectValue placeholder="Atribuir" />
                                  </SelectTrigger>
                                  <SelectContent>
                                    {typedClients.map((client: any) => (
                                      <SelectItem key={client.id} value={client.id}>
                                        {client.name}
                                      </SelectItem>
                                    ))}
                                  </SelectContent>
                                </Select>
                              )}
                              
                              {box.status === "occupied" && (
                                <>
                                  <Button
                                    size="sm"
                                    variant="outline"
                                    onClick={() => extendStorage(box.id)}
                                    data-testid={`button-extend-${box.id}`}
                                  >
                                    <Clock className="w-4 h-4 mr-1" />
                                    Estender
                                  </Button>
                                  <Button
                                    size="sm"
                                    variant="outline"
                                    onClick={() => releaseBox(box.id)}
                                    data-testid={`button-release-${box.id}`}
                                  >
                                    Liberar
                                  </Button>
                                </>
                              )}
                            </div>
                          </TableCell>
                        </TableRow>
                      );
                    })}
                  </TableBody>
                </Table>
              )}
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  );
}
