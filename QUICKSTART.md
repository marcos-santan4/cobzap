# ⚡ Quick Start - CobZap

Guia rápido para colocar o sistema no ar em 5 minutos!

## 1️⃣ Pré-requisitos (2 minutos)

```bash
# Verifique Node.js (precisa ser 18+)
node -v

# Verifique PostgreSQL
psql --version

# Se não tiver, instale:
# Ubuntu/Debian:
sudo apt update
sudo apt install nodejs npm postgresql

# macOS:
brew install node postgresql
```

## 2️⃣ Configuração Rápida (3 minutos)

```bash
# 1. Clone e entre na pasta
git clone <seu-repo>
cd CobZap

# 2. Execute o setup automático
chmod +x setup.sh
./setup.sh

# 3. Configure o banco
psql -U postgres
CREATE DATABASE cobzap;
\q

# 4. Edite o .env do backend (apenas essencial)
cd backend
nano .env

# Altere apenas estas linhas:
# DB_PASSWORD=sua_senha_postgres
# JWT_SECRET=qualquer_string_aleatoria_longa

# 5. Inicie tudo
cd ..
chmod +x start-dev.sh
./start-dev.sh
```

## 3️⃣ Primeiro Acesso (30 segundos)

1. Abra: http://localhost:3000
2. Login:
   - Email: `admin@cobzap.com`
   - Senha: `Admin@123`
3. ✅ Pronto! Você está dentro!

## 4️⃣ Configurar Primeiro WhatsApp (1 minuto)

1. No menu lateral, clique em **WhatsApp**
2. Clique em **Nova Instância**
3. Preencha:
   - Nome: "Meu WhatsApp"
   - Número: seu número com DDD (ex: 5511999999999)
   - Intervalo: 10000
4. Clique em **Conectar**
5. Escaneie o QR Code com seu WhatsApp
6. ✅ Conectado!

## 5️⃣ Criar Primeiro Template (1 minuto)

1. Clique em **Mensagens** no menu
2. Clique em **Novo Template**
3. Exemplo simples:
   - Nome: "Lembrete Simples"
   - Mensagem: `Olá {nome}, seu boleto {nota} de R$ {valor} vence em {dias} dias.`
   - Dias Específicos: 0
4. **Criar**
5. ✅ Template pronto!

## 🎉 Você está pronto!

Agora você pode:
- ✅ Importar sua planilha de cobranças
- ✅ Criar campanhas automatizadas
- ✅ Ver estatísticas em tempo real
- ✅ Gerenciar múltiplos WhatsApps

## 📚 Próximos Passos

- Ler a [documentação completa](INSTALLATION.md)
- Explorar todas as [funcionalidades](FEATURES.md)
- Consultar a [API](API.md)

## 🆘 Problemas Comuns

### Erro "Cannot connect to PostgreSQL"
```bash
# Inicie o PostgreSQL
sudo service postgresql start
# ou no macOS:
brew services start postgresql
```

### Erro "Port 3001 already in use"
```bash
# Encontre o processo
lsof -ti:3001

# Mate o processo
kill -9 <PID>
```

### QR Code não aparece
- Aguarde 10 segundos após clicar em Conectar
- Verifique se o Chrome está instalado
- Tente desconectar e conectar novamente

### Frontend não carrega
```bash
# Limpe o cache
cd frontend
rm -rf .next node_modules
npm install
npm run dev
```

## 💡 Dicas

1. **Intervalo de envio**: 10000ms = 10 segundos (recomendado para evitar bloqueios)
2. **Variáveis**: Sempre use `{nome}`, `{nota}`, `{valor}`, `{vencimento}`, `{dias}`
3. **Backup**: Faça backup regular do banco de dados
4. **Segurança**: Mude a senha admin imediatamente!

## 🚀 Produção

Para deploy em produção, veja: [INSTALLATION.md](INSTALLATION.md)

---

**Tempo total**: ~7 minutos ⏱️

**Dificuldade**: Fácil 🟢



