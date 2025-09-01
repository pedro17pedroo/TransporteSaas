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
import { useState, useEffect } from "react";
import { 
  Package, 
  AlertTriangle, 
  DollarSign, 
  Plus, 
  QrCode, 
  Edit,
  Trash2,
  Search,
  TrendingUp,
  TrendingDown
} from "lucide-react";
import { insertStockProductSchema, insertStockMovementSchema } from "@shared/schema";
import { apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import { initializeStockProducts } from "@/lib/mockData";

const productFormSchema = insertStockProductSchema.extend({
  qrCode: z.string().min(1, "QR Code é obrigatório"),
});

const movementFormSchema = insertStockMovementSchema;

// Interfaces
interface Product {
  id: string;
  name: string;
  description: string;
  category: string;
  quantity: number;
  location: string;
  qrCode: string;
  createdAt: Date;
}

interface Movement {
  id: string;
  productId: string;
  type: "in" | "out";
  quantity: number;
  serviceId?: string | null;
  reason: string;
  createdAt: Date;
}

export default function StockManagement() {
  const { toast } = useToast();
  const queryClient = useQueryClient();
  const [activeTab, setActiveTab] = useState("products");
  const [isAddProductOpen, setIsAddProductOpen] = useState(false);
  const [isAddMovementOpen, setIsAddMovementOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");

  // Initialize stock data on component mount
  useEffect(() => {
    initializeStockProducts();
  }, []);

  // Queries
  const { data: products = [], isLoading: productsLoading } = useQuery<Product[]>({
    queryKey: ["/api/stock-products"],
  });

  const { data: movements = [], isLoading: movementsLoading } = useQuery<Movement[]>({
    queryKey: ["/api/stock-movements"],
  });

  // Mutations
  const addProductMutation = useMutation({
    mutationFn: async (data: z.infer<typeof productFormSchema>) => {
      const response = await apiRequest("POST", "/api/stock-products", data);
      return response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/stock-products"] });
      setIsAddProductOpen(false);
      productForm.reset();
      toast({
        title: "Produto adicionado",
        description: "O produto foi adicionado com sucesso.",
      });
    },
    onError: (error) => {
      toast({
        title: "Erro",
        description: "Erro ao adicionar produto.",
        variant: "destructive",
      });
    },
  });

  const addMovementMutation = useMutation({
    mutationFn: async (data: z.infer<typeof movementFormSchema>) => {
      const response = await apiRequest("POST", "/api/stock-movements", data);
      return response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/stock-movements"] });
      queryClient.invalidateQueries({ queryKey: ["/api/stock-products"] });
      setIsAddMovementOpen(false);
      movementForm.reset();
      toast({
        title: "Movimentação registrada",
        description: "A movimentação foi registrada com sucesso.",
      });
    },
    onError: (error) => {
      toast({
        title: "Erro",
        description: "Erro ao registrar movimentação.",
        variant: "destructive",
      });
    },
  });

  // Forms
  const productForm = useForm<z.infer<typeof productFormSchema>>({
    resolver: zodResolver(productFormSchema),
    defaultValues: {
      name: "",
      description: "",
      category: "",
      quantity: 0,
      location: "",
      qrCode: "",
    },
  });

  const movementForm = useForm<z.infer<typeof movementFormSchema>>({
    resolver: zodResolver(movementFormSchema),
    defaultValues: {
      productId: "",
      type: "in",
      quantity: 0,
      reason: "",
    },
  });

  // Form handlers
  const onSubmitProduct = (data: z.infer<typeof productFormSchema>) => {
    addProductMutation.mutate(data);
  };

  const onSubmitMovement = (data: z.infer<typeof movementFormSchema>) => {
    addMovementMutation.mutate(data);
  };

  // Filtering and calculations
  const filteredProducts = products.filter((product: Product) =>
    product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    product.category.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const totalProducts = products.length;
  const lowStockProducts = products.filter((product: Product) => product.quantity < 10).length;
  const totalValue = products.reduce((sum: number, product: Product) => sum + (product.quantity * 120), 0);

  return (
    <div className="min-h-screen bg-background">
      <AdminSidebar />
      
      <main className="ml-64">
        <AdminHeader />
        
        <div className="p-6">
          {/* Header */}
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-2xl font-bold text-foreground">Gestão de Stock</h2>
          </div>

          {/* Overview Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            <Card data-testid="card-total-products">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-muted-foreground text-sm">Total de Produtos</p>
                    <p className="text-2xl font-bold text-card-foreground">{totalProducts}</p>
                  </div>
                  <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                    <Package className="w-6 h-6 text-primary" />
                  </div>
                </div>
              </CardContent>
            </Card>
            
            <Card data-testid="card-low-stock">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-muted-foreground text-sm">Produtos em Falta</p>
                    <p className="text-2xl font-bold text-red-600">{lowStockProducts}</p>
                  </div>
                  <div className="w-12 h-12 bg-red-500/10 rounded-lg flex items-center justify-center">
                    <AlertTriangle className="w-6 h-6 text-red-600" />
                  </div>
                </div>
              </CardContent>
            </Card>
            
            <Card data-testid="card-total-value">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-muted-foreground text-sm">Valor Total do Stock</p>
                    <p className="text-2xl font-bold text-card-foreground">Kz{totalValue.toLocaleString()}</p>
                  </div>
                  <div className="w-12 h-12 bg-green-500/10 rounded-lg flex items-center justify-center">
                    <DollarSign className="w-6 h-6 text-green-600" />
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Tabs for Products and Movements */}
          <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
            <TabsList className="grid w-full grid-cols-2">
              <TabsTrigger value="products" data-testid="tab-products">Produtos</TabsTrigger>
              <TabsTrigger value="movements" data-testid="tab-movements">Movimentações</TabsTrigger>
            </TabsList>
            
            <TabsContent value="products">
              <div className="space-y-6">
                {/* Add Product Button */}
                <div className="flex justify-end">
                  <Dialog open={isAddProductOpen} onOpenChange={setIsAddProductOpen}>
                    <DialogTrigger asChild>
                      <Button data-testid="button-add-product">
                        <Plus className="w-4 h-4 mr-2" />
                        Adicionar Produto
                      </Button>
                    </DialogTrigger>
                    <DialogContent>
                      <DialogHeader>
                        <DialogTitle>Novo Produto</DialogTitle>
                      </DialogHeader>
                      <Form {...productForm}>
                        <form onSubmit={productForm.handleSubmit(onSubmitProduct)} className="space-y-4">
                          <FormField
                            control={productForm.control}
                            name="name"
                            render={({ field }) => (
                              <FormItem>
                                <FormLabel>Nome</FormLabel>
                                <FormControl>
                                  <Input {...field} data-testid="input-product-name" />
                                </FormControl>
                                <FormMessage />
                              </FormItem>
                            )}
                          />
                          <FormField
                            control={productForm.control}
                            name="description"
                            render={({ field }) => (
                              <FormItem>
                                <FormLabel>Descrição</FormLabel>
                                <FormControl>
                                  <Input {...field} value={field.value || ""} data-testid="input-product-description" />
                                </FormControl>
                                <FormMessage />
                              </FormItem>
                            )}
                          />
                          <FormField
                            control={productForm.control}
                            name="category"
                            render={({ field }) => (
                              <FormItem>
                                <FormLabel>Categoria</FormLabel>
                                <FormControl>
                                  <Input {...field} data-testid="input-product-category" />
                                </FormControl>
                                <FormMessage />
                              </FormItem>
                            )}
                          />
                          <FormField
                            control={productForm.control}
                            name="quantity"
                            render={({ field }) => (
                              <FormItem>
                                <FormLabel>Quantidade</FormLabel>
                                <FormControl>
                                  <Input 
                                    type="number" 
                                    {...field} 
                                    onChange={(e) => field.onChange(parseInt(e.target.value) || 0)}
                                    data-testid="input-product-quantity"
                                  />
                                </FormControl>
                                <FormMessage />
                              </FormItem>
                            )}
                          />
                          <FormField
                            control={productForm.control}
                            name="location"
                            render={({ field }) => (
                              <FormItem>
                                <FormLabel>Localização</FormLabel>
                                <FormControl>
                                  <Input {...field} data-testid="input-product-location" />
                                </FormControl>
                                <FormMessage />
                              </FormItem>
                            )}
                          />
                          <FormField
                            control={productForm.control}
                            name="qrCode"
                            render={({ field }) => (
                              <FormItem>
                                <FormLabel>QR Code</FormLabel>
                                <FormControl>
                                  <Input {...field} data-testid="input-product-qrcode" />
                                </FormControl>
                                <FormMessage />
                              </FormItem>
                            )}
                          />
                          <Button 
                            type="submit" 
                            className="w-full" 
                            disabled={addProductMutation.isPending}
                            data-testid="button-submit-product"
                          >
                            {addProductMutation.isPending ? "Adicionando..." : "Adicionar Produto"}
                          </Button>
                        </form>
                      </Form>
                    </DialogContent>
                  </Dialog>
                </div>

                {/* Products Table */}
                <Card data-testid="card-products-table">
                  <CardHeader>
                    <div className="flex justify-between items-center">
                      <CardTitle>Lista de Produtos</CardTitle>
                      <div className="relative">
                        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                        <Input
                          placeholder="Pesquisar produtos..."
                          value={searchTerm}
                          onChange={(e) => setSearchTerm(e.target.value)}
                          className="pl-10 w-64"
                          data-testid="input-search-products"
                        />
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent>
                    {productsLoading ? (
                      <div className="text-center py-8">
                        <p className="text-muted-foreground">Carregando produtos...</p>
                      </div>
                    ) : filteredProducts.length === 0 ? (
                      <div className="text-center py-8">
                        <Package className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
                        <p className="text-muted-foreground">
                          {searchTerm ? "Nenhum produto encontrado" : "Nenhum produto cadastrado"}
                        </p>
                      </div>
                    ) : (
                      <Table>
                        <TableHeader>
                          <TableRow>
                            <TableHead>Produto</TableHead>
                            <TableHead>Categoria</TableHead>
                            <TableHead>Quantidade</TableHead>
                            <TableHead>Localização</TableHead>
                            <TableHead>Status</TableHead>
                            <TableHead>Ações</TableHead>
                          </TableRow>
                        </TableHeader>
                        <TableBody>
                          {filteredProducts.map((product: Product) => (
                            <TableRow key={product.id}>
                              <TableCell>
                                <div>
                                  <p className="font-medium text-card-foreground">{product.name}</p>
                                  <p className="text-sm text-muted-foreground">{product.description}</p>
                                </div>
                              </TableCell>
                              <TableCell>
                                <Badge variant="outline">{product.category}</Badge>
                              </TableCell>
                              <TableCell>
                                <span className="font-medium text-card-foreground">{product.quantity}</span>
                              </TableCell>
                              <TableCell>
                                <span className="text-muted-foreground">{product.location}</span>
                              </TableCell>
                              <TableCell>
                                <Badge 
                                  variant={product.quantity < 10 ? "destructive" : "default"}
                                  className={product.quantity < 10 ? "bg-red-100 text-red-800" : "bg-green-100 text-green-800"}
                                >
                                  {product.quantity < 10 ? "Em Falta" : "Em Stock"}
                                </Badge>
                              </TableCell>
                              <TableCell>
                                <div className="flex gap-2">
                                  <Button variant="outline" size="sm">
                                    <Edit className="w-4 h-4" />
                                  </Button>
                                  <Button variant="outline" size="sm">
                                    <QrCode className="w-4 h-4" />
                                  </Button>
                                  <Button variant="outline" size="sm" className="text-red-600 hover:text-red-700">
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
              </div>
            </TabsContent>

            <TabsContent value="movements">
              <div className="space-y-6">
                {/* Add Movement Button */}
                <div className="flex justify-end">
                  <Dialog open={isAddMovementOpen} onOpenChange={setIsAddMovementOpen}>
                    <DialogTrigger asChild>
                      <Button variant="outline" data-testid="button-add-movement">
                        Registrar Movimentação
                      </Button>
                    </DialogTrigger>
                    <DialogContent>
                      <DialogHeader>
                        <DialogTitle>Nova Movimentação</DialogTitle>
                      </DialogHeader>
                      <Form {...movementForm}>
                        <form onSubmit={movementForm.handleSubmit(onSubmitMovement)} className="space-y-4">
                          <FormField
                            control={movementForm.control}
                            name="productId"
                            render={({ field }) => (
                              <FormItem>
                                <FormLabel>Produto</FormLabel>
                                <FormControl>
                                  <Select onValueChange={field.onChange} value={field.value}>
                                    <SelectTrigger data-testid="select-movement-product">
                                      <SelectValue placeholder="Selecione um produto" />
                                    </SelectTrigger>
                                    <SelectContent>
                                      {products.map((product: Product) => (
                                        <SelectItem key={product.id} value={product.id}>
                                          {product.name}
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
                            control={movementForm.control}
                            name="type"
                            render={({ field }) => (
                              <FormItem>
                                <FormLabel>Tipo</FormLabel>
                                <FormControl>
                                  <Select onValueChange={field.onChange} value={field.value}>
                                    <SelectTrigger data-testid="select-movement-type">
                                      <SelectValue />
                                    </SelectTrigger>
                                    <SelectContent>
                                      <SelectItem value="in">Entrada</SelectItem>
                                      <SelectItem value="out">Saída</SelectItem>
                                    </SelectContent>
                                  </Select>
                                </FormControl>
                                <FormMessage />
                              </FormItem>
                            )}
                          />
                          <FormField
                            control={movementForm.control}
                            name="quantity"
                            render={({ field }) => (
                              <FormItem>
                                <FormLabel>Quantidade</FormLabel>
                                <FormControl>
                                  <Input 
                                    type="number" 
                                    {...field} 
                                    onChange={(e) => field.onChange(parseInt(e.target.value) || 0)}
                                    data-testid="input-movement-quantity"
                                  />
                                </FormControl>
                                <FormMessage />
                              </FormItem>
                            )}
                          />
                          <FormField
                            control={movementForm.control}
                            name="reason"
                            render={({ field }) => (
                              <FormItem>
                                <FormLabel>Motivo</FormLabel>
                                <FormControl>
                                  <Input {...field} value={field.value || ""} data-testid="input-movement-reason" />
                                </FormControl>
                                <FormMessage />
                              </FormItem>
                            )}
                          />
                          <Button 
                            type="submit" 
                            className="w-full" 
                            disabled={addMovementMutation.isPending}
                            data-testid="button-submit-movement"
                          >
                            {addMovementMutation.isPending ? "Registrando..." : "Registrar Movimentação"}
                          </Button>
                        </form>
                      </Form>
                    </DialogContent>
                  </Dialog>
                </div>

                {/* Movements History */}
                <Card data-testid="card-movements-history">
                  <CardHeader>
                    <CardTitle>Histórico de Movimentação</CardTitle>
                  </CardHeader>
                  <CardContent>
                    {movementsLoading ? (
                      <div className="text-center py-8">
                        <p className="text-muted-foreground">Carregando movimentações...</p>
                      </div>
                    ) : movements.length === 0 ? (
                      <div className="text-center py-8">
                        <TrendingUp className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
                        <p className="text-muted-foreground">Nenhuma movimentação registrada</p>
                      </div>
                    ) : (
                      <div className="space-y-4">
                        {movements.map((movement: Movement) => {
                          const product = products.find((p: Product) => p.id === movement.productId);
                          const isInbound = movement.type === "in";
                          
                          return (
                            <div key={movement.id} className="flex items-center justify-between p-4 border rounded-lg">
                              <div className="flex items-center gap-4">
                                <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                                  isInbound ? "bg-green-100" : "bg-red-100"
                                }`}>
                                  {isInbound ? (
                                    <TrendingUp className="w-5 h-5 text-green-600" />
                                  ) : (
                                    <TrendingDown className="w-5 h-5 text-red-600" />
                                  )}
                                </div>
                                <div>
                                  <p className="font-medium text-card-foreground">
                                    {product?.name || "Produto não encontrado"}
                                  </p>
                                  <p className="text-sm text-muted-foreground">
                                    {isInbound ? "Entrada" : "Saída"} de {movement.quantity} unidades
                                  </p>
                                  {movement.reason && (
                                    <p className="text-sm text-muted-foreground">{movement.reason}</p>
                                  )}
                                </div>
                              </div>
                              <div className="text-right">
                                <p className="text-sm font-medium text-card-foreground">
                                  {isInbound ? "+" : "-"}{movement.quantity}
                                </p>
                                <p className="text-xs text-muted-foreground">
                                  {new Date(movement.createdAt).toLocaleDateString()}
                                </p>
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    )}
                  </CardContent>
                </Card>
              </div>
            </TabsContent>
          </Tabs>
        </div>
      </main>
    </div>
  );
}
