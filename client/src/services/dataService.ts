/**
 * Serviço de Dados com Operações CRUD
 * 
 * Este serviço simula uma API real usando dados mock armazenados no localStorage.
 * Todas as operações são assíncronas para simular chamadas de rede.
 * 
 * Funcionalidades:
 * - CRUD completo para todas as entidades
 * - Persistência no localStorage
 * - Simulação de delays de rede
 * - Validação de dados
 * - Tratamento de erros
 * - Preparado para substituição por API real
 */

import {
  Cliente,
  Veiculo,
  Motorista,
  Servico,
  Rota,
  Pagamento,
  Relatorio,
  mockClientes,
  mockVeiculos,
  mockMotoristas,
  mockServicos,
  mockRotas,
  mockPagamentos,
  mockRelatorios,
  gerarId,
  simularDelay
} from '../data/mockData';
import { mockCommercialVisits } from '../lib/mockData';
import type { CommercialVisit } from '@shared/schema';

// ============================================================================
// TIPOS E INTERFACES
// ============================================================================

export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  error?: string;
  message?: string;
}

export interface PaginatedResponse<T> {
  success: boolean;
  data: T[];
  pagination: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
  error?: string;
}

export interface QueryParams {
  page?: number;
  limit?: number;
  search?: string;
  status?: string;
  sortBy?: string;
  sortOrder?: 'asc' | 'desc';
  filters?: Record<string, any>;
}

// ============================================================================
// CLASSE BASE PARA OPERAÇÕES CRUD
// ============================================================================

class BaseDataService<T extends { id: string }> {
  protected storageKey: string;
  protected defaultData: T[];

  constructor(storageKey: string, defaultData: T[]) {
    this.storageKey = storageKey;
    this.defaultData = defaultData;
    this.initializeData();
  }

  /**
   * Inicializa dados no localStorage se não existirem
   */
  private initializeData(): void {
    const existingData = localStorage.getItem(this.storageKey);
    if (!existingData) {
      localStorage.setItem(this.storageKey, JSON.stringify(this.defaultData));
    }
  }

  /**
   * Obtém todos os dados do localStorage
   */
  public getData(): T[] {
    try {
      const data = localStorage.getItem(this.storageKey);
      return data ? JSON.parse(data) : this.defaultData;
    } catch (error) {
      console.error(`Erro ao carregar dados de ${this.storageKey}:`, error);
      return this.defaultData;
    }
  }

  /**
   * Salva dados no localStorage
   */
  public saveData(data: T[]): void {
    try {
      localStorage.setItem(this.storageKey, JSON.stringify(data));
    } catch (error) {
      console.error(`Erro ao salvar dados em ${this.storageKey}:`, error);
      throw new Error('Erro ao salvar dados');
    }
  }

  /**
   * Lista todos os registros com paginação e filtros
   */
  async list(params: QueryParams = {}): Promise<PaginatedResponse<T>> {
    await simularDelay(500);

    try {
      let data = this.getData();
      const { page = 1, limit = 10, search, status, sortBy, sortOrder = 'asc', filters } = params;

      // Aplicar filtros
      if (search) {
        data = data.filter(item => 
          JSON.stringify(item).toLowerCase().includes(search.toLowerCase())
        );
      }

      if (status) {
        data = data.filter(item => 
          (item as any).status === status
        );
      }

      if (filters) {
        Object.entries(filters).forEach(([key, value]) => {
          if (value !== undefined && value !== null && value !== '') {
            data = data.filter(item => (item as any)[key] === value);
          }
        });
      }

      // Aplicar ordenação
      if (sortBy) {
        data.sort((a, b) => {
          const aValue = (a as any)[sortBy];
          const bValue = (b as any)[sortBy];
          
          if (sortOrder === 'asc') {
            return aValue > bValue ? 1 : -1;
          } else {
            return aValue < bValue ? 1 : -1;
          }
        });
      }

      // Aplicar paginação
      const total = data.length;
      const totalPages = Math.ceil(total / limit);
      const startIndex = (page - 1) * limit;
      const endIndex = startIndex + limit;
      const paginatedData = data.slice(startIndex, endIndex);

      return {
        success: true,
        data: paginatedData,
        pagination: {
          page,
          limit,
          total,
          totalPages
        }
      };
    } catch (error) {
      return {
        success: false,
        data: [],
        pagination: { page: 1, limit: 10, total: 0, totalPages: 0 },
        error: 'Erro ao carregar dados'
      };
    }
  }

  /**
   * Busca um registro por ID
   */
  async findById(id: string): Promise<ApiResponse<T>> {
    await simularDelay(300);

    try {
      const data = this.getData();
      const item = data.find(item => item.id === id);

      if (!item) {
        return {
          success: false,
          error: 'Registro não encontrado'
        };
      }

      return {
        success: true,
        data: item
      };
    } catch (error) {
      return {
        success: false,
        error: 'Erro ao buscar registro'
      };
    }
  }

  /**
   * Cria um novo registro
   */
  async create(item: Omit<T, 'id'>): Promise<ApiResponse<T>> {
    await simularDelay(800);

    try {
      const data = this.getData();
      const newItem = {
        ...item,
        id: gerarId(this.storageKey.replace('mock_', '').slice(0, 3))
      } as T;

      data.push(newItem);
      this.saveData(data);

      return {
        success: true,
        data: newItem,
        message: 'Registro criado com sucesso'
      };
    } catch (error) {
      return {
        success: false,
        error: 'Erro ao criar registro'
      };
    }
  }

  /**
   * Atualiza um registro existente
   */
  async update(id: string, updates: Partial<T>): Promise<ApiResponse<T>> {
    await simularDelay(600);

    try {
      const data = this.getData();
      const index = data.findIndex(item => item.id === id);

      if (index === -1) {
        return {
          success: false,
          error: 'Registro não encontrado'
        };
      }

      const updatedItem = { ...data[index], ...updates };
      data[index] = updatedItem;
      this.saveData(data);

      return {
        success: true,
        data: updatedItem,
        message: 'Registro atualizado com sucesso'
      };
    } catch (error) {
      return {
        success: false,
        error: 'Erro ao atualizar registro'
      };
    }
  }

  /**
   * Remove um registro
   */
  async delete(id: string): Promise<ApiResponse<boolean>> {
    await simularDelay(400);

    try {
      const data = this.getData();
      const index = data.findIndex(item => item.id === id);

      if (index === -1) {
        return {
          success: false,
          error: 'Registro não encontrado'
        };
      }

      data.splice(index, 1);
      this.saveData(data);

      return {
        success: true,
        data: true,
        message: 'Registro removido com sucesso'
      };
    } catch (error) {
      return {
        success: false,
        error: 'Erro ao remover registro'
      };
    }
  }

  /**
   * Remove múltiplos registros
   */
  async deleteMany(ids: string[]): Promise<ApiResponse<number>> {
    await simularDelay(800);

    try {
      const data = this.getData();
      let removedCount = 0;

      const filteredData = data.filter(item => {
        if (ids.includes(item.id)) {
          removedCount++;
          return false;
        }
        return true;
      });

      this.saveData(filteredData);

      return {
        success: true,
        data: removedCount,
        message: `${removedCount} registro(s) removido(s) com sucesso`
      };
    } catch (error) {
      return {
        success: false,
        error: 'Erro ao remover registros'
      };
    }
  }
}

// ============================================================================
// SERVIÇOS ESPECÍFICOS
// ============================================================================

/**
 * Serviço de Clientes
 */
class ClienteService extends BaseDataService<Cliente> {
  constructor() {
    super('mock_clientes', mockClientes);
  }

  /**
   * Busca clientes por documento
   */
  async findByDocumento(documento: string): Promise<ApiResponse<Cliente>> {
    await simularDelay(300);

    try {
      const data = this.getData();
      const cliente = data.find(c => c.documento === documento);

      if (!cliente) {
        return {
          success: false,
          error: 'Cliente não encontrado'
        };
      }

      return {
        success: true,
        data: cliente
      };
    } catch (error) {
      return {
        success: false,
        error: 'Erro ao buscar cliente'
      };
    }
  }

  /**
   * Atualiza status do cliente
   */
  async updateStatus(id: string, status: Cliente['status']): Promise<ApiResponse<Cliente>> {
    return this.update(id, { status });
  }
}

/**
 * Serviço de Veículos
 */
class VeiculoService extends BaseDataService<Veiculo> {
  constructor() {
    super('mock_veiculos', mockVeiculos);
  }

  /**
   * Busca veículos disponíveis
   */
  async findDisponiveis(): Promise<ApiResponse<Veiculo[]>> {
    await simularDelay(400);

    try {
      const data = this.getData();
      const disponiveis = data.filter(v => v.status === 'disponivel');

      return {
        success: true,
        data: disponiveis
      };
    } catch (error) {
      return {
        success: false,
        error: 'Erro ao buscar veículos disponíveis'
      };
    }
  }

  /**
   * Atualiza localização do veículo
   */
  async updateLocalizacao(
    id: string, 
    localizacao: Veiculo['localizacao']
  ): Promise<ApiResponse<Veiculo>> {
    return this.update(id, { localizacao });
  }
}

/**
 * Serviço de Motoristas
 */
class MotoristaService extends BaseDataService<Motorista> {
  constructor() {
    super('mock_motoristas', mockMotoristas);
  }

  /**
   * Busca motoristas disponíveis
   */
  async findDisponiveis(): Promise<ApiResponse<Motorista[]>> {
    await simularDelay(400);

    try {
      const data = this.getData();
      const disponiveis = data.filter(m => m.status === 'ativo' && !m.veiculoAtual);

      return {
        success: true,
        data: disponiveis
      };
    } catch (error) {
      return {
        success: false,
        error: 'Erro ao buscar motoristas disponíveis'
      };
    }
  }

  /**
   * Atribui veículo ao motorista
   */
  async atribuirVeiculo(motoristaId: string, veiculoId: string): Promise<ApiResponse<Motorista>> {
    return this.update(motoristaId, { veiculoAtual: veiculoId });
  }
}

/**
 * Serviço de Serviços/Viagens
 */
class ServicoService extends BaseDataService<Servico> {
  constructor() {
    super('mock_servicos', mockServicos);
  }

  /**
   * Busca serviços por cliente
   */
  async findByCliente(clienteId: string): Promise<ApiResponse<Servico[]>> {
    await simularDelay(400);

    try {
      const data = this.getData();
      const servicos = data.filter(s => s.cliente === clienteId);

      return {
        success: true,
        data: servicos
      };
    } catch (error) {
      return {
        success: false,
        error: 'Erro ao buscar serviços do cliente'
      };
    }
  }

  /**
   * Busca serviços por motorista
   */
  async findByMotorista(motoristaId: string): Promise<ApiResponse<Servico[]>> {
    await simularDelay(400);

    try {
      const data = this.getData();
      const servicos = data.filter(s => s.motorista === motoristaId);

      return {
        success: true,
        data: servicos
      };
    } catch (error) {
      return {
        success: false,
        error: 'Erro ao buscar serviços do motorista'
      };
    }
  }

  /**
   * Atualiza status do serviço
   */
  async updateStatus(id: string, status: Servico['status']): Promise<ApiResponse<Servico>> {
    const updates: Partial<Servico> = { status };

    // Adiciona timestamps baseados no status
    if (status === 'em-andamento') {
      updates.dataHoraInicio = new Date().toISOString();
    } else if (status === 'concluido') {
      updates.dataHoraFim = new Date().toISOString();
    }

    return this.update(id, updates);
  }
}

/**
 * Serviço de Rotas
 */
class RotaService extends BaseDataService<Rota> {
  constructor() {
    super('mock_rotas', mockRotas);
  }

  /**
   * Busca rotas ativas
   */
  async findAtivas(): Promise<ApiResponse<Rota[]>> {
    await simularDelay(300);

    try {
      const data = this.getData();
      const ativas = data.filter(r => r.status === 'ativa');

      return {
        success: true,
        data: ativas
      };
    } catch (error) {
      return {
        success: false,
        error: 'Erro ao buscar rotas ativas'
      };
    }
  }
}

/**
 * Serviço de Pagamentos
 */
class PagamentoService extends BaseDataService<Pagamento> {
  constructor() {
    super('mock_pagamentos', mockPagamentos);
  }

  /**
   * Busca pagamentos por cliente
   */
  async findByCliente(clienteId: string): Promise<ApiResponse<Pagamento[]>> {
    await simularDelay(400);

    try {
      const data = this.getData();
      const pagamentos = data.filter(p => p.clienteId === clienteId);

      return {
        success: true,
        data: pagamentos
      };
    } catch (error) {
      return {
        success: false,
        error: 'Erro ao buscar pagamentos do cliente'
      };
    }
  }

  /**
   * Processa pagamento
   */
  async processarPagamento(id: string): Promise<ApiResponse<Pagamento>> {
    await simularDelay(2000); // Simula processamento

    try {
      // Simula sucesso/falha (90% de sucesso)
      const sucesso = Math.random() > 0.1;
      const status = sucesso ? 'aprovado' : 'rejeitado';

      return this.update(id, { 
        status,
        dataTransacao: new Date().toISOString()
      });
    } catch (error) {
      return {
        success: false,
        error: 'Erro ao processar pagamento'
      };
    }
  }
}

/**
 * Serviço de Relatórios
 */
class RelatorioService extends BaseDataService<Relatorio> {
  constructor() {
    super('mock_relatorios', mockRelatorios);
  }

  /**
   * Gera relatório de vendas
   */
  async gerarRelatorioVendas(
    inicio: string, 
    fim: string
  ): Promise<ApiResponse<Relatorio>> {
    await simularDelay(1500);

    try {
      // Simula geração de relatório
      const relatorio: Omit<Relatorio, 'id'> = {
        tipo: 'vendas',
        periodo: { inicio, fim },
        dados: {
          totalVendas: Math.floor(Math.random() * 500000) + 100000,
          totalViagens: Math.floor(Math.random() * 100) + 20,
          ticketMedio: Math.floor(Math.random() * 10000) + 5000,
          crescimento: (Math.random() * 30) - 10 // -10% a +20%
        },
        geradoPor: 'admin-001',
        dataGeracao: new Date().toISOString()
      };

      return this.create(relatorio);
    } catch (error) {
      return {
        success: false,
        error: 'Erro ao gerar relatório'
      };
    }
  }
}

// ============================================================================
// SERVIÇO DE VISITAS COMERCIAIS
// ============================================================================

class CommercialVisitService extends BaseDataService<CommercialVisit> {
  constructor() {
    super('commercial-visits', mockCommercialVisits);
  }

  /**
   * Busca visitas por status
   */
  async findByStatus(status: CommercialVisit['status']): Promise<ApiResponse<CommercialVisit[]>> {
    await simularDelay();
    
    try {
      const data = this.getData();
      const filteredVisits = data.filter(visit => visit.status === status);
      
      return {
        success: true,
        data: filteredVisits
      };
    } catch (error) {
      return {
        success: false,
        error: 'Erro ao buscar visitas por status'
      };
    }
  }

  /**
   * Busca visitas agendadas para uma data específica
   */
  async findByDate(date: string): Promise<ApiResponse<CommercialVisit[]>> {
    await simularDelay();
    
    try {
      const data = this.getData();
      const targetDate = new Date(date).toDateString();
      const filteredVisits = data.filter(visit => {
        const visitDate = new Date(visit.scheduledDate).toDateString();
        return visitDate === targetDate;
      });
      
      return {
        success: true,
        data: filteredVisits
      };
    } catch (error) {
      return {
        success: false,
        error: 'Erro ao buscar visitas por data'
      };
    }
  }

  /**
   * Atualiza o status de uma visita
   */
  async updateStatus(id: string, status: CommercialVisit['status']): Promise<ApiResponse<CommercialVisit>> {
    await simularDelay();
    
    try {
      const data = this.getData();
      const visitIndex = data.findIndex(visit => visit.id === id);
      
      if (visitIndex === -1) {
        return {
          success: false,
          error: 'Visita não encontrada'
        };
      }
      
      data[visitIndex] = {
        ...data[visitIndex],
        status
      };
      
      this.saveData(data);
      
      return {
        success: true,
        data: data[visitIndex],
        message: 'Status da visita atualizado com sucesso'
      };
    } catch (error) {
      return {
        success: false,
        error: 'Erro ao atualizar status da visita'
      };
    }
  }

  /**
   * Marca uma visita como orçamento enviado
   */
  async markQuoteSent(id: string): Promise<ApiResponse<CommercialVisit>> {
    await simularDelay();
    
    try {
      const data = this.getData();
      const visitIndex = data.findIndex(visit => visit.id === id);
      
      if (visitIndex === -1) {
        return {
          success: false,
          error: 'Visita não encontrada'
        };
      }
      
      data[visitIndex] = {
        ...data[visitIndex],
        quoteSent: true
      };
      
      this.saveData(data);
      
      return {
        success: true,
        data: data[visitIndex],
        message: 'Orçamento marcado como enviado'
      };
    } catch (error) {
      return {
        success: false,
        error: 'Erro ao marcar orçamento como enviado'
      };
    }
  }
}

// ============================================================================
// INSTÂNCIAS DOS SERVIÇOS
// ============================================================================

export const clienteService = new ClienteService();
export const veiculoService = new VeiculoService();
export const motoristaService = new MotoristaService();
export const servicoService = new ServicoService();
export const rotaService = new RotaService();
export const pagamentoService = new PagamentoService();
export const relatorioService = new RelatorioService();
export const commercialVisitService = new CommercialVisitService();

// ============================================================================
// SERVIÇO PRINCIPAL
// ============================================================================

/**
 * Serviço principal que agrupa todos os outros serviços
 */
export const dataService = {
  clientes: clienteService,
  veiculos: veiculoService,
  motoristas: motoristaService,
  servicos: servicoService,
  rotas: rotaService,
  pagamentos: pagamentoService,
  relatorios: relatorioService,
  commercialVisits: commercialVisitService,

  /**
   * Limpa todos os dados e reinicializa com dados padrão
   */
  async resetAllData(): Promise<void> {
    localStorage.removeItem('mock_clientes');
    localStorage.removeItem('mock_veiculos');
    localStorage.removeItem('mock_motoristas');
    localStorage.removeItem('mock_servicos');
    localStorage.removeItem('mock_rotas');
    localStorage.removeItem('mock_pagamentos');
    localStorage.removeItem('mock_relatorios');

    // Reinicializa os serviços
    new ClienteService();
    new VeiculoService();
    new MotoristaService();
    new ServicoService();
    new RotaService();
    new PagamentoService();
    new RelatorioService();
  },

  /**
   * Exporta todos os dados para backup
   */
  exportData(): Record<string, any> {
    return {
      clientes: clienteService.getData(),
      veiculos: veiculoService.getData(),
      motoristas: motoristaService.getData(),
      servicos: servicoService.getData(),
      rotas: rotaService.getData(),
      pagamentos: pagamentoService.getData(),
      relatorios: relatorioService.getData(),
      exportedAt: new Date().toISOString()
    };
  },

  /**
   * Importa dados de backup
   */
  importData(data: Record<string, any>): void {
    if (data.clientes) clienteService.saveData(data.clientes);
    if (data.veiculos) veiculoService.saveData(data.veiculos);
    if (data.motoristas) motoristaService.saveData(data.motoristas);
    if (data.servicos) servicoService.saveData(data.servicos);
    if (data.rotas) rotaService.saveData(data.rotas);
    if (data.pagamentos) pagamentoService.saveData(data.pagamentos);
    if (data.relatorios) relatorioService.saveData(data.relatorios);
  }
};

export default dataService;