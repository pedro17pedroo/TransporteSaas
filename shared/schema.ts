// Schema temporário simplificado para resolver dependências
// TODO: Restaurar schema completo quando drizzle-orm for compatível

export interface Vehicle {
  id: string;
  name: string;
  licensePlate: string;
  driverId?: string;
  status: string;
  latitude?: string;
  longitude?: string;
  lastUpdate?: Date;
}

export interface User {
  id: string;
  email: string;
  password: string;
  companyName: string;
  nif?: string;
  plan: string;
  createdAt?: Date;
}

export interface Client {
  id: string;
  name: string;
  email: string;
  phone?: string;
  address?: string;
  createdAt?: Date;
}

export interface Service {
  id: string;
  clientId: string;
  vehicleId?: string;
  type: string;
  status: string;
  scheduledDate: Date;
  description?: string;
  price?: string;
  createdAt?: Date;
}

export interface StorageBox {
  id: string;
  number: string;
  clientId?: string;
  status: string;
  size: string;
  monthlyPrice: string;
  expirationDate?: Date;
  createdAt?: Date;
}

export interface StockProduct {
  id: string;
  name: string;
  description?: string;
  category: string;
  quantity: number;
  location: string;
  qrCode: string;
  createdAt?: Date;
}

export interface StockMovement {
  id: string;
  productId: string;
  type: string;
  quantity: number;
  serviceId?: string;
  reason?: string;
  createdAt?: Date;
}

export interface Employee {
  id: string;
  name: string;
  email: string;
  phone?: string;
  role: string;
  isActive: boolean;
  createdAt?: Date;
}

export interface CommercialVisit {
  id: string;
  clientName: string;
  clientEmail?: string;
  clientPhone?: string;
  scheduledDate: Date;
  status: string;
  notes?: string;
  quoteSent: boolean;
  createdAt?: Date;
}

// Tipos de inserção (simplificados)
export type InsertUser = Omit<User, 'id' | 'createdAt'>;
export type InsertVehicle = Omit<Vehicle, 'id' | 'lastUpdate'>;
export type InsertClient = Omit<Client, 'id' | 'createdAt'>;
export type InsertService = Omit<Service, 'id' | 'createdAt'>;
export type InsertStorageBox = Omit<StorageBox, 'id' | 'createdAt'>;
export type InsertStockProduct = Omit<StockProduct, 'id' | 'createdAt'>;
export type InsertStockMovement = Omit<StockMovement, 'id' | 'createdAt'>;
export type InsertEmployee = Omit<Employee, 'id' | 'createdAt'>;
export type InsertCommercialVisit = Omit<CommercialVisit, 'id' | 'createdAt'>;

// Schemas temporários com métodos básicos para compatibilidade
const createMockSchema = () => ({
  extend: () => createMockSchema(),
  omit: () => createMockSchema(),
  transform: () => createMockSchema(),
  parse: (data: any) => data,
  safeParse: (data: any) => ({ success: true, data }),
  _def: {},
});

export const insertUserSchema = createMockSchema();
export const insertVehicleSchema = createMockSchema();
export const insertClientSchema = createMockSchema();
export const insertServiceSchema = createMockSchema();
export const insertStorageBoxSchema = createMockSchema();
export const insertStockProductSchema = createMockSchema();
export const insertStockMovementSchema = createMockSchema();
export const insertEmployeeSchema = createMockSchema();
export const insertCommercialVisitSchema = createMockSchema();
