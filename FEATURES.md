# 🎯 Funcionalidades do CobZap

## ✨ Principais Recursos

### 🔐 Autenticação e Autorização
- Sistema de login com JWT
- Dois níveis de acesso: Admin e Usuário
- Proteção de rotas por permissão
- Sessões persistentes

### 👥 Gestão de Usuários (Admin)
- Criar, editar e deletar usuários
- Visualizar lista completa de usuários
- Atribuir e gerenciar permissões
- Vincular múltiplos WhatsApps a cada usuário

### 📱 Gerenciamento de WhatsApp
- Múltiplas instâncias WhatsApp por usuário
- Conexão via QR Code
- Status em tempo real (conectado, desconectado, conectando)
- Configuração individual de intervalo de envio
- Reconexão automática
- Isolamento de sessões

### 💬 Templates de Mensagens
- Criação ilimitada de templates
- Variáveis dinâmicas:
  - `{nome}` - Nome do cliente
  - `{nota}` - Número da nota fiscal
  - `{valor}` - Valor da cobrança
  - `{vencimento}` - Data de vencimento
  - `{dias}` - Dias em atraso
- Configuração por dias específicos ou faixa de dias
- Templates para diferentes situações:
  - Lembretes antes do vencimento
  - Cobranças no dia do vencimento
  - Cobranças após vencimento (níveis de urgência)
- Opção de incluir imagem na mensagem

### 📊 Campanhas de Cobrança
- Criação de campanhas personalizadas
- Importação de planilhas Excel
- Intervalo de envio configurável (padrão: 10 segundos)
- Sistema de revezamento de mensagens
- Envio automático com base em templates
- Rastreamento de status:
  - Pendentes
  - Enviadas
  - Com erro
  - Ignoradas
- Estatísticas em tempo real

### 🔄 Sistema de Revezamento
- Alterna entre diferentes templates automaticamente
- Configurável: a cada X mensagens
- Evita mensagens repetitivas
- Mais natural e humanizado

### 🖼️ Upload de Imagens
- Upload de imagens para campanhas
- Formatos suportados: JPEG, PNG, WEBP
- Limite de tamanho: 5MB
- Imagens anexadas às mensagens automaticamente

### 📈 Dashboard e Estatísticas

#### Dashboard Usuário
- Total de instâncias WhatsApp
- Instâncias conectadas vs desconectadas
- Mensagens enviadas
- Campanhas ativas
- Taxa de sucesso/erro
- Visão geral de campanhas recentes

#### Dashboard Admin
- Total de usuários no sistema
- Total de instâncias WhatsApp (todas)
- Distribuição de status
- Mensagens enviadas (global)
- Campanhas em execução (todas)
- Estatísticas por usuário

### 🎨 Interface Moderna
- Design responsivo (mobile-first)
- Tema verde e branco
- Componentes reutilizáveis (shadcn/ui)
- Feedback visual em todas as ações
- Loading states
- Mensagens de erro amigáveis

### ⚡ Performance e Otimização
- React Query para cache inteligente
- Lazy loading de componentes
- Otimização de imagens
- Queries eficientes no banco
- Pool de conexões PostgreSQL

## 🔧 Recursos Técnicos

### Backend (NestJS)
- API RESTful
- TypeORM para banco de dados
- Validação automática de dados (class-validator)
- Documentação automática (Swagger)
- Logging estruturado
- Tratamento global de erros
- Middleware de autenticação

### Frontend (Next.js)
- Server-Side Rendering (SSR)
- App Router (Next.js 14)
- TypeScript
- TailwindCSS para estilização
- Zustand para gerenciamento de estado
- React Query para data fetching

### Integração WhatsApp
- whatsapp-web.js
- Suporte a múltiplas sessões
- QR Code generation
- Envio de texto e imagens
- Formatação automática de números
- Retry automático em caso de falha

### Banco de Dados
- PostgreSQL
- Relacionamentos bem definidos
- Índices otimizados
- Migrations automáticas
- Soft deletes

## 🚀 Diferenciais

1. **Multi-tenant**: Cada usuário tem seu espaço isolado
2. **Escalável**: Suporta múltiplos usuários e instâncias
3. **Flexível**: Templates totalmente customizáveis
4. **Robusto**: Tratamento de erros e retry automático
5. **Moderno**: Stack atualizada e best practices
6. **Seguro**: JWT, validações, sanitização
7. **Profissional**: UI/UX de alta qualidade
8. **Open Source**: Código aberto e documentado

## 📋 Casos de Uso

### Empresas
- Cobrança automatizada de clientes
- Lembretes de vencimento
- Redução de inadimplência
- Economia de tempo da equipe

### Contadores
- Avisos de tributos
- Lembretes de prazos
- Comunicação com clientes

### Prestadores de Serviço
- Cobrança de mensalidades
- Lembretes de pagamento
- Follow-up automático

### E-commerce
- Boletos vencidos
- Parcelamentos atrasados
- Recuperação de vendas

## 🔜 Roadmap Futuro

- [ ] Integração com Gateways de Pagamento
- [ ] Geração de boletos automática
- [ ] Webhooks para notificações
- [ ] Relatórios em PDF
- [ ] Agendamento de campanhas
- [ ] Backup automático
- [ ] Painel de analytics avançado
- [ ] App mobile
- [ ] Integração com CRMs
- [ ] Multi-idioma

## 💡 Tecnologias Utilizadas

**Backend:**
- NestJS
- TypeORM
- PostgreSQL
- JWT
- whatsapp-web.js
- Puppeteer

**Frontend:**
- Next.js 14
- React 18
- TypeScript
- TailwindCSS
- shadcn/ui
- React Query
- Zustand
- Axios

**DevOps:**
- Docker
- Docker Compose
- Nginx (recomendado)
- PM2 (recomendado)



