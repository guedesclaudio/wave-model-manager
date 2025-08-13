# NestJS API com JWT, Redis Cache e Prisma ORM

Uma API completa construída com NestJS, incluindo autenticação JWT, cache Redis, Prisma ORM e arquitetura modular.

## 🚀 Funcionalidades

- **Autenticação JWT** - Sistema completo de login/registro com tokens JWT
- **Cache Redis** - Sistema de cache distribuído para melhor performance
- **Prisma ORM** - ORM moderno para TypeScript com migrações automáticas
- **Arquitetura Modular** - Código organizado em módulos separados
- **Validação de Dados** - Validação automática com class-validator
- **Tratamento de Erros** - Sistema global de tratamento de exceções
- **Logging** - Middleware de logging para todas as requisições
- **CORS** - Configuração de CORS para frontend
- **Health Check** - Endpoint para verificação de saúde da API

## 📁 Estrutura do Projeto

```
src/
├── common/                 # Utilitários compartilhados
│   ├── filters/           # Filtros de exceção
│   ├── interceptors/      # Interceptors globais
│   ├── middleware/        # Middleware customizado
│   └── pipes/            # Pipes de validação
├── modules/              # Módulos da aplicação
│   ├── auth/            # Autenticação e autorização
│   │   ├── decorators/  # Decorators customizados
│   │   ├── dto/         # Data Transfer Objects
│   │   ├── guards/      # Guards de autenticação
│   │   └── strategies/  # Estratégias do Passport
│   ├── cache/           # Sistema de cache Redis
│   │   ├── decorators/  # Decorators de cache
│   │   └── interceptors/ # Interceptors de cache
│   ├── posts/           # Módulo de posts
│   │   ├── dto/         # DTOs do módulo
│   │   └── entities/    # Entidades do módulo
│   ├── prisma/          # Configuração do Prisma
│   └── users/           # Módulo de usuários
│       ├── dto/         # DTOs do módulo
│       └── entities/    # Entidades do módulo
├── app.controller.ts    # Controller principal
├── app.module.ts        # Módulo principal
├── app.service.ts       # Serviço principal
└── main.ts             # Ponto de entrada da aplicação
```

## 🛠️ Tecnologias Utilizadas

- **NestJS** - Framework Node.js progressivo
- **TypeScript** - Linguagem de programação
- **Prisma** - ORM moderno para TypeScript
- **PostgreSQL** - Banco de dados relacional
- **Redis** - Cache em memória
- **JWT** - JSON Web Tokens para autenticação
- **Passport** - Middleware de autenticação
- **bcryptjs** - Hash de senhas
- **class-validator** - Validação de dados
- **class-transformer** - Transformação de objetos

## 📋 Pré-requisitos

- Node.js (v18 ou superior)
- PostgreSQL
- Redis
- npm ou yarn

## 🚀 Instalação e Configuração

### 1. Clone o repositório
```bash
git clone <repository-url>
cd nestjs-api
```

### 2. Instale as dependências
```bash
npm install
```

### 3. Configure as variáveis de ambiente
Copie o arquivo `.env` e configure as variáveis:

```env
# Database
DATABASE_URL="postgresql://postgres:postgres@localhost:5432/nestjs_api?schema=public"

# JWT
JWT_SECRET="your-super-secret-jwt-key-change-this-in-production"
JWT_EXPIRES_IN="7d"

# Redis
REDIS_HOST="localhost"
REDIS_PORT=6379
REDIS_PASSWORD=""

# Application
PORT=3000
NODE_ENV="development"

# CORS
CORS_ORIGIN="*"
```

### 4. Configure o banco de dados
```bash
# Gerar o cliente Prisma
npm run prisma:generate

# Executar migrações
npm run prisma:migrate

# Popular o banco com dados iniciais
npm run prisma:seed
```

### 5. Inicie a aplicação
```bash
# Desenvolvimento
npm run start:dev

# Produção
npm run build
npm run start:prod
```

## 📚 Endpoints da API

### Autenticação
- `POST /api/v1/auth/register` - Registrar novo usuário
- `POST /api/v1/auth/login` - Login do usuário
- `GET /api/v1/auth/profile` - Perfil do usuário (autenticado)
- `GET /api/v1/auth/me` - Dados do usuário atual

### Usuários
- `GET /api/v1/users` - Listar usuários (admin/moderador)
- `GET /api/v1/users/:id` - Obter usuário por ID
- `PATCH /api/v1/users/:id` - Atualizar usuário (admin)
- `DELETE /api/v1/users/:id` - Deletar usuário (admin)

### Posts
- `POST /api/v1/posts` - Criar post (autenticado)
- `GET /api/v1/posts` - Listar posts
- `GET /api/v1/posts/my-posts` - Posts do usuário atual
- `GET /api/v1/posts/:id` - Obter post por ID
- `PATCH /api/v1/posts/:id` - Atualizar post (autor/admin/moderador)
- `DELETE /api/v1/posts/:id` - Deletar post (autor/admin/moderador)

### Sistema
- `GET /api/v1` - Mensagem de boas-vindas
- `GET /api/v1/health` - Health check

## 🔐 Autenticação

A API utiliza JWT (JSON Web Tokens) para autenticação. Para acessar endpoints protegidos:

1. Faça login ou registre-se para obter um token
2. Inclua o token no header Authorization: `Bearer <token>`

### Exemplo de uso:
```bash
# Registrar usuário
curl -X POST http://localhost:3000/api/v1/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "email": "user@example.com",
    "username": "user",
    "password": "password123",
    "firstName": "John",
    "lastName": "Doe"
  }'

# Login
curl -X POST http://localhost:3000/api/v1/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "user@example.com",
    "password": "password123"
  }'

# Usar token para acessar endpoint protegido
curl -X GET http://localhost:3000/api/v1/auth/profile \
  -H "Authorization: Bearer <seu-token-jwt>"
```

## 👥 Roles e Permissões

O sistema possui três níveis de acesso:

- **USER** - Usuário padrão (pode criar e gerenciar seus próprios posts)
- **MODERATOR** - Moderador (pode gerenciar posts de outros usuários)
- **ADMIN** - Administrador (acesso total ao sistema)

## 💾 Cache Redis

O sistema utiliza Redis para cache automático em:

- Listagem de usuários
- Detalhes de usuários
- Listagem de posts
- Detalhes de posts

O cache é invalidado automaticamente quando os dados são modificados.

## 🗄️ Banco de Dados

### Modelos Principais:

**User**
- id, email, username, password
- firstName, lastName, isActive, role
- createdAt, updatedAt

**Post**
- id, title, content, published
- authorId (relacionamento com User)
- createdAt, updatedAt

### Scripts Úteis:
```bash
# Visualizar banco de dados
npm run prisma:studio

# Reset completo do banco
npm run db:reset

# Aplicar migrações em produção
npm run prisma:deploy
```

## 🧪 Testes

```bash
# Testes unitários
npm run test

# Testes com watch mode
npm run test:watch

# Testes de cobertura
npm run test:cov

# Testes end-to-end
npm run test:e2e
```

## 📦 Scripts Disponíveis

```bash
# Desenvolvimento
npm run start:dev          # Inicia em modo desenvolvimento
npm run start:debug        # Inicia em modo debug

# Build e produção
npm run build              # Compila o projeto
npm run start:prod         # Inicia em modo produção

# Qualidade de código
npm run lint               # Executa ESLint
npm run format             # Formata código com Prettier

# Banco de dados
npm run prisma:generate    # Gera cliente Prisma
npm run prisma:migrate     # Executa migrações
npm run prisma:studio      # Abre Prisma Studio
npm run prisma:seed        # Popula banco com dados iniciais
npm run db:reset           # Reset completo do banco
```

## 🔧 Configurações Avançadas

### Middleware Personalizado
- **LoggerMiddleware** - Log de todas as requisições
- **CORS** - Configuração de Cross-Origin Resource Sharing

### Interceptors Globais
- **TransformInterceptor** - Padronização de respostas
- **TimeoutInterceptor** - Timeout de requisições (30s)
- **CacheInterceptor** - Cache automático de respostas

### Filtros de Exceção
- **HttpExceptionFilter** - Tratamento global de erros

### Pipes de Validação
- **ValidationPipe** - Validação automática de DTOs

## 🚀 Deploy

### Variáveis de Ambiente para Produção
```env
NODE_ENV=production
DATABASE_URL="sua-url-de-producao"
JWT_SECRET="chave-super-secreta-de-producao"
REDIS_HOST="seu-redis-host"
REDIS_PASSWORD="sua-senha-redis"
PORT=3000
```

### Comandos de Deploy
```bash
# Build da aplicação
npm run build

# Aplicar migrações
npm run prisma:deploy

# Iniciar em produção
npm run start:prod
```

## 📝 Dados de Teste

Após executar `npm run prisma:seed`, você terá:

**Usuários:**
- Admin: `admin@example.com` / `admin123`
- User: `user@example.com` / `user123`

**Posts:**
- Posts de exemplo criados pelos usuários

## 🤝 Contribuição

1. Fork o projeto
2. Crie uma branch para sua feature (`git checkout -b feature/AmazingFeature`)
3. Commit suas mudanças (`git commit -m 'Add some AmazingFeature'`)
4. Push para a branch (`git push origin feature/AmazingFeature`)
5. Abra um Pull Request

## 📄 Licença

Este projeto está sob a licença MIT. Veja o arquivo `LICENSE` para mais detalhes.

## 📞 Suporte

Para dúvidas ou suporte, abra uma issue no repositório do projeto.

---

**Desenvolvido com ❤️ usando NestJS**

