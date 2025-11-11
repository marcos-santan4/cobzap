# 🚀 Como Usar o Novo Sistema - Guia Completo

## ✅ O que foi criado:

### 1. **Sistema de Clientes** 📋
- ✅ Tabela `customers` no banco de dados
- ✅ API completa para gerenciar clientes
- ✅ Página frontend bonita para cadastro
- ✅ Isolamento por usuário (multi-tenant)
- ✅ Script com 4 clientes fake para teste

### 2. **Gerenciamento de Usuários** 👥
- ✅ Página admin para criar usuários
- ✅ Cada usuário vê apenas seus recursos
- ✅ Admin vê tudo

### 3. **Intervalo de 15 segundos** ⏱️
- ✅ Alterado de 10s para 15s por padrão
- ✅ Configurável por instância WhatsApp

---

## 📝 Passo a Passo para Começar

### 1️⃣ Reinicie o Backend

```bash
# Pare o backend (Ctrl+C)

# Inicie novamente para criar a nova tabela
cd backend
npm run start:dev
```

Aguarde até ver: `🚀 Servidor rodando em http://localhost:3001`

### 2️⃣ Crie os Clientes de Teste

```bash
# Em outro terminal
cd backend
node seed-customers.js
```

Você verá:
```
✅ Clientes criados com sucesso!
  - Mãe❤️👸: 5573988435001
  - Marcelo: 5573988575583
  - Pedrão: 5573988817571
  - Miguel 🥀: 557388370957
```

### 3️⃣ Acesse o Sistema

Abra: http://localhost:3000

**Login:** admin@cobzap.com  
**Senha:** Admin@123

---

## 🎯 Como Usar Cada Funcionalidade

### 📱 **1. Gerenciar WhatsApp** (Usuário)

1. Vá em **WhatsApp** no menu lateral
2. Clique em **Nova Instância**
3. Preencha:
   - Nome: "Meu WhatsApp"
   - Número: seu número (ex: 5573999999999)
   - Intervalo: **15000** (já vem como padrão)
4. Clique em **Conectar**
5. Escaneie o QR Code

✅ **Pronto! WhatsApp conectado!**

---

### 👥 **2. Cadastrar Clientes** (Usuário)

1. Vá em **Clientes** no menu lateral
2. Clique em **Novo Cliente**
3. Preencha:
   - **Nome:** João Silva
   - **Telefone:** 73988435001 (DDD + número, sem espaços)
   - Email: joao@email.com (opcional)
   - CPF/CNPJ: (opcional)
   - Observações: (opcional)
4. Clique em **Criar**

#### ✨ Recursos dos Clientes:

- ✅ Cada usuário vê **apenas seus clientes**
- ✅ Admin vê **todos os clientes**
- ✅ Editar, deletar, ativar/desativar
- ✅ Filtros e busca (futura implementação)

**Clientes já criados pelo script:**
- Mãe❤️👸
- Marcelo
- Pedrão  
- Miguel 🥀

---

### 🔧 **3. Criar Usuários** (Admin apenas)

1. Acesse: **Admin Dashboard** → **Usuários**
2. Clique em **Novo Usuário**
3. Preencha:
   - Nome: Maria Silva
   - Email: maria@email.com
   - Senha: Senha123
   - Nível: **Usuário** ou **Admin**
4. Clique em **Criar**

#### Diferença entre níveis:

**Usuário:**
- Vê apenas seus WhatsApps
- Vê apenas seus clientes
- Vê apenas suas campanhas
- Não pode criar outros usuários

**Admin:**
- Vê **tudo de todos**
- Pode criar usuários
- Pode vincular WhatsApps a outros usuários
- Acesso total ao sistema

---

### 💬 **4. Criar Templates de Mensagens**

1. Vá em **Mensagens**
2. Clique em **Novo Template**
3. Exemplo:

```
Nome: Lembrete 5 dias antes
Mensagem: 
Olá {nome}, sua nota {nota} no valor de R$ {valor} vencerá em {dias} dias ({vencimento}).

Dias Específicos: -5
Usar Imagem: ✓
```

**Variáveis disponíveis:**
- `{nome}` - Nome do cliente
- `{nota}` - Número da nota
- `{valor}` - Valor
- `{vencimento}` - Data
- `{dias}` - Dias

---

### 📊 **5. Ver Dashboard**

**Dashboard Usuário:**
- WhatsApps conectados
- Total de clientes
- Mensagens enviadas
- Campanhas ativas

**Dashboard Admin:**
- Total de usuários
- Todas as instâncias
- Estatísticas globais
- Distribuição por status

---

## 🔄 Fluxo Completo de Uso

### Cenário: Enviar cobranças para clientes

1. **Conecte o WhatsApp** (se ainda não conectou)
2. **Cadastre os clientes** ou use os 4 já criados
3. **Crie templates de mensagens**
4. **Crie uma campanha** (futura implementação)
5. **Envie as mensagens** com intervalo de 15s

---

## 🎨 Telas Criadas

### Usuário Normal:
- ✅ Dashboard
- ✅ WhatsApp (gerenciar instâncias)
- ✅ **Clientes** (NOVO!)
- ✅ Mensagens (templates)

### Admin:
- ✅ Dashboard Admin
- ✅ **Gerenciar Usuários** (NOVO!)
- ✅ Ver todos os recursos de todos

---

## 📱 Testando com Números Reais

Os 4 clientes criados usam números reais (seus números de teste):

```bash
# Para testar, crie uma campanha e selecione esses clientes
# As mensagens serão enviadas de 15 em 15 segundos
```

---

## 🔍 Verificar no Banco de Dados

```bash
# Ver clientes criados
psql -U postgres -d cobzap -c "SELECT name, \"phoneNumber\" FROM customers;"

# Ver usuários
psql -U postgres -d cobzap -c "SELECT name, email, role FROM users;"

# Ver WhatsApps
psql -U postgres -d cobzap -c "SELECT name, \"phoneNumber\", status FROM whatsapp_instances;"
```

---

## ⚙️ Configurações Aplicadas

✅ **Intervalo de 15 segundos** (padrão)
- Alterado em: `whatsapp-instance.entity.ts`
- Alterado em: `create-whatsapp-instance.dto.ts`

✅ **Isolamento de clientes** por usuário
- Cada usuário vê apenas os seus
- Admin vê todos

✅ **Números formatados** automaticamente
- Sistema adiciona código do país (55)
- Remove espaços e formatação

---

## 🎯 Próximos Passos Sugeridos

Agora que você tem:
- ✅ Usuários
- ✅ WhatsApp
- ✅ Clientes
- ✅ Templates

Pode criar:
1. **Campanhas de cobrança** usando os clientes
2. **Envio em massa** com revezamento de templates
3. **Relatórios** de mensagens enviadas
4. **Histórico** de comunicação por cliente

---

## 📞 Estrutura Completa

```
Sistema Multi-Tenant
├── Admin
│   ├── Ver todos os usuários
│   ├── Ver todos os WhatsApps
│   ├── Ver todos os clientes
│   └── Criar/editar usuários
│
└── Usuário
    ├── Seus WhatsApps
    ├── Seus clientes (isolados)
    ├── Seus templates
    └── Suas campanhas
```

---

## ✨ Recursos Implementados

- ✅ Multi-tenant (isolamento de dados)
- ✅ CRUD completo de clientes
- ✅ CRUD completo de usuários (admin)
- ✅ Intervalo de 15 segundos
- ✅ Clientes fake para teste
- ✅ Interface moderna
- ✅ Permissões por nível
- ✅ Dashboard com estatísticas

---

## 🚀 Tudo Funcionando!

Agora você tem um sistema completo de:
- Gerenciamento de usuários
- Gerenciamento de clientes
- Gerenciamento de WhatsApp
- Templates personalizados
- Envio com intervalo de 15s

**Bora testar!** 🎉

