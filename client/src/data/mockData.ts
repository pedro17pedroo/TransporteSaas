// Mock data for the transport application
import { User } from '../components/AuthProvider';

// Interfaces
export interface Cliente {
  id: string;
  nome: string;
  email: string;
  telefone: string;
  documento: string; // CPF ou CNPJ
  tipoDocumento: 'cpf' | 'cnpj';
  endereco: {
    rua: string;
    numero: string;
    bairro: string;
    cidade: string;
    provincia: string;
    cep: string;
    coordenadas?: {
      lat: number;
      lng: number;
    };
  };
  status: 'ativo' | 'inativo' | 'bloqueado';
  dataCadastro: string;
  ultimaViagem?: string;
  totalViagens: number;
  valorTotal: number; // Em Kwanzas
  observacoes?: string;
}

export interface Veiculo {
  id: string;
  placa: string;
  marca: string;
  modelo: string;
  ano: number;
  cor: string;
  combustivel: 'gasolina' | 'diesel' | 'eletrico' | 'hibrido';
  capacidade: number; // Número de passageiros
  categoria: 'economico' | 'executivo' | 'van' | 'micro-onibus' | 'onibus';
  status: 'disponivel' | 'em-viagem' | 'manutencao' | 'inativo';
  motorista?: string; // ID do motorista
  localizacao?: {
    lat: number;
    lng: number;
    endereco: string;
  };
  documentos: {
    licenciamento: {
      numero: string;
      validade: string;
    };
    seguro: {
      seguradora: string;
      numero: string;
      validade: string;
    };
    inspecao: {
      data: string;
      validade: string;
    };
  };
  manutencao: {
    ultimaRevisao: string;
    proximaRevisao: string;
    quilometragem: number;
  };
  dataCadastro: string;
}

export interface Motorista {
  id: string;
  nome: string;
  email: string;
  telefone: string;
  documento: string; // CPF
  cnh: {
    numero: string;
    categoria: string;
    validade: string;
  };
  endereco: {
    rua: string;
    numero: string;
    bairro: string;
    cidade: string;
    provincia: string;
    cep: string;
  };
  status: 'ativo' | 'inativo' | 'ferias' | 'licenca';
  veiculoAtual?: string; // ID do veículo
  avaliacaoMedia: number;
  totalViagens: number;
  experiencia: number; // Anos de experiência
  dataCadastro: string;
  ultimaViagem?: string;
  foto?: string;
}

export interface Servico {
  id: string;
  cliente: string; // ID do cliente
  motorista?: string; // ID do motorista
  veiculo?: string; // ID do veículo
  tipo: 'viagem-simples' | 'viagem-ida-volta' | 'transfer' | 'fretamento' | 'turismo';
  status: 'solicitado' | 'confirmado' | 'em-andamento' | 'concluido' | 'cancelado';
  origem: {
    endereco: string;
    coordenadas: {
      lat: number;
      lng: number;
    };
  };
  destino: {
    endereco: string;
    coordenadas: {
      lat: number;
      lng: number;
    };
  };
  dataHoraSolicitacao: string;
  dataHoraAgendada: string;
  dataHoraInicio?: string;
  dataHoraFim?: string;
  distancia: number; // Em quilômetros
  duracao: number; // Em minutos
  valor: number; // Em Kwanzas
  formaPagamento: 'dinheiro' | 'cartao' | 'pix' | 'transferencia';
  statusPagamento: 'pendente' | 'pago' | 'cancelado';
  observacoes?: string;
  avaliacao?: {
    nota: number;
    comentario?: string;
    data: string;
  };
}

export interface Rota {
  id: string;
  nome: string;
  origem: string;
  destino: string;
  distancia: number;
  duracaoMedia: number;
  preco: number;
  status: 'ativa' | 'inativa';
  pontos: {
    lat: number;
    lng: number;
    nome?: string;
  }[];
  categoria: 'urbana' | 'interurbana' | 'turistica';
  dataCriacao: string;
}

export interface Pagamento {
  id: string;
  servicoId: string;
  clienteId: string;
  valor: number;
  metodo: 'dinheiro' | 'cartao' | 'pix' | 'transferencia';
  status: 'pendente' | 'processando' | 'aprovado' | 'rejeitado' | 'cancelado';
  dataTransacao: string;
  referencia?: string;
  taxas?: number;
  valorLiquido?: number;
  comprovante?: string;
}

export interface Relatorio {
  id: string;
  tipo: 'vendas' | 'viagens' | 'motoristas' | 'veiculos' | 'financeiro';
  periodo: {
    inicio: string;
    fim: string;
  };
  dados: any;
  geradoPor: string;
  dataGeracao: string;
}

// Interfaces para Stock
export interface Produto {
  id: string;
  nome: string;
  categoria: string;
  descricao?: string;
  preco: number; // Em Kwanzas
  quantidadeAtual: number;
  quantidadeMinima: number;
  unidade: 'unidade' | 'litro' | 'kg' | 'metro' | 'caixa' | 'pacote';
  fornecedor?: string;
  localizacao?: string;
  status: 'ativo' | 'inativo' | 'descontinuado';
  dataCadastro: string;
  ultimaMovimentacao?: string;
  valorTotal: number; // preco * quantidadeAtual
}

export interface MovimentacaoStock {
  id: string;
  produtoId: string;
  tipo: 'entrada' | 'saida' | 'ajuste' | 'transferencia';
  quantidade: number;
  quantidadeAnterior: number;
  quantidadeAtual: number;
  motivo: string;
  observacoes?: string;
  responsavel: string;
  dataMovimentacao: string;
  valorUnitario?: number;
  valorTotal?: number;
  documento?: string; // Número da nota fiscal, ordem de compra, etc.
}

// Mock data
export const mockClientes: Cliente[] = [
  {
    id: 'cli-001',
    nome: 'João Manuel Santos',
    email: 'joao.santos@email.com',
    telefone: '+244 923 456 789',
    documento: '123.456.789-01',
    tipoDocumento: 'cpf',
    endereco: {
      rua: 'Rua da Independência',
      numero: '123',
      bairro: 'Maianga',
      cidade: 'Luanda',
      provincia: 'Luanda',
      cep: '1000-001',
      coordenadas: {
        lat: -8.8390,
        lng: 13.2894
      }
    },
    status: 'ativo',
    dataCadastro: '2024-01-15T10:00:00Z',
    ultimaViagem: '2024-03-10T14:30:00Z',
    totalViagens: 15,
    valorTotal: 450000, // 450.000 Kz
    observacoes: 'Cliente VIP, sempre pontual'
  },
  {
    id: 'cli-002',
    nome: 'Maria Fernanda Oliveira',
    email: 'maria.oliveira@empresa.co.ao',
    telefone: '+244 912 345 678',
    documento: '12.345.678/0001-90',
    tipoDocumento: 'cnpj',
    endereco: {
      rua: 'Avenida 4 de Fevereiro',
      numero: '456',
      bairro: 'Ingombota',
      cidade: 'Luanda',
      provincia: 'Luanda',
      cep: '1000-002',
      coordenadas: {
        lat: -8.8200,
        lng: 13.2350
      }
    },
    status: 'ativo',
    dataCadastro: '2024-02-01T09:15:00Z',
    ultimaViagem: '2024-03-08T16:45:00Z',
    totalViagens: 8,
    valorTotal: 280000, // 280.000 Kz
    observacoes: 'Empresa de consultoria, viagens executivas'
  },
  {
    id: 'cli-003',
    nome: 'António Carlos Silva',
    email: 'antonio.silva@gmail.com',
    telefone: '+244 934 567 890',
    documento: '987.654.321-09',
    tipoDocumento: 'cpf',
    endereco: {
      rua: 'Rua Amílcar Cabral',
      numero: '789',
      bairro: 'Maculusso',
      cidade: 'Luanda',
      provincia: 'Luanda',
      cep: '1000-003'
    },
    status: 'inativo',
    dataCadastro: '2023-12-10T11:20:00Z',
    ultimaViagem: '2024-01-20T13:15:00Z',
    totalViagens: 3,
    valorTotal: 75000, // 75.000 Kz
  }
];

// Mock vehicles data
export const mockVeiculos: Veiculo[] = [
  {
    id: 'vei-001',
    placa: 'LD-123-AB',
    marca: 'Toyota',
    modelo: 'Corolla',
    ano: 2022,
    cor: 'Branco',
    combustivel: 'gasolina',
    capacidade: 4,
    categoria: 'executivo',
    status: 'disponivel',
    motorista: 'mot-001',
    localizacao: {
      lat: -8.8390,
      lng: 13.2894,
      endereco: 'Rua da Independência, Maianga, Luanda'
    },
    documentos: {
      licenciamento: {
        numero: 'LIC-2024-001',
        validade: '2024-12-31'
      },
      seguro: {
        seguradora: 'Seguradora Angola',
        numero: 'SEG-2024-001',
        validade: '2024-11-30'
      },
      inspecao: {
        data: '2024-01-15',
        validade: '2025-01-15'
      }
    },
    manutencao: {
      ultimaRevisao: '2024-02-01',
      proximaRevisao: '2024-08-01',
      quilometragem: 25000
    },
    dataCadastro: '2024-01-10T08:00:00Z'
  },
  {
    id: 'vei-002',
    placa: 'LD-456-CD',
    marca: 'Mercedes-Benz',
    modelo: 'Sprinter',
    ano: 2021,
    cor: 'Azul',
    combustivel: 'diesel',
    capacidade: 16,
    categoria: 'van',
    status: 'em-viagem',
    motorista: 'mot-002',
    localizacao: {
      lat: -8.8200,
      lng: 13.2350,
      endereco: 'Avenida 4 de Fevereiro, Ingombota, Luanda'
    },
    documentos: {
      licenciamento: {
        numero: 'LIC-2024-002',
        validade: '2024-12-31'
      },
      seguro: {
        seguradora: 'Seguradora Angola',
        numero: 'SEG-2024-002',
        validade: '2024-10-30'
      },
      inspecao: {
        data: '2024-01-20',
        validade: '2025-01-20'
      }
    },
    manutencao: {
      ultimaRevisao: '2024-01-20',
      proximaRevisao: '2024-07-20',
      quilometragem: 45000
    },
    dataCadastro: '2024-01-05T10:30:00Z'
  },
  {
    id: 'vei-003',
    placa: 'LD-789-EF',
    marca: 'Volkswagen',
    modelo: 'Polo',
    ano: 2020,
    cor: 'Prata',
    combustivel: 'gasolina',
    capacidade: 4,
    categoria: 'economico',
    status: 'manutencao',
    documentos: {
      licenciamento: {
        numero: 'LIC-2024-003',
        validade: '2024-12-31'
      },
      seguro: {
        seguradora: 'Seguradora Angola',
        numero: 'SEG-2024-003',
        validade: '2024-09-30'
      },
      inspecao: {
        data: '2024-01-10',
        validade: '2025-01-10'
      }
    },
    manutencao: {
      ultimaRevisao: '2024-03-01',
      proximaRevisao: '2024-09-01',
      quilometragem: 65000
    },
    dataCadastro: '2023-12-15T14:20:00Z'
  }
];

// Mock drivers data
export const mockMotoristas: Motorista[] = [
  {
    id: 'mot-001',
    nome: 'Carlos Eduardo Mendes',
    email: 'carlos.mendes@transport.com',
    telefone: '+244 945 678 901',
    documento: '456.789.123-45',
    cnh: {
      numero: 'CNH-123456789',
      categoria: 'B',
      validade: '2026-05-15'
    },
    endereco: {
      rua: 'Rua dos Coqueiros',
      numero: '321',
      bairro: 'Viana',
      cidade: 'Luanda',
      provincia: 'Luanda',
      cep: '1000-004'
    },
    status: 'ativo',
    veiculoAtual: 'vei-001',
    avaliacaoMedia: 4.8,
    totalViagens: 156,
    experiencia: 8,
    dataCadastro: '2023-06-01T09:00:00Z',
    ultimaViagem: '2024-03-10T14:30:00Z',
    foto: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face'
  },
  {
    id: 'mot-002',
    nome: 'Fernando José Santos',
    email: 'fernando.santos@transport.com',
    telefone: '+244 956 789 012',
    documento: '789.123.456-78',
    cnh: {
      numero: 'CNH-987654321',
      categoria: 'D',
      validade: '2025-08-20'
    },
    endereco: {
      rua: 'Avenida Revolução de Outubro',
      numero: '654',
      bairro: 'Alvalade',
      cidade: 'Luanda',
      provincia: 'Luanda',
      cep: '1000-005'
    },
    status: 'ativo',
    veiculoAtual: 'vei-002',
    avaliacaoMedia: 4.7,
    totalViagens: 89,
    experiencia: 5,
    dataCadastro: '2023-08-15T14:30:00Z',
    ultimaViagem: '2024-03-11T08:45:00Z',
    foto: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face'
  },
  {
    id: 'mot-003',
    nome: 'Ana Paula Rodrigues',
    email: 'ana.rodrigues@transport.com',
    telefone: '+244 967 890 123',
    documento: '321.654.987-12',
    cnh: {
      numero: 'CNH-456789123',
      categoria: 'B',
      validade: '2025-12-10'
    },
    endereco: {
      rua: 'Rua Kwame Nkrumah',
      numero: '987',
      bairro: 'Talatona',
      cidade: 'Luanda',
      provincia: 'Luanda',
      cep: '1000-006'
    },
    status: 'ativo',
    veiculoAtual: 'vei-003',
    avaliacaoMedia: 4.9,
    totalViagens: 67,
    experiencia: 3,
    dataCadastro: '2024-01-20T16:00:00Z',
    ultimaViagem: '2024-03-09T12:20:00Z',
    foto: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=150&h=150&fit=crop&crop=face'
  }
];

// Mock services data with August 2025 dates
export const mockServicos: Servico[] = [
  {
    id: 'ser-001',
    cliente: 'cli-001',
    motorista: 'mot-001',
    veiculo: 'vei-001',
    tipo: 'transfer',
    status: 'confirmado',
    origem: {
      endereco: 'Hotel Tropico, Rua da Missão, Luanda',
      coordenadas: {
        lat: -8.8390,
        lng: 13.2894
      }
    },
    destino: {
      endereco: 'Aeroporto Internacional 4 de Fevereiro, Luanda',
      coordenadas: {
        lat: -8.8583,
        lng: 13.2312
      }
    },
    dataHoraSolicitacao: '2025-08-01T08:00:00Z',
    dataHoraAgendada: '2025-08-01T10:00:00Z',
    distancia: 12.5,
    duracao: 30,
    valor: 22000,
    formaPagamento: 'cartao',
    statusPagamento: 'pendente',
    observacoes: 'Transfer para aeroporto'
  },
  {
    id: 'ser-002',
    cliente: 'cli-001',
    motorista: 'mot-002',
    veiculo: 'vei-002',
    tipo: 'turismo',
    status: 'confirmado',
    origem: {
      endereco: 'Hotel Presidente, Rua da Missão, Luanda',
      coordenadas: {
        lat: -8.8390,
        lng: 13.2894
      }
    },
    destino: {
      endereco: 'Fortaleza de São Miguel, Luanda',
      coordenadas: {
        lat: -8.8080,
        lng: 13.2370
      }
    },
    dataHoraSolicitacao: '2025-08-02T09:00:00Z',
    dataHoraAgendada: '2025-08-02T14:00:00Z',
    distancia: 8.0,
    duracao: 180,
    valor: 35000,
    formaPagamento: 'dinheiro',
    statusPagamento: 'pendente',
    observacoes: 'Tour turístico pela cidade'
  },
  {
    id: 'ser-003',
    cliente: 'cli-002',
    motorista: 'mot-003',
    veiculo: 'vei-003',
    tipo: 'fretamento',
    status: 'confirmado',
    origem: {
      endereco: 'Escritório Central, Avenida 4 de Fevereiro, Luanda',
      coordenadas: {
        lat: -8.8200,
        lng: 13.2350
      }
    },
    destino: {
      endereco: 'Centro de Convenções de Talatona, Talatona',
      coordenadas: {
        lat: -8.9500,
        lng: 13.1800
      }
    },
    dataHoraSolicitacao: '2025-08-05T07:00:00Z',
    dataHoraAgendada: '2025-08-05T08:00:00Z',
    distancia: 25.0,
    duracao: 480,
    valor: 120000,
    formaPagamento: 'transferencia',
    statusPagamento: 'pago',
    observacoes: 'Fretamento para evento corporativo'
  },
  {
    id: 'ser-004',
    cliente: 'cli-001',
    motorista: 'mot-001',
    veiculo: 'vei-001',
    tipo: 'transfer',
    status: 'concluido',
    origem: {
      endereco: 'Residência, Rua da Independência, Maianga',
      coordenadas: {
        lat: -8.8390,
        lng: 13.2894
      }
    },
    destino: {
      endereco: 'Shopping Belas, Talatona',
      coordenadas: {
        lat: -8.9400,
        lng: 13.1900
      }
    },
    dataHoraSolicitacao: '2025-08-03T10:00:00Z',
    dataHoraAgendada: '2025-08-03T15:00:00Z',
    dataHoraInicio: '2025-08-03T15:05:00Z',
    dataHoraFim: '2025-08-03T15:45:00Z',
    distancia: 20.0,
    duracao: 40,
    valor: 28000,
    formaPagamento: 'cartao',
    statusPagamento: 'pago',
    observacoes: 'Transfer para shopping',
    avaliacao: {
      nota: 5,
      comentario: 'Serviço excelente, muito pontual',
      data: '2025-08-03T16:00:00Z'
    }
  },
  {
    id: 'ser-005',
    cliente: 'cli-002',
    motorista: 'mot-002',
    veiculo: 'vei-002',
    tipo: 'viagem-simples',
    status: 'confirmado',
    origem: {
      endereco: 'Hotel Tropico, Rua da Missão, Luanda',
      coordenadas: {
        lat: -8.8390,
        lng: 13.2894
      }
    },
    destino: {
      endereco: 'Universidade Agostinho Neto, Luanda',
      coordenadas: {
        lat: -8.8150,
        lng: 13.2300
      }
    },
    dataHoraSolicitacao: '2025-08-08T07:30:00Z',
    dataHoraAgendada: '2025-08-08T09:00:00Z',
    distancia: 15.0,
    duracao: 35,
    valor: 25000,
    formaPagamento: 'dinheiro',
    statusPagamento: 'pendente',
    observacoes: 'Transporte para universidade'
  },
  {
    id: 'ser-006',
    cliente: 'cli-001',
    motorista: 'mot-003',
    veiculo: 'vei-003',
    tipo: 'viagem-ida-volta',
    status: 'em-andamento',
    origem: {
      endereco: 'Residência, Maianga, Luanda',
      coordenadas: {
        lat: -8.8300,
        lng: 13.2400
      }
    },
    destino: {
      endereco: 'Hospital Américo Boavida, Luanda',
      coordenadas: {
        lat: -8.8200,
        lng: 13.2250
      }
    },
    dataHoraSolicitacao: '2025-08-10T06:00:00Z',
    dataHoraAgendada: '2025-08-10T08:00:00Z',
    dataHoraInicio: '2025-08-10T08:05:00Z',
    distancia: 18.0,
    duracao: 120,
    valor: 45000,
    formaPagamento: 'cartao',
    statusPagamento: 'pago',
    observacoes: 'Consulta médica - aguardar retorno'
  },
  {
    id: 'ser-007',
    cliente: 'cli-002',
    motorista: 'mot-001',
    veiculo: 'vei-001',
    tipo: 'transfer',
    status: 'solicitado',
    origem: {
      endereco: 'Escritório, Avenida 4 de Fevereiro, Luanda',
      coordenadas: {
        lat: -8.8200,
        lng: 13.2350
      }
    },
    destino: {
      endereco: 'Aeroporto Internacional 4 de Fevereiro, Luanda',
      coordenadas: {
        lat: -8.8583,
        lng: 13.2312
      }
    },
    dataHoraSolicitacao: '2025-08-15T14:00:00Z',
    dataHoraAgendada: '2025-08-15T16:30:00Z',
    distancia: 12.0,
    duracao: 30,
    valor: 22000,
    formaPagamento: 'transferencia',
    statusPagamento: 'pendente',
    observacoes: 'Voo às 18:00'
  },
  {
    id: 'ser-008',
    cliente: 'cli-001',
    motorista: 'mot-002',
    veiculo: 'vei-002',
    tipo: 'turismo',
    status: 'confirmado',
    origem: {
      endereco: 'Hotel Presidente, Luanda',
      coordenadas: {
        lat: -8.8390,
        lng: 13.2894
      }
    },
    destino: {
      endereco: 'Ilha do Mussulo, Luanda',
      coordenadas: {
        lat: -9.0500,
        lng: 13.0800
      }
    },
    dataHoraSolicitacao: '2025-08-20T08:00:00Z',
    dataHoraAgendada: '2025-08-20T10:00:00Z',
    distancia: 45.0,
    duracao: 480,
    valor: 85000,
    formaPagamento: 'cartao',
    statusPagamento: 'pendente',
    observacoes: 'Passeio turístico à Ilha do Mussulo - dia completo'
  },
  {
    id: 'ser-009',
    cliente: 'cli-002',
    motorista: 'mot-001',
    veiculo: 'vei-001',
    tipo: 'transfer',
    status: 'confirmado',
    origem: {
      endereco: 'Residência, Talatona, Luanda',
      coordenadas: {
        lat: -8.9400,
        lng: 13.1900
      }
    },
    destino: {
      endereco: 'Centro Empresarial, Avenida 4 de Fevereiro',
      coordenadas: {
        lat: -8.8200,
        lng: 13.2350
      }
    },
    dataHoraSolicitacao: '2025-08-12T06:30:00Z',
    dataHoraAgendada: '2025-08-12T07:30:00Z',
    distancia: 18.0,
    duracao: 35,
    valor: 26000,
    formaPagamento: 'cartao',
    statusPagamento: 'pago',
    observacoes: 'Transfer matinal para reunião'
  },
  {
    id: 'ser-010',
    cliente: 'cli-003',
    motorista: 'mot-003',
    veiculo: 'vei-003',
    tipo: 'fretamento',
    status: 'confirmado',
    origem: {
      endereco: 'Hotel Tropico, Luanda',
      coordenadas: {
        lat: -8.8390,
        lng: 13.2894
      }
    },
    destino: {
      endereco: 'Universidade Católica de Angola, Luanda',
      coordenadas: {
        lat: -8.8100,
        lng: 13.2200
      }
    },
    dataHoraSolicitacao: '2025-08-18T09:00:00Z',
    dataHoraAgendada: '2025-08-18T14:00:00Z',
    distancia: 8.5,
    duracao: 240,
    valor: 65000,
    formaPagamento: 'transferencia',
    statusPagamento: 'pendente',
    observacoes: 'Fretamento para evento acadêmico'
  },
  {
    id: 'ser-011',
    cliente: 'cli-001',
    motorista: 'mot-002',
    veiculo: 'vei-002',
    tipo: 'turismo',
    status: 'confirmado',
    origem: {
      endereco: 'Centro de Luanda',
      coordenadas: {
        lat: -8.8390,
        lng: 13.2894
      }
    },
    destino: {
      endereco: 'Miradouro da Lua, Luanda',
      coordenadas: {
        lat: -9.1500,
        lng: 13.1200
      }
    },
    dataHoraSolicitacao: '2025-08-25T07:00:00Z',
    dataHoraAgendada: '2025-08-25T09:00:00Z',
    distancia: 55.0,
    duracao: 360,
    valor: 95000,
    formaPagamento: 'dinheiro',
    statusPagamento: 'pendente',
    observacoes: 'Tour ao Miradouro da Lua - meio dia'
  },
  {
    id: 'ser-012',
    cliente: 'cli-002',
    motorista: 'mot-001',
    veiculo: 'vei-001',
    tipo: 'viagem-ida-volta',
    status: 'solicitado',
    origem: {
      endereco: 'Escritório Central, Luanda',
      coordenadas: {
        lat: -8.8200,
        lng: 13.2350
      }
    },
    destino: {
      endereco: 'Porto de Luanda',
      coordenadas: {
        lat: -8.8050,
        lng: 13.2400
      }
    },
    dataHoraSolicitacao: '2025-08-28T10:00:00Z',
    dataHoraAgendada: '2025-08-28T11:30:00Z',
    distancia: 6.0,
    duracao: 90,
    valor: 32000,
    formaPagamento: 'cartao',
    statusPagamento: 'pendente',
    observacoes: 'Reunião no porto - aguardar retorno'
  },
  {
    id: 'ser-013',
    cliente: 'cli-003',
    motorista: 'mot-003',
    veiculo: 'vei-003',
    tipo: 'transfer',
    status: 'confirmado',
    origem: {
      endereco: 'Aeroporto Internacional 4 de Fevereiro',
      coordenadas: {
        lat: -8.8583,
        lng: 13.2312
      }
    },
    destino: {
      endereco: 'Hotel Epic Sana, Luanda',
      coordenadas: {
        lat: -8.8300,
        lng: 13.2500
      }
    },
    dataHoraSolicitacao: '2025-08-22T15:00:00Z',
    dataHoraAgendada: '2025-08-22T17:00:00Z',
    distancia: 14.0,
    duracao: 25,
    valor: 24000,
    formaPagamento: 'dinheiro',
    statusPagamento: 'pendente',
    observacoes: 'Transfer do aeroporto para hotel'
  },
  {
    id: 'ser-014',
    cliente: 'cli-001',
    motorista: 'mot-002',
    veiculo: 'vei-002',
    tipo: 'fretamento',
    status: 'confirmado',
    origem: {
      endereco: 'Residência, Maianga, Luanda',
      coordenadas: {
        lat: -8.8300,
        lng: 13.2400
      }
    },
    destino: {
      endereco: 'Estádio 11 de Novembro, Luanda',
      coordenadas: {
        lat: -8.8250,
        lng: 13.2150
      }
    },
    dataHoraSolicitacao: '2025-08-30T12:00:00Z',
    dataHoraAgendada: '2025-08-30T18:00:00Z',
    distancia: 12.0,
    duracao: 300,
    valor: 75000,
    formaPagamento: 'transferencia',
    statusPagamento: 'pago',
    observacoes: 'Fretamento para evento esportivo'
  },
  // Serviços adicionais distribuídos ao longo do mês
  {
    id: 'ser-015',
    cliente: 'cli-001',
    motorista: 'mot-001',
    veiculo: 'vei-001',
    tipo: 'viagem-simples',
    status: 'confirmado',
    origem: {
      endereco: 'Residência, Maianga, Luanda',
      coordenadas: {
        lat: -8.8300,
        lng: 13.2400
      }
    },
    destino: {
      endereco: 'Shopping Belas, Luanda',
      coordenadas: {
        lat: -8.9200,
        lng: 13.1800
      }
    },
    dataHoraSolicitacao: '2025-08-02T08:00:00Z',
    dataHoraAgendada: '2025-08-02T10:00:00Z',
    distancia: 22.0,
    duracao: 45,
    valor: 28000,
    formaPagamento: 'cartao',
    statusPagamento: 'pago',
    observacoes: 'Compras no shopping'
  },
  {
    id: 'ser-016',
    cliente: 'cli-002',
    motorista: 'mot-002',
    veiculo: 'vei-002',
    tipo: 'transfer',
    status: 'concluido',
    origem: {
      endereco: 'Hotel Presidente, Luanda',
      coordenadas: {
        lat: -8.8390,
        lng: 13.2894
      }
    },
    destino: {
      endereco: 'Banco Nacional de Angola, Luanda',
      coordenadas: {
        lat: -8.8180,
        lng: 13.2380
      }
    },
    dataHoraSolicitacao: '2025-08-04T07:30:00Z',
    dataHoraAgendada: '2025-08-04T09:00:00Z',
    dataHoraInicio: '2025-08-04T09:05:00Z',
    dataHoraFim: '2025-08-04T09:25:00Z',
    distancia: 8.5,
    duracao: 20,
    valor: 18000,
    formaPagamento: 'dinheiro',
    statusPagamento: 'pago',
    observacoes: 'Reunião bancária'
  },
  {
    id: 'ser-017',
    cliente: 'cli-003',
    motorista: 'mot-003',
    veiculo: 'vei-003',
    tipo: 'turismo',
    status: 'confirmado',
    origem: {
      endereco: 'Centro de Luanda',
      coordenadas: {
        lat: -8.8390,
        lng: 13.2894
      }
    },
    destino: {
      endereco: 'Fortaleza de São Miguel, Luanda',
      coordenadas: {
        lat: -8.8050,
        lng: 13.2300
      }
    },
    dataHoraSolicitacao: '2025-08-06T09:00:00Z',
    dataHoraAgendada: '2025-08-06T14:00:00Z',
    distancia: 12.0,
    duracao: 180,
    valor: 45000,
    formaPagamento: 'transferencia',
    statusPagamento: 'pendente',
    observacoes: 'Tour histórico pela fortaleza'
  },
  {
    id: 'ser-018',
    cliente: 'cli-001',
    motorista: 'mot-001',
    veiculo: 'vei-001',
    tipo: 'viagem-ida-volta',
    status: 'confirmado',
    origem: {
      endereco: 'Residência, Maianga, Luanda',
      coordenadas: {
        lat: -8.8300,
        lng: 13.2400
      }
    },
    destino: {
      endereco: 'Universidade Agostinho Neto, Luanda',
      coordenadas: {
        lat: -8.8150,
        lng: 13.2200
      }
    },
    dataHoraSolicitacao: '2025-08-09T06:00:00Z',
    dataHoraAgendada: '2025-08-09T07:30:00Z',
    distancia: 16.0,
    duracao: 240,
    valor: 52000,
    formaPagamento: 'cartao',
    statusPagamento: 'pago',
    observacoes: 'Aula na universidade - aguardar retorno'
  },
  {
    id: 'ser-019',
    cliente: 'cli-002',
    motorista: 'mot-002',
    veiculo: 'vei-002',
    tipo: 'fretamento',
    status: 'confirmado',
    origem: {
      endereco: 'Escritório Central, Luanda',
      coordenadas: {
        lat: -8.8200,
        lng: 13.2350
      }
    },
    destino: {
      endereco: 'Centro de Convenções de Talatona',
      coordenadas: {
        lat: -8.9350,
        lng: 13.1850
      }
    },
    dataHoraSolicitacao: '2025-08-13T08:00:00Z',
    dataHoraAgendada: '2025-08-13T13:00:00Z',
    distancia: 25.0,
    duracao: 360,
    valor: 85000,
    formaPagamento: 'transferencia',
    statusPagamento: 'pendente',
    observacoes: 'Conferência empresarial'
  },
  {
    id: 'ser-020',
    cliente: 'cli-003',
    motorista: 'mot-003',
    veiculo: 'vei-003',
    tipo: 'transfer',
    status: 'solicitado',
    origem: {
      endereco: 'Residência, Maculusso, Luanda',
      coordenadas: {
        lat: -8.8250,
        lng: 13.2450
      }
    },
    destino: {
      endereco: 'Hospital Josina Machel, Luanda',
      coordenadas: {
        lat: -8.8100,
        lng: 13.2150
      }
    },
    dataHoraSolicitacao: '2025-08-16T07:00:00Z',
    dataHoraAgendada: '2025-08-16T08:30:00Z',
    distancia: 10.5,
    duracao: 25,
    valor: 20000,
    formaPagamento: 'dinheiro',
    statusPagamento: 'pendente',
    observacoes: 'Consulta médica'
  },
  {
    id: 'ser-021',
    cliente: 'cli-001',
    motorista: 'mot-001',
    veiculo: 'vei-001',
    tipo: 'turismo',
    status: 'confirmado',
    origem: {
      endereco: 'Hotel Tropico, Luanda',
      coordenadas: {
        lat: -8.8390,
        lng: 13.2894
      }
    },
    destino: {
      endereco: 'Museu Nacional de Antropologia, Luanda',
      coordenadas: {
        lat: -8.8200,
        lng: 13.2400
      }
    },
    dataHoraSolicitacao: '2025-08-19T09:00:00Z',
    dataHoraAgendada: '2025-08-19T10:30:00Z',
    distancia: 8.0,
    duracao: 150,
    valor: 35000,
    formaPagamento: 'cartao',
    statusPagamento: 'pago',
    observacoes: 'Visita cultural ao museu'
  },
  {
    id: 'ser-022',
    cliente: 'cli-002',
    motorista: 'mot-002',
    veiculo: 'vei-002',
    tipo: 'viagem-simples',
    status: 'confirmado',
    origem: {
      endereco: 'Aeroporto Internacional 4 de Fevereiro',
      coordenadas: {
        lat: -8.8583,
        lng: 13.2312
      }
    },
    destino: {
      endereco: 'Escritório, Avenida 4 de Fevereiro, Luanda',
      coordenadas: {
        lat: -8.8200,
        lng: 13.2350
      }
    },
    dataHoraSolicitacao: '2025-08-21T11:00:00Z',
    dataHoraAgendada: '2025-08-21T13:30:00Z',
    distancia: 12.0,
    duracao: 30,
    valor: 22000,
    formaPagamento: 'transferencia',
    statusPagamento: 'pendente',
    observacoes: 'Transfer do aeroporto'
  },
  {
    id: 'ser-023',
    cliente: 'cli-003',
    motorista: 'mot-003',
    veiculo: 'vei-003',
    tipo: 'viagem-ida-volta',
    status: 'confirmado',
    origem: {
      endereco: 'Residência, Maculusso, Luanda',
      coordenadas: {
        lat: -8.8250,
        lng: 13.2450
      }
    },
    destino: {
      endereco: 'Shopping Fortaleza, Luanda',
      coordenadas: {
        lat: -8.8350,
        lng: 13.2550
      }
    },
    dataHoraSolicitacao: '2025-08-23T14:00:00Z',
    dataHoraAgendada: '2025-08-23T16:00:00Z',
    distancia: 6.5,
    duracao: 120,
    valor: 28000,
    formaPagamento: 'dinheiro',
    statusPagamento: 'pendente',
    observacoes: 'Compras - aguardar retorno'
  },
  {
    id: 'ser-024',
    cliente: 'cli-001',
    motorista: 'mot-001',
    veiculo: 'vei-001',
    tipo: 'transfer',
    status: 'confirmado',
    origem: {
      endereco: 'Residência, Maianga, Luanda',
      coordenadas: {
        lat: -8.8300,
        lng: 13.2400
      }
    },
    destino: {
      endereco: 'Restaurante Lookal, Luanda',
      coordenadas: {
        lat: -8.8280,
        lng: 13.2380
      }
    },
    dataHoraSolicitacao: '2025-08-26T17:00:00Z',
    dataHoraAgendada: '2025-08-26T19:30:00Z',
    distancia: 3.5,
    duracao: 15,
    valor: 15000,
    formaPagamento: 'cartao',
    statusPagamento: 'pago',
    observacoes: 'Jantar no restaurante'
  },
  {
    id: 'ser-025',
    cliente: 'cli-002',
    motorista: 'mot-002',
    veiculo: 'vei-002',
    tipo: 'fretamento',
    status: 'solicitado',
    origem: {
      endereco: 'Hotel Epic Sana, Luanda',
      coordenadas: {
        lat: -8.8300,
        lng: 13.2500
      }
    },
    destino: {
      endereco: 'Palácio de Ferro, Luanda',
      coordenadas: {
        lat: -8.8150,
        lng: 13.2350
      }
    },
    dataHoraSolicitacao: '2025-08-29T08:30:00Z',
    dataHoraAgendada: '2025-08-29T15:00:00Z',
    distancia: 9.0,
    duracao: 180,
    valor: 55000,
    formaPagamento: 'transferencia',
    statusPagamento: 'pendente',
    observacoes: 'Tour cultural pelo Palácio de Ferro'
  }
];

// Mock routes data
export const mockRotas: Rota[] = [
  {
    id: 'rot-001',
    nome: 'Aeroporto - Centro',
    origem: 'Aeroporto Internacional 4 de Fevereiro',
    destino: 'Centro de Luanda',
    distancia: 12.5,
    duracaoMedia: 30,
    preco: 25000,
    status: 'ativa',
    pontos: [
      { lat: -8.8583, lng: 13.2312, nome: 'Aeroporto' },
      { lat: -8.8450, lng: 13.2400 },
      { lat: -8.8390, lng: 13.2894, nome: 'Centro' }
    ],
    categoria: 'urbana',
    dataCriacao: '2024-01-01T00:00:00Z'
  },
  {
    id: 'rot-002',
    nome: 'Centro - Talatona',
    origem: 'Centro de Luanda',
    destino: 'Talatona',
    distancia: 20.0,
    duracaoMedia: 45,
    preco: 35000,
    status: 'ativa',
    pontos: [
      { lat: -8.8390, lng: 13.2894, nome: 'Centro' },
      { lat: -8.8800, lng: 13.2200 },
      { lat: -8.9400, lng: 13.1900, nome: 'Talatona' }
    ],
    categoria: 'urbana',
    dataCriacao: '2024-01-01T00:00:00Z'
  }
];

// Mock payments data
export const mockPagamentos: Pagamento[] = [
  {
    id: 'pag-001',
    servicoId: 'ser-001',
    clienteId: 'cli-001',
    valor: 25000,
    metodo: 'cartao',
    status: 'aprovado',
    dataTransacao: '2024-03-10T14:35:00Z',
    referencia: 'TXN-001-2024',
    taxas: 750,
    valorLiquido: 24250,
    comprovante: 'COMP-001-2024.pdf'
  }
];

// Mock reports data
export const mockRelatorios: Relatorio[] = [
  {
    id: 'rel-001',
    tipo: 'vendas',
    periodo: {
      inicio: '2024-03-01',
      fim: '2024-03-31'
    },
    dados: {
      totalVendas: 155000,
      totalViagens: 23,
      ticketMedio: 6739,
      crescimento: 15.5
    },
    geradoPor: 'admin-001',
    dataGeracao: '2024-03-11T10:00:00Z'
  }
];

// Mock data para Stock
export const mockProdutos: Produto[] = [
  {
    id: 'prod-001',
    nome: 'Óleo de Motor 5W-30',
    categoria: 'Lubrificantes',
    descricao: 'Óleo sintético para motores a gasolina e diesel',
    preco: 8500, // 8.500 Kz
    quantidadeAtual: 45,
    quantidadeMinima: 10,
    unidade: 'litro',
    fornecedor: 'Lubrificantes Angola Lda',
    localizacao: 'Armazém A - Prateleira 1',
    status: 'ativo',
    dataCadastro: '2024-01-15T10:00:00Z',
    ultimaMovimentacao: '2024-03-10T14:30:00Z',
    valorTotal: 382500 // 45 * 8500
  },
  {
    id: 'prod-002',
    nome: 'Filtro de Ar',
    categoria: 'Filtros',
    descricao: 'Filtro de ar para veículos Toyota Corolla',
    preco: 3200, // 3.200 Kz
    quantidadeAtual: 8,
    quantidadeMinima: 15,
    unidade: 'unidade',
    fornecedor: 'Auto Peças Luanda',
    localizacao: 'Armazém B - Prateleira 3',
    status: 'ativo',
    dataCadastro: '2024-02-01T09:15:00Z',
    ultimaMovimentacao: '2024-03-08T16:45:00Z',
    valorTotal: 25600 // 8 * 3200
  },
  {
    id: 'prod-003',
    nome: 'Pneu 195/65 R15',
    categoria: 'Pneus',
    descricao: 'Pneu radial para veículos de passeio',
    preco: 25000, // 25.000 Kz
    quantidadeAtual: 24,
    quantidadeMinima: 8,
    unidade: 'unidade',
    fornecedor: 'Pneus & Rodas Angola',
    localizacao: 'Armazém C - Área Externa',
    status: 'ativo',
    dataCadastro: '2024-01-20T11:20:00Z',
    ultimaMovimentacao: '2024-03-05T10:15:00Z',
    valorTotal: 600000 // 24 * 25000
  },
  {
    id: 'prod-004',
    nome: 'Pastilha de Freio Dianteira',
    categoria: 'Sistema de Freios',
    descricao: 'Pastilha de freio para Mercedes-Benz Sprinter',
    preco: 12000, // 12.000 Kz
    quantidadeAtual: 6,
    quantidadeMinima: 12,
    unidade: 'caixa',
    fornecedor: 'Freios Profissionais',
    localizacao: 'Armazém A - Prateleira 5',
    status: 'ativo',
    dataCadastro: '2024-02-10T14:30:00Z',
    ultimaMovimentacao: '2024-03-07T09:20:00Z',
    valorTotal: 72000 // 6 * 12000
  },
  {
    id: 'prod-005',
    nome: 'Bateria 60Ah',
    categoria: 'Sistema Elétrico',
    descricao: 'Bateria automotiva 12V 60Ah para veículos de passeio',
    preco: 18000, // 18.000 Kz
    quantidadeAtual: 12,
    quantidadeMinima: 5,
    unidade: 'unidade',
    fornecedor: 'Baterias Angola',
    localizacao: 'Armazém B - Prateleira 1',
    status: 'ativo',
    dataCadastro: '2024-01-25T16:00:00Z',
    ultimaMovimentacao: '2024-03-09T11:45:00Z',
    valorTotal: 216000 // 12 * 18000
  },
  {
    id: 'prod-006',
    nome: 'Vela de Ignição',
    categoria: 'Sistema de Ignição',
    descricao: 'Vela de ignição NGK para motores a gasolina',
    preco: 1500, // 1.500 Kz
    quantidadeAtual: 32,
    quantidadeMinima: 20,
    unidade: 'unidade',
    fornecedor: 'Ignição Total',
    localizacao: 'Armazém A - Prateleira 2',
    status: 'ativo',
    dataCadastro: '2024-02-05T13:15:00Z',
    ultimaMovimentacao: '2024-03-06T15:30:00Z',
    valorTotal: 48000 // 32 * 1500
  },
  {
    id: 'prod-007',
    nome: 'Fluido de Freio DOT 4',
    categoria: 'Fluidos',
    descricao: 'Fluido de freio sintético DOT 4',
    preco: 2800, // 2.800 Kz
    quantidadeAtual: 18,
    quantidadeMinima: 10,
    unidade: 'litro',
    fornecedor: 'Fluidos Automotivos',
    localizacao: 'Armazém A - Prateleira 4',
    status: 'ativo',
    dataCadastro: '2024-02-15T10:45:00Z',
    ultimaMovimentacao: '2024-03-04T12:20:00Z',
    valorTotal: 50400 // 18 * 2800
  },
  {
    id: 'prod-008',
    nome: 'Correia Dentada',
    categoria: 'Transmissão',
    descricao: 'Correia dentada para Volkswagen Polo',
    preco: 4500, // 4.500 Kz
    quantidadeAtual: 3,
    quantidadeMinima: 8,
    unidade: 'unidade',
    fornecedor: 'Transmissões Angola',
    localizacao: 'Armazém B - Prateleira 2',
    status: 'ativo',
    dataCadastro: '2024-01-30T12:00:00Z',
    ultimaMovimentacao: '2024-03-03T14:10:00Z',
    valorTotal: 13500 // 3 * 4500
  },
  {
    id: 'prod-009',
    nome: 'Amortecedor Dianteiro',
    categoria: 'Suspensão',
    descricao: 'Amortecedor dianteiro para Toyota Corolla',
    preco: 15000, // 15.000 Kz
    quantidadeAtual: 8,
    quantidadeMinima: 4,
    unidade: 'unidade',
    fornecedor: 'Suspensões Premium',
    localizacao: 'Armazém C - Prateleira 1',
    status: 'ativo',
    dataCadastro: '2024-02-20T15:30:00Z',
    ultimaMovimentacao: '2024-03-02T16:45:00Z',
    valorTotal: 120000 // 8 * 15000
  },
  {
    id: 'prod-010',
    nome: 'Kit de Embreagem',
    categoria: 'Transmissão',
    descricao: 'Kit completo de embreagem para Mercedes-Benz Sprinter',
    preco: 45000, // 45.000 Kz
    quantidadeAtual: 2,
    quantidadeMinima: 3,
    unidade: 'caixa',
    fornecedor: 'Embreagens Profissionais',
    localizacao: 'Armazém C - Prateleira 2',
    status: 'ativo',
    dataCadastro: '2024-01-10T08:00:00Z',
    ultimaMovimentacao: '2024-03-01T10:30:00Z',
    valorTotal: 90000 // 2 * 45000
  }
];

export const mockMovimentacoesStock: MovimentacaoStock[] = [
  {
    id: 'mov-001',
    produtoId: 'prod-001',
    tipo: 'entrada',
    quantidade: 20,
    quantidadeAnterior: 25,
    quantidadeAtual: 45,
    motivo: 'Compra de estoque',
    observacoes: 'Reposição mensal de óleo',
    responsavel: 'Carlos Eduardo Mendes',
    dataMovimentacao: '2024-03-10T14:30:00Z',
    valorUnitario: 8500,
    valorTotal: 170000,
    documento: 'NF-2024-001'
  },
  {
    id: 'mov-002',
    produtoId: 'prod-002',
    tipo: 'saida',
    quantidade: 2,
    quantidadeAnterior: 10,
    quantidadeAtual: 8,
    motivo: 'Manutenção veículo LD-123-AB',
    observacoes: 'Troca de filtro de ar do Toyota Corolla',
    responsavel: 'Fernando José Santos',
    dataMovimentacao: '2024-03-08T16:45:00Z',
    valorUnitario: 3200,
    valorTotal: 6400
  },
  {
    id: 'mov-003',
    produtoId: 'prod-003',
    tipo: 'entrada',
    quantidade: 8,
    quantidadeAnterior: 16,
    quantidadeAtual: 24,
    motivo: 'Compra de estoque',
    observacoes: 'Reposição de pneus para frota',
    responsavel: 'Ana Paula Rodrigues',
    dataMovimentacao: '2024-03-05T10:15:00Z',
    valorUnitario: 25000,
    valorTotal: 200000,
    documento: 'NF-2024-002'
  },
  {
    id: 'mov-004',
    produtoId: 'prod-004',
    tipo: 'saida',
    quantidade: 1,
    quantidadeAnterior: 7,
    quantidadeAtual: 6,
    motivo: 'Manutenção veículo LD-456-CD',
    observacoes: 'Troca de pastilhas de freio da Sprinter',
    responsavel: 'Carlos Eduardo Mendes',
    dataMovimentacao: '2024-03-07T09:20:00Z',
    valorUnitario: 12000,
    valorTotal: 12000
  },
  {
    id: 'mov-005',
    produtoId: 'prod-005',
    tipo: 'entrada',
    quantidade: 6,
    quantidadeAnterior: 6,
    quantidadeAtual: 12,
    motivo: 'Compra de estoque',
    observacoes: 'Reposição de baterias',
    responsavel: 'Fernando José Santos',
    dataMovimentacao: '2024-03-09T11:45:00Z',
    valorUnitario: 18000,
    valorTotal: 108000,
    documento: 'NF-2024-003'
  },
  {
    id: 'mov-006',
    produtoId: 'prod-006',
    tipo: 'saida',
    quantidade: 4,
    quantidadeAnterior: 36,
    quantidadeAtual: 32,
    motivo: 'Manutenção preventiva',
    observacoes: 'Troca de velas de ignição em múltiplos veículos',
    responsavel: 'Ana Paula Rodrigues',
    dataMovimentacao: '2024-03-06T15:30:00Z',
    valorUnitario: 1500,
    valorTotal: 6000
  },
  {
    id: 'mov-007',
    produtoId: 'prod-007',
    tipo: 'entrada',
    quantidade: 10,
    quantidadeAnterior: 8,
    quantidadeAtual: 18,
    motivo: 'Compra de estoque',
    observacoes: 'Reposição de fluido de freio',
    responsavel: 'Carlos Eduardo Mendes',
    dataMovimentacao: '2024-03-04T12:20:00Z',
    valorUnitario: 2800,
    valorTotal: 28000,
    documento: 'NF-2024-004'
  },
  {
    id: 'mov-008',
    produtoId: 'prod-008',
    tipo: 'saida',
    quantidade: 1,
    quantidadeAnterior: 4,
    quantidadeAtual: 3,
    motivo: 'Manutenção veículo LD-789-EF',
    observacoes: 'Troca de correia dentada do Volkswagen Polo',
    responsavel: 'Fernando José Santos',
    dataMovimentacao: '2024-03-03T14:10:00Z',
    valorUnitario: 4500,
    valorTotal: 4500
  },
  {
    id: 'mov-009',
    produtoId: 'prod-009',
    tipo: 'entrada',
    quantidade: 4,
    quantidadeAnterior: 4,
    quantidadeAtual: 8,
    motivo: 'Compra de estoque',
    observacoes: 'Reposição de amortecedores',
    responsavel: 'Ana Paula Rodrigues',
    dataMovimentacao: '2024-03-02T16:45:00Z',
    valorUnitario: 15000,
    valorTotal: 60000,
    documento: 'NF-2024-005'
  },
  {
    id: 'mov-010',
    produtoId: 'prod-010',
    tipo: 'saida',
    quantidade: 1,
    quantidadeAnterior: 3,
    quantidadeAtual: 2,
    motivo: 'Manutenção veículo LD-456-CD',
    observacoes: 'Troca de kit de embreagem da Sprinter',
    responsavel: 'Carlos Eduardo Mendes',
    dataMovimentacao: '2024-03-01T10:30:00Z',
    valorUnitario: 45000,
    valorTotal: 45000
  }
];

// Utility functions
export function formatarMoeda(valor: number): string {
  return new Intl.NumberFormat('pt-AO', {
    style: 'currency',
    currency: 'AOA',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0
  }).format(valor);
}

export function formatarData(data: string): string {
  return new Intl.DateTimeFormat('pt-AO', {
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit'
  }).format(new Date(data));
}

export function gerarId(prefixo: string): string {
  const timestamp = Date.now().toString(36);
  const random = Math.random().toString(36).substr(2, 5);
  return `${prefixo}-${timestamp}-${random}`;
}

export function calcularDistancia(
  lat1: number,
  lng1: number,
  lat2: number,
  lng2: number
): number {
  const R = 6371; // Raio da Terra em km
  const dLat = (lat2 - lat1) * Math.PI / 180;
  const dLng = (lng2 - lng1) * Math.PI / 180;
  const a = Math.sin(dLat/2) * Math.sin(dLat/2) +
    Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) *
    Math.sin(dLng/2) * Math.sin(dLng/2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a));
  return R * c;
}

export function simularDelay(ms: number = 1000): Promise<void> {
  return new Promise(resolve => setTimeout(resolve, ms));
}

// Função para inicializar dados de produtos no localStorage
export function initializeStockProducts(): void {
  const existingProducts = localStorage.getItem('stock-products');
  const existingMovements = localStorage.getItem('stock-movements');
  
  if (!existingProducts) {
    localStorage.setItem('stock-products', JSON.stringify(mockProdutos));
  }
  
  if (!existingMovements) {
    localStorage.setItem('stock-movements', JSON.stringify(mockMovimentacoesStock));
  }
}

export default {
  clientes: mockClientes,
  veiculos: mockVeiculos,
  motoristas: mockMotoristas,
  servicos: mockServicos,
  rotas: mockRotas,
  pagamentos: mockPagamentos,
  relatorios: mockRelatorios,
  produtos: mockProdutos,
  movimentacoesStock: mockMovimentacoesStock,
  formatarMoeda,
  formatarData,
  gerarId,
  calcularDistancia,
  simularDelay,
  initializeStockProducts
};