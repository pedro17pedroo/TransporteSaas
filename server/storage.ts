import { 
  type User, type InsertUser,
  type Vehicle, type InsertVehicle,
  type Client, type InsertClient,
  type Service, type InsertService,
  type StorageBox, type InsertStorageBox,
  type StockProduct, type InsertStockProduct,
  type StockMovement, type InsertStockMovement,
  type Employee, type InsertEmployee,
  type CommercialVisit, type InsertCommercialVisit
} from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  // Users
  getUser(id: string): Promise<User | undefined>;
  getUserByEmail(email: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  
  // Vehicles
  getVehicles(): Promise<Vehicle[]>;
  getVehicle(id: string): Promise<Vehicle | undefined>;
  createVehicle(vehicle: InsertVehicle): Promise<Vehicle>;
  updateVehicle(id: string, vehicle: Partial<Vehicle>): Promise<Vehicle | undefined>;
  
  // Clients
  getClients(): Promise<Client[]>;
  getClient(id: string): Promise<Client | undefined>;
  createClient(client: InsertClient): Promise<Client>;
  updateClient(id: string, client: Partial<Client>): Promise<Client | undefined>;
  
  // Services
  getServices(): Promise<Service[]>;
  getService(id: string): Promise<Service | undefined>;
  createService(service: InsertService): Promise<Service>;
  updateService(id: string, service: Partial<Service>): Promise<Service | undefined>;
  
  // Storage Boxes
  getStorageBoxes(): Promise<StorageBox[]>;
  getStorageBox(id: string): Promise<StorageBox | undefined>;
  createStorageBox(box: InsertStorageBox): Promise<StorageBox>;
  updateStorageBox(id: string, box: Partial<StorageBox>): Promise<StorageBox | undefined>;
  
  // Stock Products
  getStockProducts(): Promise<StockProduct[]>;
  getStockProduct(id: string): Promise<StockProduct | undefined>;
  createStockProduct(product: InsertStockProduct): Promise<StockProduct>;
  updateStockProduct(id: string, product: Partial<StockProduct>): Promise<StockProduct | undefined>;
  
  // Stock Movements
  getStockMovements(): Promise<StockMovement[]>;
  createStockMovement(movement: InsertStockMovement): Promise<StockMovement>;
  
  // Employees
  getEmployees(): Promise<Employee[]>;
  getEmployee(id: string): Promise<Employee | undefined>;
  createEmployee(employee: InsertEmployee): Promise<Employee>;
  updateEmployee(id: string, employee: Partial<Employee>): Promise<Employee | undefined>;
  
  // Commercial Visits
  getCommercialVisits(): Promise<CommercialVisit[]>;
  getCommercialVisit(id: string): Promise<CommercialVisit | undefined>;
  createCommercialVisit(visit: InsertCommercialVisit): Promise<CommercialVisit>;
  updateCommercialVisit(id: string, visit: Partial<CommercialVisit>): Promise<CommercialVisit | undefined>;
}

export class MemStorage implements IStorage {
  private users: Map<string, User> = new Map();
  private vehicles: Map<string, Vehicle> = new Map();
  private clients: Map<string, Client> = new Map();
  private services: Map<string, Service> = new Map();
  private storageBoxes: Map<string, StorageBox> = new Map();
  private stockProducts: Map<string, StockProduct> = new Map();
  private stockMovements: Map<string, StockMovement> = new Map();
  private employees: Map<string, Employee> = new Map();
  private commercialVisits: Map<string, CommercialVisit> = new Map();

  constructor() {
    this.initializeData();
  }

  private initializeData() {
    // Initialize with empty data - no mock data
  }

  // Users
  async getUser(id: string): Promise<User | undefined> {
    return this.users.get(id);
  }

  async getUserByEmail(email: string): Promise<User | undefined> {
    return Array.from(this.users.values()).find(user => user.email === email);
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const id = randomUUID();
    const user: User = {
      ...insertUser,
      id,
      createdAt: new Date(),
    };
    this.users.set(id, user);
    return user;
  }

  // Vehicles
  async getVehicles(): Promise<Vehicle[]> {
    return Array.from(this.vehicles.values());
  }

  async getVehicle(id: string): Promise<Vehicle | undefined> {
    return this.vehicles.get(id);
  }

  async createVehicle(insertVehicle: InsertVehicle): Promise<Vehicle> {
    const id = randomUUID();
    const vehicle: Vehicle = {
      ...insertVehicle,
      id,
      lastUpdate: new Date(),
    };
    this.vehicles.set(id, vehicle);
    return vehicle;
  }

  async updateVehicle(id: string, updates: Partial<Vehicle>): Promise<Vehicle | undefined> {
    const vehicle = this.vehicles.get(id);
    if (!vehicle) return undefined;
    
    const updated = { ...vehicle, ...updates, lastUpdate: new Date() };
    this.vehicles.set(id, updated);
    return updated;
  }

  // Clients
  async getClients(): Promise<Client[]> {
    return Array.from(this.clients.values());
  }

  async getClient(id: string): Promise<Client | undefined> {
    return this.clients.get(id);
  }

  async createClient(insertClient: InsertClient): Promise<Client> {
    const id = randomUUID();
    const client: Client = {
      ...insertClient,
      id,
      createdAt: new Date(),
    };
    this.clients.set(id, client);
    return client;
  }

  async updateClient(id: string, updates: Partial<Client>): Promise<Client | undefined> {
    const client = this.clients.get(id);
    if (!client) return undefined;
    
    const updated = { ...client, ...updates };
    this.clients.set(id, updated);
    return updated;
  }

  // Services
  async getServices(): Promise<Service[]> {
    return Array.from(this.services.values());
  }

  async getService(id: string): Promise<Service | undefined> {
    return this.services.get(id);
  }

  async createService(insertService: InsertService): Promise<Service> {
    const id = randomUUID();
    const service: Service = {
      ...insertService,
      id,
      createdAt: new Date(),
    };
    this.services.set(id, service);
    return service;
  }

  async updateService(id: string, updates: Partial<Service>): Promise<Service | undefined> {
    const service = this.services.get(id);
    if (!service) return undefined;
    
    const updated = { ...service, ...updates };
    this.services.set(id, updated);
    return updated;
  }

  // Storage Boxes
  async getStorageBoxes(): Promise<StorageBox[]> {
    return Array.from(this.storageBoxes.values());
  }

  async getStorageBox(id: string): Promise<StorageBox | undefined> {
    return this.storageBoxes.get(id);
  }

  async createStorageBox(insertBox: InsertStorageBox): Promise<StorageBox> {
    const id = randomUUID();
    const box: StorageBox = {
      ...insertBox,
      id,
      createdAt: new Date(),
    };
    this.storageBoxes.set(id, box);
    return box;
  }

  async updateStorageBox(id: string, updates: Partial<StorageBox>): Promise<StorageBox | undefined> {
    const box = this.storageBoxes.get(id);
    if (!box) return undefined;
    
    const updated = { ...box, ...updates };
    this.storageBoxes.set(id, updated);
    return updated;
  }

  // Stock Products
  async getStockProducts(): Promise<StockProduct[]> {
    return Array.from(this.stockProducts.values());
  }

  async getStockProduct(id: string): Promise<StockProduct | undefined> {
    return this.stockProducts.get(id);
  }

  async createStockProduct(insertProduct: InsertStockProduct): Promise<StockProduct> {
    const id = randomUUID();
    const product: StockProduct = {
      ...insertProduct,
      id,
      createdAt: new Date(),
    };
    this.stockProducts.set(id, product);
    return product;
  }

  async updateStockProduct(id: string, updates: Partial<StockProduct>): Promise<StockProduct | undefined> {
    const product = this.stockProducts.get(id);
    if (!product) return undefined;
    
    const updated = { ...product, ...updates };
    this.stockProducts.set(id, updated);
    return updated;
  }

  // Stock Movements
  async getStockMovements(): Promise<StockMovement[]> {
    return Array.from(this.stockMovements.values());
  }

  async createStockMovement(insertMovement: InsertStockMovement): Promise<StockMovement> {
    const id = randomUUID();
    const movement: StockMovement = {
      ...insertMovement,
      id,
      createdAt: new Date(),
    };
    this.stockMovements.set(id, movement);
    return movement;
  }

  // Employees
  async getEmployees(): Promise<Employee[]> {
    return Array.from(this.employees.values());
  }

  async getEmployee(id: string): Promise<Employee | undefined> {
    return this.employees.get(id);
  }

  async createEmployee(insertEmployee: InsertEmployee): Promise<Employee> {
    const id = randomUUID();
    const employee: Employee = {
      ...insertEmployee,
      id,
      createdAt: new Date(),
    };
    this.employees.set(id, employee);
    return employee;
  }

  async updateEmployee(id: string, updates: Partial<Employee>): Promise<Employee | undefined> {
    const employee = this.employees.get(id);
    if (!employee) return undefined;
    
    const updated = { ...employee, ...updates };
    this.employees.set(id, updated);
    return updated;
  }

  // Commercial Visits
  async getCommercialVisits(): Promise<CommercialVisit[]> {
    return Array.from(this.commercialVisits.values());
  }

  async getCommercialVisit(id: string): Promise<CommercialVisit | undefined> {
    return this.commercialVisits.get(id);
  }

  async createCommercialVisit(insertVisit: InsertCommercialVisit): Promise<CommercialVisit> {
    const id = randomUUID();
    const visit: CommercialVisit = {
      ...insertVisit,
      id,
      createdAt: new Date(),
    };
    this.commercialVisits.set(id, visit);
    return visit;
  }

  async updateCommercialVisit(id: string, updates: Partial<CommercialVisit>): Promise<CommercialVisit | undefined> {
    const visit = this.commercialVisits.get(id);
    if (!visit) return undefined;
    
    const updated = { ...visit, ...updates };
    this.commercialVisits.set(id, updated);
    return updated;
  }
}

export const storage = new MemStorage();
