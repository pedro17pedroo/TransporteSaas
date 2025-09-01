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
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useState } from "react";
import { 
  Users, 
  UserPlus, 
  Truck, 
  Building2,
  Plus, 
  Search,
  Mail,
  Phone,
  MapPin,
  Edit,
  Trash2,
  Eye,
  EyeOff
} from "lucide-react";
import { 
  insertClientSchema, 
  insertEmployeeSchema, 
  insertVehicleSchema,
  type Client,
  type Employee,
  type Vehicle
} from "@shared/schema";
import { apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";

const clientFormSchema = insertClientSchema;
const employeeFormSchema = insertEmployeeSchema;
const vehicleFormSchema = insertVehicleSchema;
const supplierFormSchema = z.object({
  name: z.string().min(1, "Nome é obrigatório"),
  email: z.string().email("Email inválido"),
  phone: z.string().optional(),
  address: z.string().optional(),
  category: z.string().min(1, "Categoria é obrigatória"),
});

export default function AdministrativeManagement() {
  const [activeTab, setActiveTab] = useState("clients");
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const { toast } = useToast();
  const queryClient = useQueryClient();

  // Queries
  const { data: clients = [], isLoading: clientsLoading } = useQuery<Client[]>({
    queryKey: ["/api/clients"],
  });

  const { data: employees = [], isLoading: employeesLoading } = useQuery<Employee[]>({
    queryKey: ["/api/employees"],
  });

  const { data: vehicles = [], isLoading: vehiclesLoading } = useQuery<Vehicle[]>({
    queryKey: ["/api/vehicles"],
  });

  // Mock suppliers data - would be real API in production
  const suppliers = [
    { id: "1", name: "Embalagens Express", email: "contato@embalagens.com", phone: "+351 123 456 789", category: "Embalagens" },
    { id: "2", name: "Combustíveis Silva", email: "silva@combustiveis.com", phone: "+351 987 654 321", category: "Combustível" },
  ];

  // Forms
  const clientForm = useForm<z.infer<typeof clientFormSchema>>({
    resolver: zodResolver(clientFormSchema),
    defaultValues: { name: "", email: "", phone: "", address: "" },
  });

  const employeeForm = useForm<z.infer<typeof employeeFormSchema>>({
    resolver: zodResolver(employeeFormSchema),
    defaultValues: { name: "", email: "", phone: "", role: "", isActive: true },
  });

  const vehicleForm = useForm<z.infer<typeof vehicleFormSchema>>({
    resolver: zodResolver(vehicleFormSchema),
    defaultValues: { name: "", licensePlate: "", driverId: "", status: "available" },
  });

  const supplierForm = useForm<z.infer<typeof supplierFormSchema>>({
    resolver: zodResolver(supplierFormSchema),
    defaultValues: { name: "", email: "", phone: "", address: "", category: "" },
  });

  // Mutations
  const addClientMutation = useMutation({
    mutationFn: async (data: z.infer<typeof clientFormSchema>) => {
      const response = await apiRequest("POST", "/api/clients", data);
      return response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/clients"] });
      setIsAddDialogOpen(false);
      clientForm.reset();
      toast({ title: "Cliente adicionado com sucesso" });
    },
    onError: () => {
      toast({ title: "Erro ao adicionar cliente", variant: "destructive" });
    },
  });

  const addEmployeeMutation = useMutation({
    mutationFn: async (data: z.infer<typeof employeeFormSchema>) => {
      const response = await apiRequest("POST", "/api/employees", data);
      return response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/employees"] });
      setIsAddDialogOpen(false);
      employeeForm.reset();
      toast({ title: "Colaborador adicionado com sucesso" });
    },
    onError: () => {
      toast({ title: "Erro ao adicionar colaborador", variant: "destructive" });
    },
  });

  const addVehicleMutation = useMutation({
    mutationFn: async (data: z.infer<typeof vehicleFormSchema>) => {
      const response = await apiRequest("POST", "/api/vehicles", data);
      return response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/vehicles"] });
      setIsAddDialogOpen(false);
      vehicleForm.reset();
      toast({ title: "Veículo adicionado com sucesso" });
    },
    onError: () => {
      toast({ title: "Erro ao adicionar veículo", variant: "destructive" });
    },
  });

  const onSubmitClient = (data: z.infer<typeof clientFormSchema>) => {
    addClientMutation.mutate(data);
  };

  const onSubmitEmployee = (data: z.infer<typeof employeeFormSchema>) => {
    addEmployeeMutation.mutate(data);
  };

  const onSubmitVehicle = (data: z.infer<typeof vehicleFormSchema>) => {
    addVehicleMutation.mutate(data);
  };

  const onSubmitSupplier = (data: z.infer<typeof supplierFormSchema>) => {
    // Mock submission for suppliers
    toast({ title: "Fornecedor adicionado com sucesso" });
    setIsAddDialogOpen(false);
    supplierForm.reset();
  };

  const getFilteredData = () => {
    switch (activeTab) {
      case "clients":
        return clients.filter((item: any) => {
          if (!item) return false;
          return (item.name?.toLowerCase() || '').includes(searchTerm.toLowerCase()) ||
                 (item.email?.toLowerCase() || '').includes(searchTerm.toLowerCase());
        });
      case "employees":
        return employees.filter((item: any) => {
          if (!item) return false;
          return (item.name?.toLowerCase() || '').includes(searchTerm.toLowerCase()) ||
                 (item.role?.toLowerCase() || '').includes(searchTerm.toLowerCase());
        });
      case "vehicles":
        return vehicles.filter((item: any) => {
          if (!item) return false;
          return (item.name?.toLowerCase() || '').includes(searchTerm.toLowerCase()) ||
                 (item.licensePlate?.toLowerCase() || '').includes(searchTerm.toLowerCase());
        });
      case "suppliers":
        return suppliers.filter((item: any) => {
          if (!item) return false;
          return (item.name?.toLowerCase() || '').includes(searchTerm.toLowerCase()) ||
                 (item.category?.toLowerCase() || '').includes(searchTerm.toLowerCase());
        });
      default:
        return [];
    }
  };

  const getAddButtonText = () => {
    switch (activeTab) {
      case "clients": return "Adicionar Cliente";
      case "employees": return "Adicionar Colaborador";
      case "vehicles": return "Adicionar Veículo";
      case "suppliers": return "Adicionar Fornecedor";
      default: return "Adicionar";
    }
  };

  const renderAddForm = () => {
    switch (activeTab) {
      case "clients":
        return (
          <Form {...clientForm}>
            <form onSubmit={clientForm.handleSubmit(onSubmitClient)} className="space-y-4">
              <FormField
                control={clientForm.control}
                name="name"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Nome</FormLabel>
                    <FormControl>
                      <Input {...field} data-testid="input-client-name" />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={clientForm.control}
                name="email"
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
                control={clientForm.control}
                name="phone"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Telefone</FormLabel>
                    <FormControl>
                      <Input {...field} value={field.value || ""} data-testid="input-client-phone" />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={clientForm.control}
                name="address"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Endereço</FormLabel>
                    <FormControl>
                      <Input {...field} value={field.value || ""} data-testid="input-client-address" />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <Button 
                type="submit" 
                className="w-full" 
                disabled={addClientMutation.isPending}
                data-testid="button-submit-client"
              >
                {addClientMutation.isPending ? "Adicionando..." : "Adicionar Cliente"}
              </Button>
            </form>
          </Form>
        );

      case "employees":
        return (
          <Form {...employeeForm}>
            <form onSubmit={employeeForm.handleSubmit(onSubmitEmployee)} className="space-y-4">
              <FormField
                control={employeeForm.control}
                name="name"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Nome</FormLabel>
                    <FormControl>
                      <Input {...field} data-testid="input-employee-name" />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={employeeForm.control}
                name="email"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Email</FormLabel>
                    <FormControl>
                      <Input type="email" {...field} data-testid="input-employee-email" />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={employeeForm.control}
                name="phone"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Telefone</FormLabel>
                    <FormControl>
                      <Input {...field} value={field.value || ""} data-testid="input-employee-phone" />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={employeeForm.control}
                name="role"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Função</FormLabel>
                    <FormControl>
                      <Select onValueChange={field.onChange} value={field.value || ""}>
                        <SelectTrigger data-testid="select-employee-role">
                          <SelectValue placeholder="Selecione uma função" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="driver">Motorista</SelectItem>
                          <SelectItem value="assistant">Assistente</SelectItem>
                          <SelectItem value="manager">Gerente</SelectItem>
                          <SelectItem value="admin">Administrador</SelectItem>
                        </SelectContent>
                      </Select>
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <Button 
                type="submit" 
                className="w-full" 
                disabled={addEmployeeMutation.isPending}
                data-testid="button-submit-employee"
              >
                {addEmployeeMutation.isPending ? "Adicionando..." : "Adicionar Colaborador"}
              </Button>
            </form>
          </Form>
        );

      case "vehicles":
        return (
          <Form {...vehicleForm}>
            <form onSubmit={vehicleForm.handleSubmit(onSubmitVehicle)} className="space-y-4">
              <FormField
                control={vehicleForm.control}
                name="name"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Nome</FormLabel>
                    <FormControl>
                      <Input {...field} data-testid="input-vehicle-name" />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={vehicleForm.control}
                name="licensePlate"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Matrícula</FormLabel>
                    <FormControl>
                      <Input {...field} data-testid="input-vehicle-plate" />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={vehicleForm.control}
                name="driverId"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Motorista</FormLabel>
                    <FormControl>
                      <Select onValueChange={field.onChange} value={field.value || ""}>
                        <SelectTrigger data-testid="select-vehicle-driver">
                          <SelectValue placeholder="Selecione um motorista" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="">Nenhum motorista</SelectItem>
                          {employees.filter((emp: any) => emp.role === "driver").map((driver: any) => (
                            <SelectItem key={driver.id} value={driver.id}>
                              {driver.name}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <Button 
                type="submit" 
                className="w-full" 
                disabled={addVehicleMutation.isPending}
                data-testid="button-submit-vehicle"
              >
                {addVehicleMutation.isPending ? "Adicionando..." : "Adicionar Veículo"}
              </Button>
            </form>
          </Form>
        );

      case "suppliers":
        return (
          <Form {...supplierForm}>
            <form onSubmit={supplierForm.handleSubmit(onSubmitSupplier)} className="space-y-4">
              <FormField
                control={supplierForm.control}
                name="name"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Nome</FormLabel>
                    <FormControl>
                      <Input {...field} data-testid="input-supplier-name" />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={supplierForm.control}
                name="email"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Email</FormLabel>
                    <FormControl>
                      <Input type="email" {...field} data-testid="input-supplier-email" />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={supplierForm.control}
                name="phone"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Telefone</FormLabel>
                    <FormControl>
                      <Input {...field} value={field.value || ""} data-testid="input-supplier-phone" />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={supplierForm.control}
                name="category"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Categoria</FormLabel>
                    <FormControl>
                      <Input {...field} data-testid="input-supplier-category" />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <Button 
                type="submit" 
                className="w-full"
                data-testid="button-submit-supplier"
              >
                Adicionar Fornecedor
              </Button>
            </form>
          </Form>
        );

      default:
        return null;
    }
  };

  const renderTable = () => {
    const data = getFilteredData();
    const isLoading = activeTab === "clients" ? clientsLoading : 
                     activeTab === "employees" ? employeesLoading : 
                     activeTab === "vehicles" ? vehiclesLoading : false;

    if (isLoading) {
      return (
        <div className="text-center py-8">
          <p className="text-muted-foreground">Carregando...</p>
        </div>
      );
    }

    if (data.length === 0) {
      const icons = {
        clients: Users,
        employees: UserPlus,
        vehicles: Truck,
        suppliers: Building2,
      };
      const Icon = icons[activeTab as keyof typeof icons];
      
      return (
        <div className="text-center py-8">
          <Icon className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
          <p className="text-muted-foreground">
            {searchTerm ? `Nenhum ${activeTab === "clients" ? "cliente" : 
                                   activeTab === "employees" ? "colaborador" : 
                                   activeTab === "vehicles" ? "veículo" : 
                                   "fornecedor"} encontrado` 
                       : `Nenhum ${activeTab === "clients" ? "cliente" : 
                                   activeTab === "employees" ? "colaborador" : 
                                   activeTab === "vehicles" ? "veículo" : 
                                   "fornecedor"} cadastrado`}
          </p>
        </div>
      );
    }

    switch (activeTab) {
      case "clients":
        return (
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Nome</TableHead>
                <TableHead>Email</TableHead>
                <TableHead>Telefone</TableHead>
                <TableHead>Endereço</TableHead>
                <TableHead>Ações</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {data.map((client: any) => (
                <TableRow key={client.id} data-testid={`row-client-${client.id}`}>
                  <TableCell className="font-medium">{client.name}</TableCell>
                  <TableCell>
                    {client.email && (
                      <div className="flex items-center">
                        <Mail className="w-4 h-4 mr-2" />
                        {client.email}
                      </div>
                    )}
                  </TableCell>
                  <TableCell>
                    {client.phone && (
                      <div className="flex items-center">
                        <Phone className="w-4 h-4 mr-2" />
                        {client.phone}
                      </div>
                    )}
                  </TableCell>
                  <TableCell>
                    {client.address && (
                      <div className="flex items-center">
                        <MapPin className="w-4 h-4 mr-2" />
                        {client.address}
                      </div>
                    )}
                  </TableCell>
                  <TableCell>
                    <div className="flex space-x-2">
                      <Button size="sm" variant="ghost" data-testid={`button-edit-client-${client.id}`}>
                        <Edit className="w-4 h-4" />
                      </Button>
                      <Button size="sm" variant="ghost" className="text-red-600" data-testid={`button-delete-client-${client.id}`}>
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        );

      case "employees":
        return (
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Nome</TableHead>
                <TableHead>Email</TableHead>
                <TableHead>Telefone</TableHead>
                <TableHead>Função</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Ações</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {data.map((employee: any) => (
                <TableRow key={employee.id} data-testid={`row-employee-${employee.id}`}>
                  <TableCell className="font-medium">{employee.name}</TableCell>
                  <TableCell>
                    <div className="flex items-center">
                      <Mail className="w-4 h-4 mr-2" />
                      {employee.email}
                    </div>
                  </TableCell>
                  <TableCell>
                    {employee.phone && (
                      <div className="flex items-center">
                        <Phone className="w-4 h-4 mr-2" />
                        {employee.phone}
                      </div>
                    )}
                  </TableCell>
                  <TableCell>{employee.role}</TableCell>
                  <TableCell>
                    <Badge variant={employee.isActive ? "default" : "secondary"}>
                      {employee.isActive ? "Ativo" : "Inativo"}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    <div className="flex space-x-2">
                      <Button size="sm" variant="ghost" data-testid={`button-edit-employee-${employee.id}`}>
                        <Edit className="w-4 h-4" />
                      </Button>
                      <Button size="sm" variant="ghost" data-testid={`button-toggle-employee-${employee.id}`}>
                        {employee.isActive ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        );

      case "vehicles":
        return (
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Nome</TableHead>
                <TableHead>Matrícula</TableHead>
                <TableHead>Motorista</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Ações</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {data.map((vehicle: any) => {
                const driver = employees.find((emp: any) => emp.id === vehicle.driverId);
                return (
                  <TableRow key={vehicle.id} data-testid={`row-vehicle-${vehicle.id}`}>
                    <TableCell className="font-medium">{vehicle.name}</TableCell>
                    <TableCell>{vehicle.licensePlate}</TableCell>
                    <TableCell>
                      {driver ? (
                        <div className="flex items-center">
                          <Users className="w-4 h-4 mr-2" />
                          {driver.name}
                        </div>
                      ) : (
                        <span className="text-muted-foreground">Sem motorista</span>
                      )}
                    </TableCell>
                    <TableCell>
                      <Badge variant={vehicle.status === "available" ? "default" : 
                                     vehicle.status === "active" ? "secondary" : "destructive"}>
                        {vehicle.status === "available" ? "Disponível" : 
                         vehicle.status === "active" ? "Ativo" : "Manutenção"}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      <div className="flex space-x-2">
                        <Button size="sm" variant="ghost" data-testid={`button-edit-vehicle-${vehicle.id}`}>
                          <Edit className="w-4 h-4" />
                        </Button>
                        <Button size="sm" variant="ghost" className="text-red-600" data-testid={`button-delete-vehicle-${vehicle.id}`}>
                          <Trash2 className="w-4 h-4" />
                        </Button>
                      </div>
                    </TableCell>
                  </TableRow>
                );
              })}
            </TableBody>
          </Table>
        );

      case "suppliers":
        return (
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Nome</TableHead>
                <TableHead>Email</TableHead>
                <TableHead>Telefone</TableHead>
                <TableHead>Categoria</TableHead>
                <TableHead>Ações</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {data.map((supplier: any) => (
                <TableRow key={supplier.id} data-testid={`row-supplier-${supplier.id}`}>
                  <TableCell className="font-medium">{supplier.name}</TableCell>
                  <TableCell>
                    <div className="flex items-center">
                      <Mail className="w-4 h-4 mr-2" />
                      {supplier.email}
                    </div>
                  </TableCell>
                  <TableCell>
                    {supplier.phone && (
                      <div className="flex items-center">
                        <Phone className="w-4 h-4 mr-2" />
                        {supplier.phone}
                      </div>
                    )}
                  </TableCell>
                  <TableCell>{supplier.category}</TableCell>
                  <TableCell>
                    <div className="flex space-x-2">
                      <Button size="sm" variant="ghost" data-testid={`button-edit-supplier-${supplier.id}`}>
                        <Edit className="w-4 h-4" />
                      </Button>
                      <Button size="sm" variant="ghost" className="text-red-600" data-testid={`button-delete-supplier-${supplier.id}`}>
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        );

      default:
        return null;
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
            <h2 className="text-2xl font-bold text-foreground">Gestão Administrativa</h2>
            <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
              <DialogTrigger asChild>
                <Button data-testid="button-add-admin">
                  <Plus className="w-4 h-4 mr-2" />
                  {getAddButtonText()}
                </Button>
              </DialogTrigger>
              <DialogContent className="max-w-md">
                <DialogHeader>
                  <DialogTitle>{getAddButtonText()}</DialogTitle>
                </DialogHeader>
                {renderAddForm()}
              </DialogContent>
            </Dialog>
          </div>

          <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
            <TabsList className="grid w-full grid-cols-4">
              <TabsTrigger value="clients" data-testid="tab-clients">
                <Users className="w-4 h-4 mr-2" />
                Clientes
              </TabsTrigger>
              <TabsTrigger value="employees" data-testid="tab-employees">
                <UserPlus className="w-4 h-4 mr-2" />
                Colaboradores
              </TabsTrigger>
              <TabsTrigger value="vehicles" data-testid="tab-vehicles">
                <Truck className="w-4 h-4 mr-2" />
                Veículos
              </TabsTrigger>
              <TabsTrigger value="suppliers" data-testid="tab-suppliers">
                <Building2 className="w-4 h-4 mr-2" />
                Fornecedores
              </TabsTrigger>
            </TabsList>

            <TabsContent value={activeTab} className="space-y-6">
              <Card data-testid={`card-${activeTab}-table`}>
                <CardHeader>
                  <div className="flex justify-between items-center">
                    <CardTitle>
                      {activeTab === "clients" ? "Lista de Clientes" : 
                       activeTab === "employees" ? "Lista de Colaboradores" : 
                       activeTab === "vehicles" ? "Lista de Veículos" : 
                       "Lista de Fornecedores"}
                    </CardTitle>
                    <div className="relative">
                      <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                      <Input
                        placeholder={`Pesquisar ${activeTab === "clients" ? "clientes" : 
                                                  activeTab === "employees" ? "colaboradores" : 
                                                  activeTab === "vehicles" ? "veículos" : 
                                                  "fornecedores"}...`}
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="pl-10 w-64"
                        data-testid={`input-search-${activeTab}`}
                      />
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  {renderTable()}
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </div>
      </main>
    </div>
  );
}
