# 🚀 Guia de Instalação - CobZap

## Pré-requisitos

- **Node.js** 18+ 
- **PostgreSQL** 12+
- **Google Chrome** (para WhatsApp Web)
- **Git**

## 📋 Passo a Passo

### 1. Clone o Repositório

```bash
git clone <seu-repositorio>
cd CobZap
```

### 2. Configuração do Banco de Dados

```bash
# Entre no PostgreSQL
psql -U postgres

# Crie o banco de dados
CREATE DATABASE cobzap;

# Crie um usuário (opcional)
CREATE USER cobzap_user WITH PASSWORD 'sua_senha_segura';
GRANT ALL PRIVILEGES ON DATABASE cobzap TO cobzap_user;
```

### 3. Configuração do Backend

```bash
cd backend

# Instale as dependências
npm install

# Copie o arquivo de ambiente
cp .env.example .env

# Edite o .env com suas configurações
nano .env
```

**Configurações importantes no .env:**

```env
# Database
DB_HOST=localhost
DB_PORT=5432
DB_USERNAME=postgres
DB_PASSWORD=sua_senha
DB_DATABASE=cobzap

# JWT
JWT_SECRET=gere-uma-chave-super-secreta-aqui
JWT_EXPIRATION=7d

# API
PORT=3001
NODE_ENV=development

# Admin padrão
ADMIN_EMAIL=admin@cobzap.com
ADMIN_PASSWORD=Admin@123
```

**Inicie o backend:**

```bash
npm run start:dev
```

O backend estará rodando em `http://localhost:3001`

### 4. Configuração do Frontend

Abra um novo terminal:

```bash
cd frontend

# Instale as dependências
npm install

# Copie o arquivo de ambiente
cp .env.example .env.local

# Edite se necessário
nano .env.local
```

**Conteúdo do .env.local:**

```env
NEXT_PUBLIC_API_URL=http://localhost:3001/api
```

**Inicie o frontend:**

```bash
npm run dev
```

O frontend estará rodando em `http://localhost:3000`

### 5. Primeiro Acesso

1. Acesse: `http://localhost:3000`
2. Você será redirecionado para a página de login
3. Use as credenciais padrão:
   - **Email:** admin@cobzap.com
   - **Senha:** Admin@123

> ⚠️ **IMPORTANTE:** Altere a senha padrão imediatamente após o primeiro login!

## 📱 Configurando WhatsApp

1. No dashboard, vá em **WhatsApp**
2. Clique em **Nova Instância**
3. Preencha os dados:
   - Nome: ex: "WhatsApp Principal"
   - Número: seu número com DDD (ex: 5511999999999)
   - Intervalo: 10000 (10 segundos entre mensagens)
4. Clique em **Conectar**
5. Escaneie o QR Code com seu WhatsApp
6. Aguarde a conexão

## 🎯 Próximos Passos

### Criar Templates de Mensagens

1. Vá em **Mensagens** no menu
2. Clique em **Novo Template**
3. Configure suas mensagens usando as variáveis:
   - `{nome}` - Nome do cliente
   - `{nota}` - Número da nota fiscal
   - `{valor}` - Valor da nota
   - `{vencimento}` - Data de vencimento
   - `{dias}` - Dias em atraso

### Criar Campanhas

1. Certifique-se de ter:
   - ✅ WhatsApp conectado
   - ✅ Templates de mensagens criados
2. Importe sua planilha de cobranças (formato Excel)
3. Configure o intervalo de envio
4. Ative o revezamento de mensagens (opcional)
5. Inicie a campanha

## 🔧 Solução de Problemas

### Erro de conexão com PostgreSQL

```bash
# Verifique se o PostgreSQL está rodando
sudo service postgresql status

# Inicie se necessário
sudo service postgresql start
```

### Erro ao conectar WhatsApp

1. Certifique-se de que o Google Chrome está instalado
2. Verifique se a porta 3001 está acessível
3. Tente reiniciar a instância WhatsApp
4. Se persistir, delete a pasta `whatsapp-sessions` e tente novamente

### Frontend não conecta com Backend

1. Verifique se o backend está rodando na porta 3001
2. Confirme o `NEXT_PUBLIC_API_URL` no `.env.local`
3. Limpe o cache do navegador

## 📊 Estrutura de Permissões

### Admin
- Ver todos os usuários e instâncias
- Criar e gerenciar usuários
- Vincular WhatsApps a usuários
- Acesso completo ao sistema

### Usuário
- Ver suas próprias instâncias WhatsApp
- Criar campanhas de cobrança
- Gerenciar templates de mensagens
- Ver estatísticas pessoais

## 🔐 Segurança

1. **Mude a senha padrão** imediatamente
2. Use **senhas fortes** (mínimo 8 caracteres, letras, números e símbolos)
3. Mantenha o **JWT_SECRET** seguro e único
4. Em produção, use **HTTPS**
5. Configure **firewall** adequadamente
6. Faça **backups regulares** do banco de dados

## 🚢 Deploy em Produção

### Backend

```bash
# Build do projeto
npm run build

# Inicie em produção
npm run start:prod
```

### Frontend

```bash
# Build do projeto
npm run build

# Inicie em produção
npm start
```

### Recomendações

- Use **PM2** para gerenciar processos Node.js
- Configure **Nginx** como reverse proxy
- Use **PostgreSQL** em servidor dedicado
- Configure **SSL/TLS** com Let's Encrypt
- Implemente **monitoramento** (PM2, New Relic, etc)
- Configure **backups automáticos**

## 📞 Suporte

Para dúvidas ou problemas, abra uma issue no repositório.

## 📄 Licença

MIT



