import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';

/**
 * Tipos para o sistema de autenticação
 */
export interface User {
  id: string;
  email: string;
  name: string;
  role: 'admin' | 'collaborator' | 'client';
  avatar?: string;
  createdAt?: string;
  lastLogin?: string;
}

export interface AuthContextType {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  login: (email: string, password: string) => Promise<{ success: boolean; error?: string }>;
  logout: () => void;
  updateUser: (userData: Partial<User>) => void;
}

/**
 * Contexto de Autenticação
 */
const AuthContext = createContext<AuthContextType | undefined>(undefined);

/**
 * Props do AuthProvider
 */
interface AuthProviderProps {
  children: ReactNode;
}

/**
 * Provider de Autenticação
 * 
 * Funcionalidades:
 * - Gerencia estado global de autenticação
 * - Persiste dados do usuário no localStorage
 * - Simula autenticação com dados estáticos
 * - Preparado para integração com API real
 * - Controla loading states
 * - Fornece funções de login/logout
 */
export function AuthProvider({ children }: AuthProviderProps) {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  // Dados estáticos para simulação de usuários
  const mockUsers = [
    {
      id: 'admin-001',
      email: 'admin@apptransport.com',
      password: 'admin123',
      name: 'Administrador Sistema',
      role: 'admin' as const,
      avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face',
      createdAt: '2024-01-15T10:00:00Z',
      lastLogin: new Date().toISOString()
    },
    {
      id: 'collab-001',
      email: 'colaborador@apptransport.com',
      password: 'colab123',
      name: 'João Silva Santos',
      role: 'collaborator' as const,
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face',
      createdAt: '2024-02-10T14:30:00Z',
      lastLogin: new Date().toISOString()
    },
    {
      id: 'client-001',
      email: 'cliente@apptransport.com',
      password: 'cliente123',
      name: 'Maria Santos Oliveira',
      role: 'client' as const,
      avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=150&h=150&fit=crop&crop=face',
      createdAt: '2024-03-05T09:15:00Z',
      lastLogin: new Date().toISOString()
    }
  ];

  /**
   * Verifica se existe sessão ativa ao carregar a aplicação
   */
  useEffect(() => {
    const checkAuthStatus = async () => {
      try {
        const token = localStorage.getItem('authToken');
        const userData = localStorage.getItem('userData');
        
        if (token && userData) {
          // Simula validação do token
          // TODO: Substituir por validação real com API
          await new Promise(resolve => setTimeout(resolve, 500));
          
          const parsedUser = JSON.parse(userData);
          setUser(parsedUser);
        }
      } catch (error) {
        console.error('Erro ao verificar autenticação:', error);
        // Remove dados inválidos
        localStorage.removeItem('authToken');
        localStorage.removeItem('userData');
      } finally {
        setIsLoading(false);
      }
    };

    checkAuthStatus();
  }, []);

  /**
   * Função de login
   * TODO: Substituir por chamada real à API
   */
  const login = async (email: string, password: string): Promise<{ success: boolean; error?: string }> => {
    try {
      setIsLoading(true);
      
      // Simula delay de rede
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      // Busca usuário nos dados mock
      const foundUser = mockUsers.find(
        u => u.email === email && u.password === password
      );
      
      if (!foundUser) {
        return {
          success: false,
          error: 'Email ou senha incorretos'
        };
      }
      
      // Cria dados do usuário (sem a senha)
      const { password: _, ...userWithoutPassword } = foundUser;
      const userData: User = {
        ...userWithoutPassword,
        lastLogin: new Date().toISOString()
      };
      
      // Simula token JWT
      const mockToken = `mock-jwt-${userData.id}-${Date.now()}`;
      
      // Persiste dados
      localStorage.setItem('authToken', mockToken);
      localStorage.setItem('userData', JSON.stringify(userData));
      
      // Atualiza estado
      setUser(userData);
      
      return { success: true };
      
    } catch (error) {
      console.error('Erro no login:', error);
      return {
        success: false,
        error: 'Erro interno. Tente novamente.'
      };
    } finally {
      setIsLoading(false);
    }
  };

  /**
   * Função de logout
   */
  const logout = () => {
    // Remove dados do localStorage
    localStorage.removeItem('authToken');
    localStorage.removeItem('userData');
    
    // Limpa estado
    setUser(null);
    
    // TODO: Invalidar token no servidor quando API estiver disponível
    console.log('Usuário deslogado com sucesso');
  };

  /**
   * Atualiza dados do usuário
   */
  const updateUser = (userData: Partial<User>) => {
    if (!user) return;
    
    const updatedUser = { ...user, ...userData };
    setUser(updatedUser);
    
    // Atualiza localStorage
    localStorage.setItem('userData', JSON.stringify(updatedUser));
    
    // TODO: Sincronizar com API quando disponível
  };

  /**
   * Valor do contexto
   */
  const contextValue: AuthContextType = {
    user,
    isAuthenticated: !!user,
    isLoading,
    login,
    logout,
    updateUser
  };

  return (
    <AuthContext.Provider value={contextValue}>
      {children}
    </AuthContext.Provider>
  );
}

/**
 * Hook para usar o contexto de autenticação
 * 
 * @returns {AuthContextType} Contexto de autenticação
 * @throws {Error} Se usado fora do AuthProvider
 */
export function useAuth(): AuthContextType {
  const context = useContext(AuthContext);
  
  if (context === undefined) {
    throw new Error('useAuth deve ser usado dentro de um AuthProvider');
  }
  
  return context;
}

/**
 * Hook para verificar permissões baseadas no role do usuário
 */
export function usePermissions() {
  const { user } = useAuth();
  
  const hasRole = (role: User['role']) => {
    return user?.role === role;
  };
  
  const hasAnyRole = (roles: User['role'][]) => {
    return user ? roles.includes(user.role) : false;
  };
  
  const isAdmin = () => hasRole('admin');
  const isCollaborator = () => hasRole('collaborator');
  const isClient = () => hasRole('client');
  
  // Hierarquia de permissões: admin > collaborator > client
  const canAccessAdmin = () => isAdmin();
  const canAccessCollaborator = () => isAdmin() || isCollaborator();
  const canAccessClient = () => true; // Todos podem acessar funcionalidades básicas
  
  return {
    user,
    hasRole,
    hasAnyRole,
    isAdmin,
    isCollaborator,
    isClient,
    canAccessAdmin,
    canAccessCollaborator,
    canAccessClient
  };
}

export default AuthProvider;