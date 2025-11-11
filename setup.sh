#!/bin/bash

echo "🚀 CobZap - Script de Instalação Automática"
echo "============================================="
echo ""

# Verifica Node.js
if ! command -v node &> /dev/null; then
    echo "❌ Node.js não encontrado. Por favor, instale Node.js 18+ primeiro."
    exit 1
fi

echo "✅ Node.js encontrado: $(node -v)"

# Verifica PostgreSQL
if ! command -v psql &> /dev/null; then
    echo "⚠️  PostgreSQL não encontrado. Certifique-se de instalá-lo."
fi

echo ""
echo "📦 Instalando dependências do backend..."
cd backend
npm install
if [ $? -ne 0 ]; then
    echo "❌ Erro ao instalar dependências do backend"
    exit 1
fi

echo ""
echo "📝 Configurando arquivo .env do backend..."
if [ ! -f .env ]; then
    cp .env.example .env
    echo "✅ Arquivo .env criado. Por favor, edite-o com suas configurações."
else
    echo "⚠️  Arquivo .env já existe, mantendo configurações atuais."
fi

cd ..

echo ""
echo "📦 Instalando dependências do frontend..."
cd frontend
npm install
if [ $? -ne 0 ]; then
    echo "❌ Erro ao instalar dependências do frontend"
    exit 1
fi

echo ""
echo "📝 Configurando arquivo .env.local do frontend..."
if [ ! -f .env.local ]; then
    cp .env.example .env.local
    echo "✅ Arquivo .env.local criado."
else
    echo "⚠️  Arquivo .env.local já existe, mantendo configurações atuais."
fi

cd ..

echo ""
echo "============================================="
echo "✅ Instalação concluída com sucesso!"
echo "============================================="
echo ""
echo "📋 Próximos passos:"
echo ""
echo "1. Configure o PostgreSQL e crie o banco 'cobzap'"
echo "2. Edite backend/.env com suas credenciais de banco"
echo "3. Inicie o backend:"
echo "   cd backend && npm run start:dev"
echo ""
echo "4. Em outro terminal, inicie o frontend:"
echo "   cd frontend && npm run dev"
echo ""
echo "5. Acesse: http://localhost:3000"
echo "   Email: admin@cobzap.com"
echo "   Senha: Admin@123"
echo ""
echo "📚 Para mais detalhes, consulte INSTALLATION.md"
echo ""



