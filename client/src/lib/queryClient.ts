import { QueryClient, QueryFunction } from "@tanstack/react-query";
import { dataService } from "../services/dataService";
import type { InsertCommercialVisit } from "@shared/schema";

async function throwIfResNotOk(res: Response) {
  if (!res.ok) {
    const text = (await res.text()) || res.statusText;
    throw new Error(`${res.status}: ${text}`);
  }
}

// Adaptadores para converter dados mockados para o formato do schema
function adaptServicoToService(servico: any) {
  return {
    id: servico.id,
    clientId: servico.cliente,
    vehicleId: servico.veiculo,
    type: servico.tipo,
    status: servico.status === 'solicitado' ? 'scheduled' : 
            servico.status === 'em-andamento' ? 'in_progress' : 
            servico.status === 'concluido' ? 'completed' : 
            servico.status === 'cancelado' ? 'cancelled' : 'scheduled',
    scheduledDate: servico.dataHoraAgendada,
    description: `${servico.origem.endereco} → ${servico.destino.endereco}`,
    price: servico.valor?.toString(),
    createdAt: servico.dataHoraSolicitacao
  };
}

function adaptClienteToClient(cliente: any) {
  return {
    id: cliente.id,
    name: cliente.nome,
    email: cliente.email,
    phone: cliente.telefone,
    address: `${cliente.endereco.rua}, ${cliente.endereco.numero}, ${cliente.endereco.bairro}, ${cliente.endereco.cidade}`,
    createdAt: cliente.dataCadastro
  };
}

function adaptVeiculoToVehicle(veiculo: any) {
  return {
    id: veiculo.id,
    name: `${veiculo.marca} ${veiculo.modelo}`,
    licensePlate: veiculo.placa,
    driverId: veiculo.motoristaAtual,
    status: veiculo.status === 'disponivel' ? 'available' : 
            veiculo.status === 'em-uso' ? 'active' : 
            veiculo.status === 'manutencao' ? 'maintenance' : 'available',
    latitude: veiculo.localizacao?.lat?.toString(),
    longitude: veiculo.localizacao?.lng?.toString(),
    lastUpdate: veiculo.ultimaAtualizacao
  };
}

// Interceptador para todas as APIs mockadas
async function handleMockAPI(
  method: string,
  url: string,
  data?: unknown
): Promise<Response | null> {
  const urlPath = new URL(url, window.location.origin).pathname;
  
  // === SERVIÇOS ===
  if (urlPath === "/api/services") {
    if (method === "GET") {
      const result = await dataService.servicos.list();
      const adaptedData = (result.data || []).map(adaptServicoToService);
      return new Response(JSON.stringify(adaptedData), {
        status: result.success ? 200 : 500,
        headers: { "Content-Type": "application/json" }
      });
    }
    
    if (method === "POST") {
      // Adapta dados do frontend para o formato do mock
      const serviceData = data as any;
      const mockData = {
        cliente: serviceData.clientId,
        veiculo: serviceData.vehicleId,
        tipo: serviceData.type,
        status: 'solicitado' as const,
        origem: {
          endereco: serviceData.description || 'Origem não especificada',
          coordenadas: { lat: 0, lng: 0 }
        },
        destino: {
          endereco: 'Destino não especificado',
          coordenadas: { lat: 0, lng: 0 }
        },
        dataHoraAgendada: serviceData.scheduledDate || new Date().toISOString(),
        dataHoraSolicitacao: new Date().toISOString(),
        valor: serviceData.price ? parseFloat(serviceData.price) : 0,
        formaPagamento: 'dinheiro' as const,
        statusPagamento: 'pendente' as const,
        distancia: 0,
        duracao: 0
      };
      
      const result = await dataService.servicos.create(mockData);
      const adaptedResult = result.data ? adaptServicoToService(result.data) : null;
      return new Response(JSON.stringify(adaptedResult), {
        status: result.success ? 201 : 400,
        headers: { "Content-Type": "application/json" }
      });
    }
  }
  
  // Intercepta PATCH para atualizar status de serviços
  if (urlPath.startsWith("/api/services/") && method === "PATCH") {
    const id = urlPath.split("/").pop();
    if (id && data && typeof data === "object" && "status" in data) {
      // Converte status do frontend para o formato do mock
      const frontendStatus = (data as any).status;
      const mockStatus = frontendStatus === 'scheduled' ? 'solicitado' :
                        frontendStatus === 'in_progress' ? 'em-andamento' :
                        frontendStatus === 'completed' ? 'concluido' :
                        frontendStatus === 'cancelled' ? 'cancelado' : 'solicitado';
      
      const result = await dataService.servicos.updateStatus(id, mockStatus);
      const adaptedResult = result.data ? adaptServicoToService(result.data) : null;
      return new Response(JSON.stringify(adaptedResult), {
        status: result.success ? 200 : 400,
        headers: { "Content-Type": "application/json" }
      });
    }
  }
  
  // === CLIENTES ===
  if (urlPath === "/api/clients") {
    if (method === "GET") {
      const result = await dataService.clientes.list();
      const adaptedData = (result.data || []).map(adaptClienteToClient);
      return new Response(JSON.stringify(adaptedData), {
        status: result.success ? 200 : 500,
        headers: { "Content-Type": "application/json" }
      });
    }
  }
  
  // === VEÍCULOS ===
  if (urlPath === "/api/vehicles") {
    if (method === "GET") {
      const result = await dataService.veiculos.list();
      const adaptedData = (result.data || []).map(adaptVeiculoToVehicle);
      return new Response(JSON.stringify(adaptedData), {
        status: result.success ? 200 : 500,
        headers: { "Content-Type": "application/json" }
      });
    }
  }
  
  // === STORAGE BOXES ===
  if (urlPath === "/api/storage-boxes") {
    if (method === "GET") {
      const mockStorageBoxes = JSON.parse(localStorage.getItem('mockStorageBoxes') || '[]');
      return new Response(JSON.stringify(mockStorageBoxes), {
        status: 200,
        headers: { "Content-Type": "application/json" }
      });
    }
    
    if (method === "POST") {
      const mockStorageBoxes = JSON.parse(localStorage.getItem('mockStorageBoxes') || '[]');
      const newBox = {
        id: `box-${Date.now()}`,
        ...data as any,
        createdAt: new Date().toISOString()
      };
      mockStorageBoxes.push(newBox);
      localStorage.setItem('mockStorageBoxes', JSON.stringify(mockStorageBoxes));
      return new Response(JSON.stringify(newBox), {
        status: 201,
        headers: { "Content-Type": "application/json" }
      });
    }
  }
  
  // Intercepta PUT para atualizar storage boxes
  if (urlPath.startsWith("/api/storage-boxes/") && method === "PUT") {
    const id = urlPath.split("/").pop();
    if (id) {
      const mockStorageBoxes = JSON.parse(localStorage.getItem('mockStorageBoxes') || '[]');
      const boxIndex = mockStorageBoxes.findIndex((box: any) => box.id === id);
      if (boxIndex !== -1) {
        mockStorageBoxes[boxIndex] = { ...mockStorageBoxes[boxIndex], ...data as any };
        localStorage.setItem('mockStorageBoxes', JSON.stringify(mockStorageBoxes));
        return new Response(JSON.stringify(mockStorageBoxes[boxIndex]), {
          status: 200,
          headers: { "Content-Type": "application/json" }
        });
      }
    }
  }

  // === PRODUTOS DE STOCK ===
  if (urlPath === "/api/stock-products") {
    if (method === "GET") {
      const stockProducts = JSON.parse(localStorage.getItem('stock-products') || '[]');
      return new Response(JSON.stringify(stockProducts), {
        status: 200,
        headers: { "Content-Type": "application/json" }
      });
    }
    
    if (method === "POST") {
      const stockProducts = JSON.parse(localStorage.getItem('stock-products') || '[]');
      const newProduct = {
        id: `prod-${Date.now()}`,
        ...data as any,
        dataCadastro: new Date().toISOString(),
        valorTotal: (data as any).preco * (data as any).quantidadeAtual
      };
      stockProducts.push(newProduct);
      localStorage.setItem('stock-products', JSON.stringify(stockProducts));
      return new Response(JSON.stringify(newProduct), {
        status: 201,
        headers: { "Content-Type": "application/json" }
      });
    }
  }
  
  // Intercepta PUT para atualizar produtos de stock
  if (urlPath.startsWith("/api/stock-products/") && method === "PUT") {
    const id = urlPath.split("/").pop();
    if (id) {
      const stockProducts = JSON.parse(localStorage.getItem('stock-products') || '[]');
      const productIndex = stockProducts.findIndex((product: any) => product.id === id);
      if (productIndex !== -1) {
        const updatedProduct = { 
          ...stockProducts[productIndex], 
          ...data as any,
          valorTotal: ((data as any).preco || stockProducts[productIndex].preco) * 
                     ((data as any).quantidadeAtual || stockProducts[productIndex].quantidadeAtual)
        };
        stockProducts[productIndex] = updatedProduct;
        localStorage.setItem('stock-products', JSON.stringify(stockProducts));
        return new Response(JSON.stringify(updatedProduct), {
          status: 200,
          headers: { "Content-Type": "application/json" }
        });
      }
    }
  }
  
  // Intercepta DELETE para remover produtos de stock
  if (urlPath.startsWith("/api/stock-products/") && method === "DELETE") {
    const id = urlPath.split("/").pop();
    if (id) {
      const stockProducts = JSON.parse(localStorage.getItem('stock-products') || '[]');
      const filteredProducts = stockProducts.filter((product: any) => product.id !== id);
      localStorage.setItem('stock-products', JSON.stringify(filteredProducts));
      return new Response(JSON.stringify({ success: true }), {
        status: 200,
        headers: { "Content-Type": "application/json" }
      });
    }
  }
  
  // === MOVIMENTAÇÕES DE STOCK ===
  if (urlPath === "/api/stock-movements") {
    if (method === "GET") {
      const stockMovements = JSON.parse(localStorage.getItem('stock-movements') || '[]');
      return new Response(JSON.stringify(stockMovements), {
        status: 200,
        headers: { "Content-Type": "application/json" }
      });
    }
    
    if (method === "POST") {
      const stockMovements = JSON.parse(localStorage.getItem('stock-movements') || '[]');
      const stockProducts = JSON.parse(localStorage.getItem('stock-products') || '[]');
      
      const movementData = data as any;
      const productIndex = stockProducts.findIndex((p: any) => p.id === movementData.produtoId);
      
      if (productIndex !== -1) {
        const product = stockProducts[productIndex];
        const quantidadeAnterior = product.quantidadeAtual;
        let novaQuantidade = quantidadeAnterior;
        
        // Calcula nova quantidade baseada no tipo de movimentação
        if (movementData.tipo === 'entrada' || movementData.tipo === 'ajuste') {
          novaQuantidade = quantidadeAnterior + movementData.quantidade;
        } else if (movementData.tipo === 'saida') {
          novaQuantidade = Math.max(0, quantidadeAnterior - movementData.quantidade);
        }
        
        // Cria a movimentação
        const newMovement = {
          id: `mov-${Date.now()}`,
          ...movementData,
          quantidadeAnterior,
          quantidadeAtual: novaQuantidade,
          dataMovimentacao: new Date().toISOString(),
          valorUnitario: product.preco,
          valorTotal: product.preco * movementData.quantidade
        };
        
        // Atualiza o produto
        product.quantidadeAtual = novaQuantidade;
        product.valorTotal = product.preco * novaQuantidade;
        product.ultimaMovimentacao = newMovement.dataMovimentacao;
        
        // Salva as alterações
        stockMovements.push(newMovement);
        localStorage.setItem('stock-movements', JSON.stringify(stockMovements));
        localStorage.setItem('stock-products', JSON.stringify(stockProducts));
        
        return new Response(JSON.stringify(newMovement), {
          status: 201,
          headers: { "Content-Type": "application/json" }
        });
      }
      
      return new Response(JSON.stringify({ error: 'Produto não encontrado' }), {
        status: 404,
        headers: { "Content-Type": "application/json" }
      });
    }
  }

  // === VISITAS COMERCIAIS ===
  if (urlPath === "/api/commercial-visits") {
    if (method === "GET") {
      const result = await dataService.commercialVisits.list();
      return new Response(JSON.stringify(result.data || []), {
        status: result.success ? 200 : 500,
        headers: { "Content-Type": "application/json" }
      });
    }
    
    if (method === "POST") {
      const visitData = {
        ...data as any,
        createdAt: new Date()
      };
      const result = await dataService.commercialVisits.create(visitData);
      return new Response(JSON.stringify(result.data), {
        status: result.success ? 201 : 400,
        headers: { "Content-Type": "application/json" }
      });
    }
  }
  
  // Intercepta PUT para atualizar status de visitas comerciais
  if (urlPath.startsWith("/api/commercial-visits/") && method === "PUT") {
    const id = urlPath.split("/").pop();
    if (id && data && typeof data === "object" && "status" in data) {
      const result = await dataService.commercialVisits.updateStatus(id, (data as any).status);
      return new Response(JSON.stringify(result.data), {
        status: result.success ? 200 : 400,
        headers: { "Content-Type": "application/json" }
      });
    }
  }
  
  // Se não for uma rota interceptada, retorna null
  return null;
}

export async function apiRequest(
  method: string,
  url: string,
  data?: unknown | undefined,
): Promise<Response> {
  // Tenta interceptar chamadas de APIs mockadas
  const interceptedResponse = await handleMockAPI(method, url, data);
  if (interceptedResponse) {
    return interceptedResponse;
  }
  
  // Chamada normal para outras APIs
  const res = await fetch(url, {
    method,
    headers: data ? { "Content-Type": "application/json" } : {},
    body: data ? JSON.stringify(data) : undefined,
    credentials: "include",
  });

  await throwIfResNotOk(res);
  return res;
}

type UnauthorizedBehavior = "returnNull" | "throw";
export const getQueryFn: <T>(options: {
  on401: UnauthorizedBehavior;
}) => QueryFunction<T> =
  ({ on401: unauthorizedBehavior }) =>
  async ({ queryKey }) => {
    const url = queryKey.join("/") as string;
    
    // Tenta interceptar chamadas de APIs mockadas
    const interceptedResponse = await handleMockAPI("GET", url);
    if (interceptedResponse) {
      if (unauthorizedBehavior === "returnNull" && interceptedResponse.status === 401) {
        return null;
      }
      await throwIfResNotOk(interceptedResponse);
      return await interceptedResponse.json();
    }
    
    // Chamada normal para outras APIs
    const res = await fetch(url, {
      credentials: "include",
    });

    if (unauthorizedBehavior === "returnNull" && res.status === 401) {
      return null;
    }

    await throwIfResNotOk(res);
    return await res.json();
  };

export const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      queryFn: getQueryFn({ on401: "throw" }),
      refetchInterval: false,
      refetchOnWindowFocus: false,
      staleTime: Infinity,
      retry: false,
    },
    mutations: {
      retry: false,
    },
  },
});
