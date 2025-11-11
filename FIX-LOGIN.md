# 🔧 Como Resolver o Problema de Login

## 📋 Passo a Passo

### 1️⃣ Certifique-se que o Backend está Rodando

```bash
cd backend
npm run start:dev
```

Aguarde até ver a mensagem:
```
🚀 Servidor rodando em http://localhost:3001
📚 Documentação em http://localhost:3001/api/docs
```

### 2️⃣ Execute o Script de Criação do Admin

Em outro terminal:

```bash
cd backend
node create-admin.js
```

Você verá algo como:

```
🔐 Criando usuário Admin...
✅ Conectado ao banco de dados
✅ Usuário Admin criado com sucesso!

═══════════════════════════════════
📧 Email: admin@cobzap.com
🔑 Senha: Admin@123
═══════════════════════════════════
```

### 3️⃣ Tente fazer login novamente

Acesse: http://localhost:3000

Use as credenciais que apareceram no terminal.

---

## 🔍 Se o Script der Erro

### Erro: "Tabela users não existe"

**Solução:** O backend precisa rodar primeiro para criar as tabelas.

```bash
# Terminal 1 - Inicie o backend e deixe rodando
cd backend
npm run start:dev

# Aguarde 10 segundos para as tabelas serem criadas

# Terminal 2 - Execute o script
cd backend
node create-admin.js
```

### Erro: "Cannot connect to database"

**Verifique seu .env:**

```bash
cd backend
cat .env | grep DB_
```

Deve mostrar algo como:
```
DB_HOST=localhost
DB_PORT=5432
DB_USERNAME=postgres
DB_PASSWORD=sua_senha
DB_DATABASE=cobzap
```

**Teste a conexão manualmente:**

```bash
psql -h localhost -U postgres -d cobzap
```

Se não conseguir conectar, o problema está na configuração do PostgreSQL.

### Erro: "Usuario admin já existe"

Se o admin já existe mas você esqueceu a senha:

```bash
cd backend
node create-admin.js
# Quando perguntar se quer resetar a senha, digite: s
```

Isso vai resetar a senha para o valor que está no `.env`

---

## 🔑 Alternativa: Criar Admin pelo PostgreSQL Diretamente

Se preferir criar manualmente:

```bash
# Conecte ao banco
psql -U postgres -d cobzap

# Execute este SQL:
```

```sql
-- Primeiro, veja se o usuário já existe
SELECT * FROM users WHERE email = 'admin@cobzap.com';

-- Se não existir, crie (a senha abaixo é 'Admin@123')
INSERT INTO users (id, email, name, password, role, "isActive", "createdAt", "updatedAt")
VALUES (
  gen_random_uuid(),
  'admin@cobzap.com',
  'Administrador',
  '$2b$10$YourHashedPasswordHere',
  'admin',
  true,
  NOW(),
  NOW()
);
```

**Para gerar o hash da senha:**

```bash
cd backend
node -e "const bcrypt = require('bcrypt'); bcrypt.hash('Admin@123', 10).then(console.log);"
```

Copie o resultado e use no SQL acima.

---

## ✅ Verificação Final

### 1. Verifique se o usuário foi criado:

```bash
psql -U postgres -d cobzap -c "SELECT id, email, name, role FROM users WHERE email = 'admin@cobzap.com';"
```

Deve mostrar:
```
                  id                  |       email        |      name      | role  
--------------------------------------+--------------------+----------------+-------
 xxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx | admin@cobzap.com   | Administrador  | admin
```

### 2. Verifique se o backend está respondendo:

Abra no navegador: http://localhost:3001/api/docs

Deve mostrar a documentação do Swagger.

### 3. Teste o login pela API:

```bash
curl -X POST http://localhost:3001/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"admin@cobzap.com","password":"Admin@123"}'
```

Se funcionar, você receberá um `access_token`.

### 4. Teste no Frontend:

Acesse: http://localhost:3000

- Email: `admin@cobzap.com`
- Senha: `Admin@123` (ou a que você configurou no .env)

---

## 🆘 Ainda não funciona?

### Opção 1: Reinicie tudo do zero

```bash
# Pare todos os processos (Ctrl+C em todos os terminais)

# Recrie o banco
psql -U postgres
DROP DATABASE IF EXISTS cobzap;
CREATE DATABASE cobzap;
\q

# Limpe o cache do backend
cd backend
rm -rf dist node_modules
npm install

# Inicie o backend
npm run start:dev

# Aguarde 10 segundos

# Em outro terminal, crie o admin
cd backend
node create-admin.js

# Inicie o frontend
cd ../frontend
npm run dev
```

### Opção 2: Verifique os logs

```bash
# Logs do backend
cd backend
npm run start:dev
# Veja as mensagens no terminal
```

Procure por erros como:
- `Connection refused` - PostgreSQL não está rodando
- `Authentication failed` - Senha do banco incorreta
- `Database does not exist` - Banco não foi criado

### Opção 3: Debug do Frontend

Abra o navegador (F12), vá em Console e Network, tente fazer login e veja o erro exato.

---

## 💡 Dicas

1. **Sempre deixe o backend rodando** antes de tentar fazer login
2. **Verifique o .env** está configurado corretamente
3. **Senha padrão** é `Admin@123` (com A maiúsculo)
4. **Email padrão** é `admin@cobzap.com`
5. **Porta do backend** deve ser 3001
6. **Porta do frontend** deve ser 3000

---

## 📞 Checklist de Solução

- [ ] PostgreSQL está rodando
- [ ] Banco `cobzap` foi criado
- [ ] Backend está rodando na porta 3001
- [ ] Script `create-admin.js` foi executado com sucesso
- [ ] Usuário aparece no banco de dados
- [ ] Frontend está rodando na porta 3000
- [ ] Usando as credenciais corretas

Se todos os itens estão marcados e ainda não funciona, me avise com os erros específicos que aparecem!


