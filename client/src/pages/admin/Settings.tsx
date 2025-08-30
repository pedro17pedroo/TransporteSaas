import AdminSidebar from "@/components/AdminSidebar";
import AdminHeader from "@/components/AdminHeader";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useState } from "react";
import { 
  Settings as SettingsIcon, 
  Plus, 
  Package, 
  Truck, 
  Users, 
  CreditCard,
  Edit,
  Trash2,
  Save
} from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const settingFormSchema = z.object({
  name: z.string().min(1, "Nome é obrigatório"),
  description: z.string().optional(),
});

export default function Settings() {
  const [activeTab, setActiveTab] = useState("products");
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);
  const { toast } = useToast();

  // Mock settings data - would be replaced with real API calls
  const [productTypes, setProductTypes] = useState([
    { id: "1", name: "Embalagem", description: "Materiais de embalagem e proteção" },
    { id: "2", name: "Proteção", description: "Materiais para proteção de objetos" },
    { id: "3", name: "Ferramentas", description: "Ferramentas auxiliares para mudanças" },
  ]);

  const [serviceTypes, setServiceTypes] = useState([
    { id: "1", name: "Mudança Residencial", description: "Serviços de mudança para residências" },
    { id: "2", name: "Mudança Comercial", description: "Serviços de mudança para empresas" },
    { id: "3", name: "Transporte", description: "Transporte de mercadorias" },
    { id: "4", name: "Embalagem", description: "Serviços de embalagem" },
  ]);

  const [employeeTypes, setEmployeeTypes] = useState([
    { id: "1", name: "Motorista", description: "Responsável por conduzir os veículos" },
    { id: "2", name: "Assistente", description: "Auxiliar nos serviços de mudança" },
    { id: "3", name: "Gerente", description: "Gestão de operações" },
    { id: "4", name: "Administrador", description: "Gestão administrativa" },
  ]);

  const [paymentMethods, setPaymentMethods] = useState([
    { id: "1", name: "Cartão de Crédito", description: "Pagamento via cartão de crédito" },
    { id: "2", name: "Transferência Bancária", description: "Transferência bancária direta" },
    { id: "3", name: "Dinheiro", description: "Pagamento em dinheiro" },
    { id: "4", name: "Multibanco", description: "Pagamento via Multibanco" },
  ]);

  const form = useForm<z.infer<typeof settingFormSchema>>({
    resolver: zodResolver(settingFormSchema),
    defaultValues: {
      name: "",
      description: "",
    },
  });

  const onSubmit = (data: z.infer<typeof settingFormSchema>) => {
    const newItem = {
      id: Date.now().toString(),
      ...data,
    };

    switch (activeTab) {
      case "products":
        setProductTypes(prev => [newItem, ...prev]);
        break;
      case "services":
        setServiceTypes(prev => [newItem, ...prev]);
        break;
      case "employees":
        setEmployeeTypes(prev => [newItem, ...prev]);
        break;
      case "payments":
        setPaymentMethods(prev => [newItem, ...prev]);
        break;
    }

    setIsAddDialogOpen(false);
    form.reset();
    toast({ title: "Item adicionado com sucesso" });
  };

  const deleteItem = (id: string) => {
    switch (activeTab) {
      case "products":
        setProductTypes(prev => prev.filter(item => item.id !== id));
        break;
      case "services":
        setServiceTypes(prev => prev.filter(item => item.id !== id));
        break;
      case "employees":
        setEmployeeTypes(prev => prev.filter(item => item.id !== id));
        break;
      case "payments":
        setPaymentMethods(prev => prev.filter(item => item.id !== id));
        break;
    }
    toast({ title: "Item removido com sucesso" });
  };

  const getCurrentData = () => {
    switch (activeTab) {
      case "products": return productTypes;
      case "services": return serviceTypes;
      case "employees": return employeeTypes;
      case "payments": return paymentMethods;
      default: return [];
    }
  };

  const getAddButtonText = () => {
    switch (activeTab) {
      case "products": return "Adicionar Tipo de Produto";
      case "services": return "Adicionar Tipo de Serviço";
      case "employees": return "Adicionar Tipo de Colaborador";
      case "payments": return "Adicionar Método de Pagamento";
      default: return "Adicionar";
    }
  };

  const getTableTitle = () => {
    switch (activeTab) {
      case "products": return "Tipos de Produtos";
      case "services": return "Tipos de Serviços";
      case "employees": return "Tipos de Colaboradores";
      case "payments": return "Métodos de Pagamento";
      default: return "";
    }
  };

  const getEmptyStateText = () => {
    switch (activeTab) {
      case "products": return "Nenhum tipo de produto configurado";
      case "services": return "Nenhum tipo de serviço configurado";
      case "employees": return "Nenhum tipo de colaborador configurado";
      case "payments": return "Nenhum método de pagamento configurado";
      default: return "";
    }
  };

  const saveAllSettings = () => {
    // Mock save - would make API call in real implementation
    toast({ title: "Configurações salvas com sucesso" });
  };

  return (
    <div className="min-h-screen bg-background">
      <AdminSidebar />
      
      <main className="ml-64">
        <AdminHeader />
        
        <div className="p-6">
          {/* Header */}
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-2xl font-bold text-foreground">Configurações</h2>
            <div className="flex gap-2">
              <Button onClick={saveAllSettings} data-testid="button-save-settings">
                <Save className="w-4 h-4 mr-2" />
                Salvar Configurações
              </Button>
              <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
                <DialogTrigger asChild>
                  <Button data-testid="button-add-setting">
                    <Plus className="w-4 h-4 mr-2" />
                    {getAddButtonText()}
                  </Button>
                </DialogTrigger>
                <DialogContent className="max-w-md">
                  <DialogHeader>
                    <DialogTitle>{getAddButtonText()}</DialogTitle>
                  </DialogHeader>
                  <Form {...form}>
                    <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
                      <FormField
                        control={form.control}
                        name="name"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Nome</FormLabel>
                            <FormControl>
                              <Input {...field} data-testid="input-setting-name" />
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
                              <Input {...field} data-testid="input-setting-description" />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      <Button type="submit" className="w-full" data-testid="button-submit-setting">
                        Adicionar
                      </Button>
                    </form>
                  </Form>
                </DialogContent>
              </Dialog>
            </div>
          </div>

          <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
            <TabsList className="grid w-full grid-cols-4">
              <TabsTrigger value="products" data-testid="tab-product-types">
                <Package className="w-4 h-4 mr-2" />
                Tipos de Produtos
              </TabsTrigger>
              <TabsTrigger value="services" data-testid="tab-service-types">
                <Truck className="w-4 h-4 mr-2" />
                Tipos de Serviços
              </TabsTrigger>
              <TabsTrigger value="employees" data-testid="tab-employee-types">
                <Users className="w-4 h-4 mr-2" />
                Tipos de Colaboradores
              </TabsTrigger>
              <TabsTrigger value="payments" data-testid="tab-payment-methods">
                <CreditCard className="w-4 h-4 mr-2" />
                Métodos de Pagamento
              </TabsTrigger>
            </TabsList>

            <TabsContent value={activeTab} className="space-y-6">
              <Card data-testid={`card-${activeTab}-settings`}>
                <CardHeader>
                  <CardTitle>{getTableTitle()}</CardTitle>
                </CardHeader>
                <CardContent>
                  {getCurrentData().length === 0 ? (
                    <div className="text-center py-8">
                      <SettingsIcon className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
                      <p className="text-muted-foreground">{getEmptyStateText()}</p>
                    </div>
                  ) : (
                    <Table>
                      <TableHeader>
                        <TableRow>
                          <TableHead>Nome</TableHead>
                          <TableHead>Descrição</TableHead>
                          <TableHead>Ações</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {getCurrentData().map((item) => (
                          <TableRow key={item.id} data-testid={`row-${activeTab}-${item.id}`}>
                            <TableCell className="font-medium">{item.name}</TableCell>
                            <TableCell className="text-muted-foreground">
                              {item.description || "-"}
                            </TableCell>
                            <TableCell>
                              <div className="flex space-x-2">
                                <Button 
                                  size="sm" 
                                  variant="ghost" 
                                  data-testid={`button-edit-${activeTab}-${item.id}`}
                                >
                                  <Edit className="w-4 h-4" />
                                </Button>
                                <Button 
                                  size="sm" 
                                  variant="ghost" 
                                  className="text-red-600 hover:text-red-800"
                                  onClick={() => deleteItem(item.id)}
                                  data-testid={`button-delete-${activeTab}-${item.id}`}
                                >
                                  <Trash2 className="w-4 h-4" />
                                </Button>
                              </div>
                            </TableCell>
                          </TableRow>
                        ))}
                      </TableBody>
                    </Table>
                  )}
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </div>
      </main>
    </div>
  );
}
