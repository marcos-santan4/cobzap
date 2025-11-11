# 🚀 Setup do Usuário Marcos e Clientes de Teste

## 📋 Passo a Passo

### 1️⃣ Certifique-se que o backend está rodando

```bash
cd backend
npm run start:dev
```

Aguarde até ver: `🚀 Servidor rodando em http://localhost:3001`

### 2️⃣ Execute o script de criação de dados de teste

Em outro terminal:

```bash
cd backend
node create-test-data.js
```

Você verá:

```
✅ DADOS DE TESTE CRIADOS COM SUCESSO!

👤 USUÁRIO CRIADO:
   Nome: Marcos Santana
   Email: marcos.soares@dissulba.com.br
   Senha: Marcos@123
   Tipo: user

👥 CLIENTES CRIADOS (vinculados ao Marcos):
   • Mãe❤️👸 - 73988435001
   • Marcelo - 73988575583
   • Pedrão - 73988817571
   • Miguel 🥀 - 73988370957
```

### 3️⃣ Faça login como Marcos

1. Acesse: http://localhost:3000
2. Faça login:
   - **Email:** `marcos.soares@dissulba.com.br`
   - **Senha:** `Marcos@123`

### 4️⃣ Conecte um WhatsApp

1. No menu lateral, clique em **WhatsApp**
2. Clique em **Nova Instância**
3. Preencha:
   - **Nome:** "WhatsApp do Marcos"
   - **Número:** Seu número pessoal com DDD (ex: 73999999999)
   - **Intervalo:** `15000` (15 segundos como você pediu)
4. Clique em **Criar**
5. Clique em **Conectar**
6. **Escaneie o QR Code** com seu WhatsApp
7. Aguarde a conexão (status ficará "connected")

### 5️⃣ Veja seus clientes

1. No menu lateral, clique em **Clientes**
2. Você verá os 4 clientes cadastrados:
   - Mãe❤️👸
   - Marcelo
   - Pedrão
   - Miguel 🥀

### 6️⃣ Crie templates de mensagem

1. Clique em **Mensagens** no menu
2. Crie templates para diferentes situações
3. Exemplo:

```
Nome: Lembrete Cobrança
Mensagem: Olá {nome}, você tem um boleto pendente no valor de R$ {valor}. 
Por favor, realize o pagamento para evitar juros.

Dias Específicos: 0
```

### 7️⃣ Teste o envio

Agora você pode criar campanhas e testar o envio automático para seus contatos de teste!

---

## 🔒 Isolamento de Dados

### ✅ O que o Marcos pode ver:
- ✅ Apenas seus próprios WhatsApps
- ✅ Apenas seus próprios clientes
- ✅ Apenas suas próprias mensagens
- ✅ Apenas suas próprias campanhas

### ❌ O que o Marcos NÃO pode ver:
- ❌ Dados de outros usuários
- ❌ Clientes de outros usuários
- ❌ Área de administração
- ❌ Lista de todos os usuários

---

## 👥 Criar Mais Usuários (Como Admin)

1. Faça logout do Marcos
2. Faça login como admin:
   - Email: `admin@cobzap.com`
   - Senha: `Admin@123`
3. Vá em **Admin > Usuários**
4. Crie quantos usuários quiser
5. Cada um terá seus próprios dados isolados

---

## 📱 Números de Teste Cadastrados

Estes são os números que foram cadastrados como clientes do Marcos:

| Nome | Número |
|------|--------|
| Mãe❤️👸 | 73988435001 |
| Marcelo | 73988575583 |
| Pedrão | 73988817571 |
| Miguel 🥀 | 73988370957 |

---

## ⏱️ Intervalo de Envio

O intervalo está configurado para **15 segundos** (15000 ms) entre cada mensagem, como você solicitou.

Você pode alterar isso a qualquer momento editando a instância WhatsApp.

---

## 🧪 Testando o Sistema

### Teste 1: Isolamento de Dados

1. Faça login como Marcos
2. Veja os 4 clientes
3. Faça logout
4. Crie outro usuário (como admin)
5. Faça login com esse novo usuário
6. Veja que os clientes do Marcos NÃO aparecem!

### Teste 2: Envio de Mensagens

1. Conecte o WhatsApp do Marcos
2. Crie um template de mensagem
3. Crie uma campanha
4. Importe uma planilha ou adicione mensagens manualmente
5. Inicie a campanha
6. As mensagens serão enviadas a cada 15 segundos

---

## ⚠️ Importante

- **Intervalo mínimo:** 15 segundos (já configurado)
- **QR Code:** Válido por 20 segundos, escaneie rápido
- **Números reais:** Use apenas para testes, não abuse
- **Bloqueio WhatsApp:** Evite enviar muitas mensagens seguidas

---

## 🆘 Problemas?

### Usuário Marcos não foi criado?

```bash
cd backend
node create-test-data.js
```

### Clientes não aparecem?

Verifique se está logado como Marcos:
```bash
# No navegador, abra o Console (F12) e digite:
localStorage.getItem('user')
```

Deve mostrar o email do Marcos.

### WhatsApp não conecta?

1. Verifique se o backend está rodando
2. Aguarde 10 segundos após clicar em "Conectar"
3. Tente desconectar e conectar novamente
4. Veja os logs do backend no terminal

---

## 📊 Estrutura de Permissões

```
Admin
  ├── Ver todos os usuários
  ├── Ver todos os WhatsApps
  ├── Ver todos os clientes (de todos)
  └── Criar/editar/deletar qualquer coisa

Usuário (Marcos)
  ├── Ver apenas seus WhatsApps
  ├── Ver apenas seus clientes
  ├── Ver apenas suas campanhas
  └── Não pode acessar área admin
```

---

Está tudo pronto! 🎉


