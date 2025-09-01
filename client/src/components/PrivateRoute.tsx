import React, { ReactNode, useEffect } from 'react';
import { useAuth } from './AuthProvider';
import { useLocation } from 'wouter';
import { Loader2 } from 'lucide-react';

/**
 * Props do componente PrivateRoute
 */
interface PrivateRouteProps {
  children: ReactNode;
  requiredRole?: 'admin' | 'collaborator' | 'client';
  fallback?: ReactNode;
}

/**
 * Componente para proteger rotas que requerem autenticação
 * 
 * Funcionalidades:
 * - Verifica se o usuário está autenticado
 * - Controla acesso baseado em roles
 * - Exibe loading durante verificação
 * - Redireciona para login se não autenticado
 * - Exibe página de acesso negado se sem permissão
 * - Preparado para integração com roteamento
 */
export function PrivateRoute({ 
  children, 
  requiredRole,
  fallback 
}: PrivateRouteProps) {
  const { user, isAuthenticated, isLoading } = useAuth();

  // Exibe loading enquanto verifica autenticação
  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50 dark:bg-gray-900">
        <div className="text-center">
          <Loader2 className="h-8 w-8 animate-spin text-blue-600 mx-auto mb-4" />
          <p className="text-gray-600 dark:text-gray-400">
            Verificando autenticação...
          </p>
        </div>
      </div>
    );
  }

  // Se não está autenticado, redireciona para login
  if (!isAuthenticated) {
    return <RedirectToLogin />;
  }

  // Se tem role requerido, verifica permissão
  if (requiredRole && user) {
    const hasPermission = checkRolePermission(user.role, requiredRole);
    
    if (!hasPermission) {
      return <AccessDenied userRole={user.role} requiredRole={requiredRole} />;
    }
  }

  // Se passou por todas as verificações, renderiza o conteúdo
  return <>{children}</>;
}

/**
 * Verifica se o role do usuário tem permissão para acessar o recurso
 */
function checkRolePermission(
  userRole: 'admin' | 'collaborator' | 'client',
  requiredRole: 'admin' | 'collaborator' | 'client'
): boolean {
  // Hierarquia de permissões: admin > collaborator > client
  const roleHierarchy = {
    admin: 3,
    collaborator: 2,
    client: 1
  };

  return roleHierarchy[userRole] >= roleHierarchy[requiredRole];
}

/**
 * Componente que redireciona para a página de login
 */
function RedirectToLogin() {
  const [, setLocation] = useLocation();
  
  useEffect(() => {
    setLocation('/login');
  }, [setLocation]);
  
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 dark:bg-gray-900">
      <div className="text-center">
        <Loader2 className="h-8 w-8 animate-spin text-blue-600 mx-auto mb-4" />
        <p className="text-gray-600 dark:text-gray-400">
          Redirecionando para login...
        </p>
      </div>
    </div>
  );
}

/**
 * Componente exibido quando usuário não está autenticado (fallback)
 */
function LoginRequired() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 dark:bg-gray-900">
      <div className="max-w-md w-full space-y-8 p-8">
        <div className="text-center">
          <div className="mx-auto h-12 w-12 text-red-500">
            <svg 
              fill="none" 
              stroke="currentColor" 
              viewBox="0 0 24 24" 
              xmlns="http://www.w3.org/2000/svg"
            >
              <path 
                strokeLinecap="round" 
                strokeLinejoin="round" 
                strokeWidth={2} 
                d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" 
              />
            </svg>
          </div>
          <h2 className="mt-6 text-3xl font-extrabold text-gray-900 dark:text-white">
            Acesso Restrito
          </h2>
          <p className="mt-2 text-sm text-gray-600 dark:text-gray-400">
            Você precisa fazer login para acessar esta página
          </p>
        </div>
        
        <div className="mt-8 space-y-4">
          <button
            onClick={() => window.location.href = '/login'}
            className="group relative w-full flex justify-center py-2 px-4 border border-transparent text-sm font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition-colors"
          >
            Fazer Login
          </button>
          
          <button
            onClick={() => window.location.href = '/'}
            className="group relative w-full flex justify-center py-2 px-4 border border-gray-300 dark:border-gray-600 text-sm font-medium rounded-md text-gray-700 dark:text-gray-300 bg-white dark:bg-gray-800 hover:bg-gray-50 dark:hover:bg-gray-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition-colors"
          >
            Voltar ao Início
          </button>
        </div>
      </div>
    </div>
  );
}

/**
 * Componente exibido quando usuário não tem permissão
 */
interface AccessDeniedProps {
  userRole: string;
  requiredRole: string;
}

function AccessDenied({ userRole, requiredRole }: AccessDeniedProps) {
  const roleNames = {
    admin: 'Administrador',
    collaborator: 'Colaborador',
    client: 'Cliente'
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 dark:bg-gray-900">
      <div className="max-w-md w-full space-y-8 p-8">
        <div className="text-center">
          <div className="mx-auto h-12 w-12 text-yellow-500">
            <svg 
              fill="none" 
              stroke="currentColor" 
              viewBox="0 0 24 24" 
              xmlns="http://www.w3.org/2000/svg"
            >
              <path 
                strokeLinecap="round" 
                strokeLinejoin="round" 
                strokeWidth={2} 
                d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L3.732 16.5c-.77.833.192 2.5 1.732 2.5z" 
              />
            </svg>
          </div>
          <h2 className="mt-6 text-3xl font-extrabold text-gray-900 dark:text-white">
            Acesso Negado
          </h2>
          <p className="mt-2 text-sm text-gray-600 dark:text-gray-400">
            Você não tem permissão para acessar esta página
          </p>
          <div className="mt-4 p-4 bg-yellow-50 dark:bg-yellow-900/20 rounded-md">
            <p className="text-sm text-yellow-800 dark:text-yellow-200">
              <strong>Seu nível:</strong> {roleNames[userRole as keyof typeof roleNames] || userRole}
            </p>
            <p className="text-sm text-yellow-800 dark:text-yellow-200">
              <strong>Nível necessário:</strong> {roleNames[requiredRole as keyof typeof roleNames] || requiredRole}
            </p>
          </div>
        </div>
        
        <div className="mt-8 space-y-4">
          <button
            onClick={() => window.history.back()}
            className="group relative w-full flex justify-center py-2 px-4 border border-transparent text-sm font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition-colors"
          >
            Voltar
          </button>
          
          <button
            onClick={() => window.location.href = '/'}
            className="group relative w-full flex justify-center py-2 px-4 border border-gray-300 dark:border-gray-600 text-sm font-medium rounded-md text-gray-700 dark:text-gray-300 bg-white dark:bg-gray-800 hover:bg-gray-50 dark:hover:bg-gray-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition-colors"
          >
            Ir para Início
          </button>
        </div>
      </div>
    </div>
  );
}

/**
 * Hook para verificar se usuário tem acesso a uma funcionalidade
 */
export function useRouteAccess() {
  const { user, isAuthenticated } = useAuth();

  const canAccess = (requiredRole?: 'admin' | 'collaborator' | 'client') => {
    if (!isAuthenticated || !user) {
      return false;
    }

    if (!requiredRole) {
      return true;
    }

    return checkRolePermission(user.role, requiredRole);
  };

  return { canAccess, user, isAuthenticated };
}

export default PrivateRoute;