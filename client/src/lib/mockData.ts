// Mock data for development - replace with real API calls in production
export const mockVehicles = [
  {
    id: "1",
    name: "Carrinha 001",
    licensePlate: "AB-12-CD",
    driverId: "1",
    status: "active",
    latitude: "38.7223",
    longitude: "-9.1393",
    lastUpdate: new Date(),
  },
  {
    id: "2", 
    name: "Carrinha 002",
    licensePlate: "EF-34-GH",
    driverId: "2",
    status: "available",
    latitude: "38.7167",
    longitude: "-9.1333",
    lastUpdate: new Date(),
  },
  {
    id: "3",
    name: "Carrinha 003", 
    licensePlate: "IJ-56-KL",
    driverId: "3",
    status: "maintenance",
    latitude: "38.7083",
    longitude: "-9.1361",
    lastUpdate: new Date(),
  },
];

export const mockClients = [
  {
    id: "1",
    name: "Ana Silva",
    email: "ana.silva@email.com",
    phone: "+351 912 345 678",
    address: "Rua das Flores, 123, Lisboa",
    createdAt: new Date(),
  },
  {
    id: "2",
    name: "João Santos",
    email: "joao.santos@empresa.com", 
    phone: "+351 987 654 321",
    address: "Avenida da Liberdade, 456, Porto",
    createdAt: new Date(),
  },
  {
    id: "3",
    name: "Maria Costa",
    email: "maria.costa@email.com",
    phone: "+351 911 222 333",
    address: "Rua do Comércio, 789, Coimbra",
    createdAt: new Date(),
  },
];

export const mockEmployees = [
  {
    id: "1",
    name: "João Silva",
    email: "joao.silva@apptransport.com",
    phone: "+351 912 111 222",
    role: "driver",
    isActive: true,
    createdAt: new Date(),
  },
  {
    id: "2",
    name: "Maria Costa", 
    email: "maria.costa@apptransport.com",
    phone: "+351 913 333 444",
    role: "driver",
    isActive: true,
    createdAt: new Date(),
  },
  {
    id: "3",
    name: "Pedro Santos",
    email: "pedro.santos@apptransport.com",
    phone: "+351 914 555 666",
    role: "assistant",
    isActive: true,
    createdAt: new Date(),
  },
];

export const mockServices = [
  {
    id: "1",
    clientId: "1",
    vehicleId: "1",
    type: "moving",
    status: "scheduled",
    scheduledDate: new Date(Date.now() + 24 * 60 * 60 * 1000), // Tomorrow
    description: "Mudança residencial completa",
    price: "450.00",
    createdAt: new Date(),
  },
  {
    id: "2",
    clientId: "2", 
    vehicleId: "2",
    type: "transport",
    status: "in_progress",
    scheduledDate: new Date(),
    description: "Transporte de mercadorias",
    price: "280.00",
    createdAt: new Date(),
  },
];

export const mockStorageBoxes = [
  {
    id: "1",
    number: "A-001",
    clientId: "1",
    status: "occupied",
    size: "medium",
    monthlyPrice: "85.00",
    expirationDate: new Date(Date.now() + 2 * 24 * 60 * 60 * 1000), // 2 days from now
    createdAt: new Date(),
  },
  {
    id: "2",
    number: "A-002", 
    clientId: null,
    status: "available",
    size: "large",
    monthlyPrice: "120.00",
    expirationDate: null,
    createdAt: new Date(),
  },
  {
    id: "3",
    number: "B-001",
    clientId: "2",
    status: "occupied", 
    size: "small",
    monthlyPrice: "65.00",
    expirationDate: new Date(Date.now() + 10 * 24 * 60 * 60 * 1000), // 10 days from now
    createdAt: new Date(),
  },
  {
    id: "4",
    number: "A-003",
    clientId: "3",
    status: "occupied",
    size: "large",
    monthlyPrice: "120.00",
    expirationDate: new Date(Date.now() + 15 * 24 * 60 * 60 * 1000), // 15 days from now
    createdAt: new Date(),
  },
  {
    id: "5",
    number: "A-004",
    clientId: null,
    status: "available",
    size: "small",
    monthlyPrice: "65.00",
    expirationDate: null,
    createdAt: new Date(),
  },
  {
    id: "6",
    number: "B-002",
    clientId: null,
    status: "maintenance",
    size: "medium",
    monthlyPrice: "85.00",
    expirationDate: null,
    createdAt: new Date(),
  },
  {
    id: "7",
    number: "B-003",
    clientId: "1",
    status: "occupied",
    size: "small",
    monthlyPrice: "65.00",
    expirationDate: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000), // 30 days from now
    createdAt: new Date(),
  },
  {
    id: "8",
    number: "C-001",
    clientId: null,
    status: "available",
    size: "large",
    monthlyPrice: "120.00",
    expirationDate: null,
    createdAt: new Date(),
  },
  {
    id: "9",
    number: "C-002",
    clientId: "2",
    status: "occupied",
    size: "medium",
    monthlyPrice: "85.00",
    expirationDate: new Date(Date.now() + 5 * 24 * 60 * 60 * 1000), // 5 days from now
    createdAt: new Date(),
  },
  {
    id: "10",
    number: "C-003",
    clientId: null,
    status: "maintenance",
    size: "large",
    monthlyPrice: "120.00",
    expirationDate: null,
    createdAt: new Date(),
  },
  {
    id: "11",
    number: "D-001",
    clientId: "3",
    status: "occupied",
    size: "small",
    monthlyPrice: "65.00",
    expirationDate: new Date(Date.now() + 20 * 24 * 60 * 60 * 1000), // 20 days from now
    createdAt: new Date(),
  },
  {
    id: "12",
    number: "D-002",
    clientId: null,
    status: "available",
    size: "medium",
    monthlyPrice: "85.00",
    expirationDate: null,
    createdAt: new Date(),
  },
];

export const mockStockProducts = [
  {
    id: "1",
    name: "Caixas de Cartão",
    description: "Material de embalagem",
    category: "Embalagem",
    quantity: 25,
    location: "Armazém A - Seção 1",
    qrCode: "QR-001",
    createdAt: new Date(),
  },
  {
    id: "2",
    name: "Fita Adesiva",
    description: "Material de embalagem",
    category: "Embalagem", 
    quantity: 3,
    location: "Armazém A - Seção 2",
    qrCode: "QR-002",
    createdAt: new Date(),
  },
  {
    id: "3",
    name: "Papel Bolha",
    description: "Material de proteção",
    category: "Proteção",
    quantity: 12,
    location: "Armazém B - Seção 1", 
    qrCode: "QR-003",
    createdAt: new Date(),
  },
];

export const mockStockMovements = [
  {
    id: "1",
    productId: "1",
    type: "in",
    quantity: 50,
    serviceId: null,
    reason: "Reposição de estoque - Fornecedor: Embalagens Express",
    createdAt: new Date(),
  },
  {
    id: "2",
    productId: "2",
    type: "out", 
    quantity: 15,
    serviceId: "1",
    reason: "Serviço: Mudança Residencial #123",
    createdAt: new Date(Date.now() - 24 * 60 * 60 * 1000), // Yesterday
  },
];

export const mockCommercialVisits = [
  {
    id: "1",
    clientName: "Carlos Mendes",
    clientEmail: "carlos.mendes@email.com",
    clientPhone: "+351 915 666 777",
    scheduledDate: new Date(Date.now() + 2 * 24 * 60 * 60 * 1000), // 2 days from now
    status: "scheduled",
    notes: "Interessado em serviço de mudança para apartamento T3",
    quoteSent: false,
    createdAt: new Date(),
  },
  {
    id: "2",
    clientName: "Empresa Tech Solutions",
    clientEmail: "contato@techsolutions.com", 
    clientPhone: "+351 916 777 888",
    scheduledDate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000), // 1 week from now
    status: "scheduled",
    notes: "Mudança de escritório - necessita orçamento detalhado",
    quoteSent: false,
    createdAt: new Date(),
  },
  {
    id: "3",
    clientName: "Maria Silva",
    clientEmail: "maria.silva@gmail.com",
    clientPhone: "+351 912 345 678",
    scheduledDate: new Date(Date.now() + 1 * 24 * 60 * 60 * 1000), // Tomorrow
    status: "scheduled",
    notes: "Mudança de casa - família com 2 crianças, cuidado com objetos frágeis",
    quoteSent: true,
    createdAt: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000),
  },
  {
    id: "4",
    clientName: "João Santos",
    clientEmail: "joao.santos@empresa.pt",
    clientPhone: "+351 918 999 000",
    scheduledDate: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000), // Yesterday
    status: "completed",
    notes: "Transporte de móveis antigos - serviço concluído com sucesso",
    quoteSent: true,
    createdAt: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000),
  },
  {
    id: "5",
    clientName: "Restaurante O Bacalhau",
    clientEmail: "geral@restaurantebacalhau.pt",
    clientPhone: "+351 213 456 789",
    scheduledDate: new Date(Date.now() + 14 * 24 * 60 * 60 * 1000), // 2 weeks from now
    status: "scheduled",
    notes: "Mudança de equipamentos de cozinha para nova localização",
    quoteSent: false,
    createdAt: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000),
  },
  {
    id: "6",
    clientName: "Ana Costa",
    clientEmail: "ana.costa@hotmail.com",
    clientPhone: "+351 917 888 999",
    scheduledDate: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000), // 3 days ago
    status: "cancelled",
    notes: "Cliente cancelou devido a mudança de planos",
    quoteSent: false,
    createdAt: new Date(Date.now() - 10 * 24 * 60 * 60 * 1000),
  },
  {
    id: "7",
    clientName: "Clínica Dentária Sorriso",
    clientEmail: "info@clinicasorriso.pt",
    clientPhone: "+351 214 567 890",
    scheduledDate: new Date(Date.now() + 5 * 24 * 60 * 60 * 1000), // 5 days from now
    status: "scheduled",
    notes: "Transporte de equipamentos médicos - requer cuidados especiais",
    quoteSent: true,
    createdAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000),
  },
  {
    id: "8",
    clientName: "Pedro Oliveira",
    clientEmail: "pedro.oliveira@outlook.com",
    clientPhone: "+351 919 111 222",
    scheduledDate: new Date(Date.now() + 10 * 24 * 60 * 60 * 1000), // 10 days from now
    status: "scheduled",
    notes: "Mudança de apartamento T2 para T3 - inclui piano",
    quoteSent: false,
    createdAt: new Date(),
  },
];

// Helper functions to initialize storage with mock data
export function initializeMockData(storage: any) {
  // Initialize clients
  mockClients.forEach(client => {
    storage.clients.set(client.id, client);
  });

  // Initialize employees
  mockEmployees.forEach(employee => {
    storage.employees.set(employee.id, employee);
  });

  // Initialize vehicles
  mockVehicles.forEach(vehicle => {
    storage.vehicles.set(vehicle.id, vehicle);
  });

  // Initialize services
  mockServices.forEach(service => {
    storage.services.set(service.id, service);
  });

  // Initialize storage boxes
  mockStorageBoxes.forEach(box => {
    storage.storageBoxes.set(box.id, box);
  });

  // Initialize stock products
  mockStockProducts.forEach(product => {
    storage.stockProducts.set(product.id, product);
  });

  // Initialize stock movements
  mockStockMovements.forEach(movement => {
    storage.stockMovements.set(movement.id, movement);
  });

  // Initialize commercial visits
  mockCommercialVisits.forEach(visit => {
    storage.commercialVisits.set(visit.id, visit);
  });
}

// Initialize storage boxes in localStorage
export function initializeStorageBoxes() {
  const existingBoxes = localStorage.getItem('mockStorageBoxes');
  if (!existingBoxes) {
    localStorage.setItem('mockStorageBoxes', JSON.stringify(mockStorageBoxes));
  }
}

// Initialize stock products in localStorage
export function initializeStockProducts() {
  const existingProducts = localStorage.getItem('stock-products');
  if (!existingProducts) {
    localStorage.setItem('stock-products', JSON.stringify(mockStockProducts));
  }
  
  const existingMovements = localStorage.getItem('stock-movements');
  if (!existingMovements) {
    localStorage.setItem('stock-movements', JSON.stringify(mockStockMovements));
  }
}
