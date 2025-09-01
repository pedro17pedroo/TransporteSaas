import React, { useState } from 'react';
import { Link, useLocation } from 'wouter';
import { Eye, EyeOff, Truck, Mail, Lock } from 'lucide-react';
import { useLanguage } from '../components/LanguageProvider';
import { useTheme } from '../components/ThemeProvider';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Label } from '../components/ui/label';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card';
import { Alert, AlertDescription } from '../components/ui/alert';

/**
 * Página de Login
 * 
 * Funcionalidades:
 * - Formulário de login com email e senha
 * - Validação de campos
 * - Toggle de visibilidade da senha
 * - Suporte a temas claro/escuro
 * - Internacionalização
 * - Design responsivo
 * - Preparado para integração com API
 */
export default function LoginPage() {
  const { t } = useLanguage();
  const { theme } = useTheme();
  const [, setLocation] = useLocation();
  
  // Estados do formulário
  const [formData, setFormData] = useState({
    email: '',
    password: ''
  });
  
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const [errors, setErrors] = useState<{[key: string]: string}>({});

  // Dados estáticos para teste (simula usuários válidos)
  const mockUsers = [
    {
      email: 'admin@apptransport.com',
      password: 'admin123',
      role: 'admin',
      name: 'Administrador'
    },
    {
      email: 'colaborador@apptransport.com', 
      password: 'colab123',
      role: 'collaborator',
      name: 'João Silva'
    },
    {
      email: 'cliente@apptransport.com',
      password: 'cliente123', 
      role: 'client',
      name: 'Maria Santos'
    }
  ];

  /**
   * Validação dos campos do formulário
   */
  const validateForm = () => {
    const newErrors: {[key: string]: string} = {};
    
    // Validação do email
    if (!formData.email) {
      newErrors.email = 'Email é obrigatório';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Email inválido';
    }
    
    // Validação da senha
    if (!formData.password) {
      newErrors.password = 'Senha é obrigatória';
    } else if (formData.password.length < 6) {
      newErrors.password = 'Senha deve ter pelo menos 6 caracteres';
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  /**
   * Manipula mudanças nos campos do formulário
   */
  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    
    // Remove erro do campo quando usuário começa a digitar
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  /**
   * Simula autenticação com dados estáticos
   * TODO: Substituir por chamada real à API quando backend estiver disponível
   */
  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    
    if (!validateForm()) {
      return;
    }
    
    setIsLoading(true);
    
    try {
      // Simula delay de rede
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      // Verifica credenciais nos dados mock
      const user = mockUsers.find(
        u => u.email === formData.email && u.password === formData.password
      );
      
      if (user) {
        // Simula armazenamento do token e dados do usuário
        localStorage.setItem('authToken', 'mock-jwt-token-' + Date.now());
        localStorage.setItem('userData', JSON.stringify({
          id: Math.random().toString(36).substr(2, 9),
          email: user.email,
          name: user.name,
          role: user.role
        }));
        
        // Redireciona para dashboard administrativo
        setLocation('/admin/dashboard');
      } else {
        setError('Email ou senha incorretos');
      }
    } catch (err) {
      setError('Erro ao fazer login. Tente novamente.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-indigo-100 dark:from-gray-900 dark:to-gray-800 p-4">
      <div className="w-full max-w-md">
        {/* Logo e Título */}
        <div className="text-center mb-8">
          <div className="flex justify-center mb-4">
            <div className="p-3 bg-blue-600 rounded-full">
              <Truck className="h-8 w-8 text-white" />
            </div>
          </div>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
            {t('app.name')}
          </h1>
          <p className="text-gray-600 dark:text-gray-400">
            Faça login para acessar sua conta
          </p>
        </div>

        {/* Formulário de Login */}
        <Card className="shadow-xl">
          <CardHeader className="space-y-1">
            <CardTitle className="text-2xl font-bold text-center">
              Entrar
            </CardTitle>
            <CardDescription className="text-center">
              Digite suas credenciais para acessar o sistema
            </CardDescription>
          </CardHeader>
          
          <CardContent>
            <form onSubmit={handleLogin} className="space-y-4">
              {/* Campo Email */}
              <div className="space-y-2">
                <Label htmlFor="email">Email</Label>
                <div className="relative">
                  <Mail className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                  <Input
                    id="email"
                    name="email"
                    type="email"
                    placeholder="seu@email.com"
                    value={formData.email}
                    onChange={handleInputChange}
                    className={`pl-10 ${errors.email ? 'border-red-500' : ''}`}
                    disabled={isLoading}
                  />
                </div>
                {errors.email && (
                  <p className="text-sm text-red-500">{errors.email}</p>
                )}
              </div>

              {/* Campo Senha */}
              <div className="space-y-2">
                <Label htmlFor="password">Senha</Label>
                <div className="relative">
                  <Lock className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                  <Input
                    id="password"
                    name="password"
                    type={showPassword ? 'text' : 'password'}
                    placeholder="Sua senha"
                    value={formData.password}
                    onChange={handleInputChange}
                    className={`pl-10 pr-10 ${errors.password ? 'border-red-500' : ''}`}
                    disabled={isLoading}
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-3 text-gray-400 hover:text-gray-600 dark:hover:text-gray-300"
                    disabled={isLoading}
                  >
                    {showPassword ? (
                      <EyeOff className="h-4 w-4" />
                    ) : (
                      <Eye className="h-4 w-4" />
                    )}
                  </button>
                </div>
                {errors.password && (
                  <p className="text-sm text-red-500">{errors.password}</p>
                )}
              </div>

              {/* Mensagem de Erro */}
              {error && (
                <Alert className="border-red-200 bg-red-50 dark:bg-red-900/20">
                  <AlertDescription className="text-red-700 dark:text-red-400">
                    {error}
                  </AlertDescription>
                </Alert>
              )}

              {/* Botão de Login */}
              <Button 
                type="submit" 
                className="w-full" 
                disabled={isLoading}
              >
                {isLoading ? 'Entrando...' : 'Entrar'}
              </Button>
            </form>

            {/* Links Adicionais */}
            <div className="mt-6 text-center space-y-2">
              <p className="text-sm text-gray-600 dark:text-gray-400">
                Esqueceu sua senha?{' '}
                <Link href="/forgot-password" className="text-blue-600 hover:text-blue-500 dark:text-blue-400">
                  Recuperar senha
                </Link>
              </p>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                Não tem uma conta?{' '}
                <Link href="/" className="text-blue-600 hover:text-blue-500 dark:text-blue-400">
                  Voltar ao início
                </Link>
              </p>
            </div>
          </CardContent>
        </Card>

        {/* Informações de Teste */}
        <Card className="mt-6 bg-blue-50 dark:bg-blue-900/20 border-blue-200 dark:border-blue-800">
          <CardContent className="pt-6">
            <h3 className="font-semibold text-blue-900 dark:text-blue-100 mb-2">
              Contas de Teste:
            </h3>
            <div className="space-y-1 text-sm text-blue-800 dark:text-blue-200">
              <p><strong>Admin:</strong> admin@apptransport.com / admin123</p>
              <p><strong>Colaborador:</strong> colaborador@apptransport.com / colab123</p>
              <p><strong>Cliente:</strong> cliente@apptransport.com / cliente123</p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}